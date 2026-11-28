const security = {
  'Cache-Control': 'no-store',
  'Content-Security-Policy': "default-src 'self'; frame-ancestors 'none'; form-action 'self'",
  'X-Content-Type-Options': 'nosniff'
};
const offline = {token: 'remote', workspace: 'Connecteur Mac hors ligne', engines: {Codex: false, 'Claude Code': false}, runs: [], connected: false};

function json(payload, status = 200) {
  return Response.json(payload, {status, headers: security});
}

async function connectorAuthorized(request, key) {
  const header = request.headers.get('Authorization');
  if (!key || !header || header.length > 128) return false;
  const encode = new TextEncoder();
  const actual = await crypto.subtle.digest('SHA-256', encode.encode(header));
  const expected = await crypto.subtle.digest('SHA-256', encode.encode('Bearer ' + key));
  const first = new Uint8Array(actual);
  const second = new Uint8Array(expected);
  let difference = 0;
  for (let i = 0; i < first.length; i++) difference |= first[i] ^ second[i];
  return difference === 0;
}

async function readBody(request, limit) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('Corps manquant.');
  const decoder = new TextDecoder('utf-8', {fatal: true});
  let body = '';
  let size = 0;
  while (true) {
    const {done, value} = await reader.read();
    if (done) return body + decoder.decode();
    size += value.length;
    if (size > limit) {
      await reader.cancel();
      throw new Error('Corps trop volumineux.');
    }
    body += decoder.decode(value, {stream: true});
  }
}

async function readJson(request, limit) {
  return JSON.parse(await readBody(request, limit));
}

async function connector(request, env, path) {
  const target = request.headers.get('X-Agent-Target') || 'local';
  const key = target === 'cloud' ? env.CLOUD_CONNECTOR_KEY : target === 'local' ? env.CONNECTOR_KEY : null;
  if (request.method !== 'POST' || !await connectorAuthorized(request, key)) {
    return json({error: 'Accès refusé.'}, 403);
  }
  const now = Date.now();
  if (path === '/connector/next') {
    await env.DB.batch([
      env.DB.prepare('DELETE FROM relay WHERE expires < ?').bind(now),
      env.DB.prepare('INSERT OR REPLACE INTO relay (id, expires) VALUES (?, ?)').bind('heartbeat:' + target, now + 10000)
    ]);
    const job = await env.DB.prepare(
      'UPDATE relay SET claimed = 1 WHERE id = (SELECT id FROM relay WHERE target = ? AND request IS NOT NULL AND claimed = 0 AND expires > ? ORDER BY expires LIMIT 1) RETURNING id, request'
    ).bind(target, now).first();
    return json({job: job ? {id: job.id, ...JSON.parse(job.request)} : null});
  }
  if (path !== '/connector/result') return json({error: 'Introuvable.'}, 404);
  const result = await readJson(request, 900000);
  if (!/^[a-f0-9-]{36}$/.test(result?.id) || !Number.isInteger(result.status) || result.status < 200 || result.status > 599) {
    return json({error: 'Résultat invalide.'}, 400);
  }
  await env.DB.prepare('UPDATE relay SET response = ? WHERE id = ? AND expires > ? AND claimed = 1 AND target = ?')
    .bind(JSON.stringify({status: result.status, payload: result.payload}), result.id, now, target).run();
  return json({ok: true});
}

async function relay(request, env, url) {
  const path = url.pathname;
  const isState = path === '/api';
  const target = request.headers.get('X-Agent-Target') || 'local';
  if (!['local', 'cloud'].includes(target)) return json({error: 'Environnement inconnu.'}, 400);
  const cloudConfigured = Boolean(env.CLOUD_CONNECTOR_KEY);
  const now = Date.now();
  const devices = await env.DB.prepare(
    "SELECT id, expires FROM relay WHERE id IN ('heartbeat:local','heartbeat:cloud')"
  ).all();
  const environments = {
    local: {configured: true, connected: devices.results.some(row => row.id === 'heartbeat:local' && row.expires > now)},
    cloud: {configured: cloudConfigured, connected: cloudConfigured && devices.results.some(row => row.id === 'heartbeat:cloud' && row.expires > now)}
  };
  const connection = {...offline, environments, target};
  const isLog = /^\/api\/log\/[a-f0-9]{24}$/.test(path);
  const isMutation = ['/api/run', '/api/draft'].includes(path) || /^\/api\/(?:stop|start|draft|review)\/[a-f0-9]{24}$/.test(path);
  if (!((request.method === 'GET' && (isState || isLog)) || (request.method === 'POST' && isMutation))) {
    return json({error: 'Route inconnue.'}, 404);
  }
  if (isMutation && (request.headers.get('Origin') !== url.origin || request.headers.get('X-Local-Token') !== 'remote')) {
    return json({error: 'Origine refusée.'}, 403);
  }
  if (!environments[target].connected) return isState ? json(connection) : json({error: 'Le connecteur sélectionné est hors ligne.'}, 503);
  const id = crypto.randomUUID();
  const query = isLog && /^\d{1,6}$/.test(url.searchParams.get('limit') ?? '') ? '?limit=' + url.searchParams.get('limit') : '';
  const body = isMutation ? await readJson(request, 200000) : null;
  const job = JSON.stringify({method: request.method, path: path + query, body});
  await env.DB.prepare('INSERT INTO relay (id, expires, request, target) VALUES (?, ?, ?, ?)').bind(id, now + 12000, job, target).run();
  for (let attempt = 0; attempt < 17 && Date.now() - now < 5000; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 275));
    const row = await env.DB.prepare('SELECT response FROM relay WHERE id = ?').bind(id).first();
    if (row?.response) {
      await env.DB.prepare('DELETE FROM relay WHERE id = ?').bind(id).run();
      const result = JSON.parse(row.response);
      return json(isState && result.status === 200 ? {...result.payload, environments, target} : result.payload, result.status);
    }
  }
  // Cancel an unclaimed request. A claimed launch may already have started.
  await env.DB.prepare('DELETE FROM relay WHERE id = ? AND claimed = 0').bind(id).run();
  return isState ? json(connection) : json({error: 'Le poste n’a pas répondu. Vérifie l’historique avant de relancer.'}, 504);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname.startsWith('/connector/')) return await connector(request, env, url.pathname);
      if (!(url.pathname === '/style.css' && request.method === 'GET')) {
        const accountRoute = await routeAccount(request, env, url);
        if (accountRoute) return accountRoute;
        if (!await signedIn(request, env)) {
          return url.pathname === '/' ? redirect('/connexion') : json({error: 'Connexion requise.'}, 401);
        }
      }
      if (url.pathname === '/api' || url.pathname.startsWith('/api/')) return await relay(request, env, url);
      const asset = Object.hasOwn(assets, url.pathname) ? assets[url.pathname] : null;
      if (!asset || request.method !== 'GET') return json({error: 'Introuvable.'}, 404);
      const bytes = Uint8Array.from(atob(asset.bytes), char => char.charCodeAt(0));
      return new Response(bytes, {headers: {...security, 'Content-Type': asset.type}});
    } catch (error) {
      if (error instanceof SyntaxError || error instanceof TypeError) return json({error: 'Requête invalide.'}, 400);
      return json({error: 'Le relais est temporairement indisponible.'}, 503);
    }
  }
};
