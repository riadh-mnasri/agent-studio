const COOKIE = '__Host-agent-studio';
const SESSION_SECONDS = 8 * 3600;
const encoder = new TextEncoder();

function hex(bytes) {
  return Array.from(new Uint8Array(bytes), byte => byte.toString(16).padStart(2, '0')).join('');
}

async function hash(value) {
  return hex(await crypto.subtle.digest('SHA-256', encoder.encode(value)));
}

function equal(a, b) {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return mismatch === 0;
}

async function passwordVerifier(password, salt, pepper) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password + '\0' + pepper), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits(
    {name: 'PBKDF2', salt: encoder.encode(salt), iterations: 100000, hash: 'SHA-256'}, key, 256
  ));
}

function redirect(path, cookie) {
  const headers = {...security, Location: path};
  if (cookie) headers['Set-Cookie'] = cookie;
  return new Response(null, {status: 303, headers});
}

function cookieValue(request) {
  const item = request.headers.get('Cookie')?.split(';').map(value => value.trim()).find(value => value.startsWith(COOKIE + '='));
  const token = item?.slice(COOKIE.length + 1);
  return /^[a-f0-9]{64}$/.test(token ?? '') ? token : null;
}

function sessionCookie(token, duration) {
  return COOKIE + '=' + token + '; Path=/; Max-Age=' + duration + '; Secure; HttpOnly; SameSite=Strict';
}

async function signedIn(request, env) {
  const token = cookieValue(request);
  if (!token) return false;
  const row = await env.DB.prepare('SELECT expires FROM browser_sessions WHERE token_hash = ?').bind(await hash(token)).first();
  return Boolean(row && row.expires > Date.now());
}

function accountPage({setup = false, error = '', status = 200, english = false} = {}) {
  const pick = (fr, en) => english ? en : fr;
  const messages = {
    'Ouvre le formulaire depuis la page de connexion Agent Studio, puis réessaie.': 'Open the form from the Agent Studio sign-in page and try again.',
    'Configuration indisponible.': 'Setup is unavailable.',
    'Trop de tentatives. Réessaie dans dix minutes.': 'Too many attempts. Try again in ten minutes.',
    'Vérifie ton identifiant et ton mot de passe.': 'Check your username and password.',
    'Code de configuration invalide ou expiré.': 'The setup code is invalid or expired.',
    'Choisis un mot de passe d’au moins douze caractères.': 'Choose a password with at least twelve characters.',
    'Identifiant ou mot de passe incorrect.': 'Incorrect username or password.'
  };
  const lang = pick('fr', 'en');
  const title = setup ? pick('Créer ton compte', 'Create your account') : pick('Connexion', 'Sign in');
  const route = setup ? '/configuration' : '/connexion';
  const action = route + '?lang=' + lang;
  const form = setup ? '<label>' + pick('Code de configuration', 'Setup code') + '<input name="code" required autocomplete="off" maxlength="100"></label>' : '';
  const signup = setup ? '<a href="/connexion?lang=' + lang + '">' + pick('Revenir à la connexion', 'Back to sign in') + '</a>' :
    '<a href="/configuration?lang=' + lang + '">' + pick('Première configuration', 'First-time setup') + '</a>';
  return new Response(`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · Agent Studio</title><link rel="stylesheet" href="/style.css"></head><body class="auth-page"><main class="auth-card"><div class="brand"><span class="mark" aria-hidden="true">✳</span><span>Agent Studio</span></div><h1>${title}</h1><form class="auth-form" method="post" action="${action}">${form}<label>${pick('Identifiant', 'Username')}<input name="username" autocomplete="username" required maxlength="32"></label><label>${pick('Mot de passe', 'Password')}<input name="password" type="password" autocomplete="${setup ? 'new-password' : 'current-password'}" required maxlength="256" ${setup ? 'minlength="12"' : ''}></label>${error ? '<p class="error" role="alert">'+(english ? messages[error] ?? error : error)+'</p>' : ''}<button class="primary" type="submit">${setup ? pick('Créer le compte', 'Create account') : pick('Se connecter', 'Sign in')}</button></form>${signup}<p class="auth-languages"><a href="${route}?lang=fr" lang="fr">Français</a><a href="${route}?lang=en" lang="en">English</a></p></main></body></html>`,
    {status, headers: {...security, 'Content-Type': 'text/html; charset=utf-8', 'Referrer-Policy': 'same-origin'}});
}

async function consumeAttempt(request, env, kind) {
  const now = Date.now();
  const client = await hash(kind + '\0' + (request.headers.get('CF-Connecting-IP') ?? 'unknown') + '\0' + env.PASSWORD_PEPPER);
  await env.DB.prepare('DELETE FROM auth_attempts WHERE expires <= ?').bind(now).run();
  const row = await env.DB.prepare(
    'INSERT INTO auth_attempts (client, count, expires) VALUES (?, 1, ?) ON CONFLICT(client) DO UPDATE SET count = count + 1 RETURNING count'
  ).bind(client, now + 600000).first();
  return row.count <= 8;
}

async function routeAccount(request, env, url) {
  const path = url.pathname;
  const english = url.searchParams.get('lang') === 'en';
  const page = options => accountPage({...options, english});
  if (!['/connexion', '/configuration', '/session/signout'].includes(path)) return null;
  if (request.method === 'POST' && request.headers.get('Origin') !== url.origin) {
    return page({setup: path === '/configuration', error: 'Ouvre le formulaire depuis la page de connexion Agent Studio, puis réessaie.', status: 403});
  }
  if (path === '/session/signout') {
    if (request.method !== 'POST') return json({error: 'Méthode refusée.'}, 405);
    const token = cookieValue(request);
    if (token) await env.DB.prepare('DELETE FROM browser_sessions WHERE token_hash = ?').bind(await hash(token)).run();
    return redirect('/connexion', sessionCookie('', 0));
  }
  const setup = path === '/configuration';
  const owner = await env.DB.prepare('SELECT username, salt, verifier FROM owner_account WHERE id = 1').first();
  if (setup && owner) return redirect('/connexion');
  if (request.method === 'GET') return page({setup});
  if (request.method !== 'POST') return json({error: 'Méthode refusée.'}, 405);
  if (!env.PASSWORD_PEPPER) return page({setup, error: 'Configuration indisponible.', status: 503});
  if (!await consumeAttempt(request, env, path)) return page({setup, error: 'Trop de tentatives. Réessaie dans dix minutes.', status: 429});
  const fields = new URLSearchParams(await readBody(request, 4096));
  const username = fields.get('username')?.trim().toLowerCase() ?? '';
  const password = fields.get('password') ?? '';
  if (!/^[a-z0-9._-]{3,32}$/.test(username) || !password || password.length > 256) {
    return page({setup, error: 'Vérifie ton identifiant et ton mot de passe.', status: 400});
  }
  if (setup) {
    const submitted = fields.get('code')?.trim() ?? '';
    if (!env.SETUP_HASH || !(Number(env.SETUP_EXPIRES_AT) > Date.now()) ||
        !equal(await hash(submitted), env.SETUP_HASH)) return page({setup, error: 'Code de configuration invalide ou expiré.', status: 403});
    if (password.length < 12) return page({setup, error: 'Choisis un mot de passe d’au moins douze caractères.', status: 400});
    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const verifier = await passwordVerifier(password, salt, env.PASSWORD_PEPPER);
    const created = await env.DB.prepare('INSERT OR IGNORE INTO owner_account (id, username, salt, verifier) VALUES (1, ?, ?, ?)')
      .bind(username, salt, verifier).run();
    if (!created.meta.changes) return redirect('/connexion');
  } else {
    const actual = await passwordVerifier(password, owner?.salt ?? 'unconfigured', env.PASSWORD_PEPPER);
    if (!owner || !equal(actual, owner.verifier) || username !== owner.username) {
      return page({error: 'Identifiant ou mot de passe incorrect.', status: 401});
    }
  }
  const token = hex(crypto.getRandomValues(new Uint8Array(32)));
  const now = Date.now();
  await env.DB.batch([
    env.DB.prepare('DELETE FROM browser_sessions WHERE expires <= ?').bind(now),
    env.DB.prepare('INSERT INTO browser_sessions (token_hash, expires) VALUES (?, ?)').bind(await hash(token), now + SESSION_SECONDS * 1000)
  ]);
  return redirect(english ? '/?lang=en' : '/', sessionCookie(token, SESSION_SECONDS));
}
