import assert from 'node:assert/strict';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import worker from '../dist/server/index.js';
const sql = new DatabaseSync(':memory:');
for (const name of ['0000_relay','0001_accounts','0002_targets']) sql.exec(readFileSync('drizzle/' + name + '.sql', 'utf8'));
const DB = {
  prepare(query) {
    const statement = sql.prepare(query);
    return {async first() {return statement.get();}, async all() {return {results:statement.all()};}, bind(...args) { return {args,statement,async first() {return statement.get(...args);},
      async run() {return {meta:statement.run(...args)};} }; }};
  },
  async batch(operations) { return operations.map(({statement,args}) => statement.run(...args)); }
};
const origin = 'https://agent.example.test';
const setup = 'test-only-activation';
const env = {DB, SETUP_HASH:createHash('sha256').update(setup).digest('hex'),
  SETUP_EXPIRES_AT:String(Date.now()+10000), PASSWORD_PEPPER:'test-pepper', CONNECTOR_KEY:'test-connector', CLOUD_CONNECTOR_KEY:'test-cloud-connector'};
const call = (path,options) => worker.fetch(new Request(origin+path,options),env);
const post = (path, body, headers={}) => call(path,{method:'POST',body:new URLSearchParams(body),headers:{Origin:origin,...headers}});
assert.equal((await call('/')).headers.get('Location'),'/connexion');
assert.equal((await call('/api')).status,401);
assert.match(await (await call('/connexion')).text(),/Mot de passe/);
const fields = {username:'riadh',password:'test-password-not-real',code:setup};
assert.equal((await post('/configuration',{...fields,code:'wrong'})).status,403);
const registered = await post('/configuration',fields);
assert.equal(registered.status,303);
assert.match(registered.headers.get('Set-Cookie'),/Secure; HttpOnly; SameSite=Strict/);
assert.equal((await post('/configuration',fields)).headers.get('Location'),'/connexion');
assert.equal((await post('/connexion',{...fields,password:'wrong'})).status,401);
const login = await post('/connexion',fields);
assert.equal(login.status,303);
const cookie = login.headers.get('Set-Cookie').split(';')[0];
assert.equal((await call('/',{headers:{Cookie:cookie}})).status,200);
assert.equal((await call('/api',{headers:{Cookie:cookie}})).status,200);
assert.match(await (await call('/connexion?lang=en')).text(), /Username/);
assert.equal((await call('/assets/guide-detail.jpg',{headers:{Cookie:cookie}})).status,200);
const pollConnector = (target, key) => call('/connector/next', {method:'POST',
  headers:{Authorization:'Bearer '+key,'X-Agent-Target':target},body:'{}'});
assert.equal((await pollConnector('cloud', 'test-connector')).status,403);
assert.equal((await pollConnector('cloud', 'test-cloud-connector')).status,200);
const pending = call('/api',{headers:{Cookie:cookie,'X-Agent-Target':'cloud'}});
await new Promise(resolve => setTimeout(resolve,70));
assert.equal((await (await pollConnector('local', 'test-connector')).json()).job,null);
const {job} = await (await pollConnector('cloud', 'test-cloud-connector')).json();
assert.equal(job.path,'/api');
const result = {id:job.id,status:200,payload:{connected:true,runs:[],missionWorkflow:true}};
const sendResult = (target, key) => call('/connector/result',{method:'POST',
  headers:{Authorization:'Bearer '+key,'X-Agent-Target':target},body:JSON.stringify(result)});
await sendResult('local','test-connector');
assert.equal(sql.prepare('SELECT response FROM relay WHERE id = ?').get(job.id).response,null);
await sendResult('cloud','test-cloud-connector');
const connected = await (await pending).json();
assert.equal(connected.target,'cloud');
assert.equal(connected.environments.cloud.connected,true);
assert.equal(connected.missionWorkflow,true);
assert.equal((await post('/session/signout',{}, {Cookie:cookie,Origin:'https://wrong.example'})).status,403);
assert.equal((await post('/session/signout',{}, {Cookie:cookie})).status,303);
assert.equal((await call('/api',{headers:{Cookie:cookie}})).status,401);
for (let i=0;i<6;i++) await post('/connexion',{...fields,password:'wrong'});
assert.equal((await post('/connexion',fields)).status,429);
console.log('OK: activation unique, identifiant/mot de passe, session, déconnexion, limitation, français/anglais et isolation des postes');
