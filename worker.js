// Cloudflare Worker: выдаёт одноразовый билет на регистрацию.
// Секреты: SUPABASE_URL, SUPABASE_SERVICE_KEY, TURNSTILE_SECRET
// Discord: DISCORD_CLIENT_ID, DISCORD_GUILD_ID (в wrangler.jsonc), DISCORD_CLIENT_SECRET, DISCORD_BOT_TOKEN, STATE_SECRET (секреты)
// Всё остальное (статика сайта) отдаётся как раньше через ASSETS.

const json = (obj, status = 200, extra = {}) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store', ...extra }
  });

// IPv6 режем до /64 — иначе один хостер с /48 даёт миллиарды "разных" адресов
function ipKey(ip) {
  if (!ip.includes(':')) return ip;
  let [head, tail = ''] = ip.toLowerCase().split('::');
  const h = head ? head.split(':') : [];
  const t = tail ? tail.split(':') : [];
  const full = [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill('0'), ...t];
  return full.slice(0, 4).map(x => x.padStart(4, '0')).join(':') + '::/64';
}

// user+tag@x → user@x ; для gmail ещё убираем точки
function normEmail(e) {
  let [u, d] = e.trim().toLowerCase().split('@');
  u = u.split('+')[0];
  if (d === 'googlemail.com') d = 'gmail.com';
  if (d === 'gmail.com') u = u.replace(/\./g, '');
  return `${u}@${d}`;
}

function getCookie(req, name) {
  const m = (req.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + name + '=([0-9a-f]{32})'));
  return m ? m[1] : null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/discord/start') return discordStart(request, env, url);
    if (url.pathname === '/api/discord/callback') return discordCallback(request, env, url);
    if (url.pathname === '/api/octane' || url.pathname === '/api/octane/avatar') return octane(request, url);
    if (url.pathname === '/api/transcribe') return transcribe(request, env);
    if (url.pathname === '/api/invite') return invite(request, env, url);
    const page = request.method === 'GET' && url.pathname.match(/^\/([A-Za-z0-9_]{1,20})\/?$/);
    if (page && !NOT_PROFILE.includes(page[1].toLowerCase())) return preview(request, env, url, page[1].toLowerCase());
    if (url.pathname !== '/api/ticket') return env.ASSETS.fetch(request);

    if (request.method !== 'POST') return json({ error: 'method' }, 405);
    if (!env.SUPABASE_SERVICE_KEY || !env.TURNSTILE_SECRET || !env.SUPABASE_URL) {
      console.error('missing secrets', { key: !!env.SUPABASE_SERVICE_KEY, ts: !!env.TURNSTILE_SECRET, url: !!env.SUPABASE_URL });
      return json({ error: 'server' }, 500);
    }
    if (request.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);

    // ---- 1. Cloudflare WARP / 1.1.1.1 ----
    // Трафик WARP приходит в Worker с ASN самого Cloudflare (13335).
    // Список IP-диапазонов WARP Cloudflare не публикует, поэтому проверяем по ASN.
    const cf = request.cf || {};
    if (cf.asn === 13335 || request.headers.has('cf-warp-tag-id')) {
      return json({ error: 'warp' }, 403);
    }

    // ---- 2. Входные данные ----
    let body;
    try { body = await request.json(); } catch { return json({ error: 'bad' }, 400); }
    const email = String(body.email || '').trim();
    const fp = String(body.fp || '');
    const token = String(body.token || '');
    if (!/^[^@\s]{1,64}@[^@\s]{1,255}\.[^@\s]{2,}$/.test(email) || email.length > 254) return json({ error: 'bad' }, 400);
    if (!/^[0-9a-f]{64}$/.test(fp)) return json({ error: 'bad' }, 400);
    if (!token || token.length > 2048) return json({ error: 'cap' }, 400);

    const ip = request.headers.get('cf-connecting-ip') || '';
    if (!ip) return json({ error: 'bad' }, 400);

    // ---- 3. Turnstile (проверка на сервере, токен одноразовый) ----
    const tv = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: token, remoteip: ip })
    }).then(r => r.json()).catch(() => null);
    if (!tv || !tv.success) return json({ error: 'cap' }, 400);

    // ---- 4. id устройства (HttpOnly cookie) ----
    let did = getCookie(request, 'did');
    let setCookie = {};
    if (!did) {
      did = [...crypto.getRandomValues(new Uint8Array(16))].map(b => b.toString(16).padStart(2, '0')).join('');
      setCookie = { 'set-cookie': `did=${did}; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax` };
    }

    // ---- 5. Лимиты в БД (атомарно) ----
    const key = env.SUPABASE_SERVICE_KEY;
    const headers = { apikey: key, 'content-type': 'application/json' };
    if (key.startsWith('eyJ')) headers.authorization = `Bearer ${key}`;   // старый JWT-ключ; sb_secret_ уходит только в apikey

    let res;
    try {
      res = await fetch(`${env.SUPABASE_URL}/rest/v1/rpc/issue_signup_ticket`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          p_email: email,
          p_email_norm: normEmail(email),
          p_did: did,
          p_fp: fp,
          p_ip: ipKey(ip)
        })
      });
    } catch (e) { console.error('rpc fetch failed', e); return json({ error: 'server' }, 502, setCookie); }
    if (!res.ok) { console.error('rpc error', res.status, await res.text().catch(() => '')); return json({ error: 'server' }, 502, setCookie); }
    const out = await res.json().catch(() => null);
    if (!out) return json({ error: 'server' }, 502, setCookie);
    if (!out.ok) return json({ error: out.reason }, 429, setCookie);
    return json({ ticket: out.ticket }, 200, setCookie);
  }
};


/* превью ссылки для Discord и Telegram: подставляем в index.html имя, описание и аватарку */
const NOT_PROFILE = ['dashboard', 'login', 'admin', 'api', 'index', 'assets', 'preview', 'leaderboard'];
const escHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

async function preview(request, env, url, name) {
  let p = null;
  try {
    const get = async q => {
      const r = await fetch(`${env.SUPABASE_URL}/rest/v1/${q}`, { headers: { apikey: SB_PUB } });
      return r.ok ? (await r.json())[0] : null;
    };
    const cols = 'display_name,username,bio,avatar_url,banned';
    p = await get(`profiles?username=eq.${name}&select=${cols}`);
    if (!p) p = (await get(`aliases?username=eq.${name}&select=profiles(${cols})`))?.profiles;
  } catch (e) { console.error('preview', e); }
  if (!p || p.banned) return env.ASSETS.fetch(request);

  const page = await env.ASSETS.fetch(new Request(new URL('/', url)));
  const title = p.display_name || p.username;
  const desc = String(p.bio || '@' + p.username).slice(0, 200);
  const image = String(p.avatar_url || '').startsWith(env.SUPABASE_URL + '/storage/v1/object/public/media/') ? p.avatar_url : '';
  const meta = [['og:title', title], ['og:description', desc], ['og:url', url.origin + '/' + name], ['og:site_name', 'niceui'], ['og:image', image]]
    .filter(([, v]) => v).map(([k, v]) => `<meta property="${k}" content="${escHtml(v)}">`).join('') + '<meta name="twitter:card" content="summary">';
  return new HTMLRewriter()
    .on('title', { element: el => { el.setInnerContent(title); } })
    .on('meta[name="description"]', { element: el => { el.setAttribute('content', desc); } })
    .on('head', { element: el => { el.append(meta, { html: true }); } })
    .transform(page);
}

// карточка Discord-сервера: название, значок и число людей по коду приглашения
// распознавание текста песни (Workers AI). Только для вошедших и только их собственный файл
async function transcribe(request, env) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (!env.AI) return json({ error: 'AI не подключён в wrangler.jsonc' }, 500);
  try {
    const auth = request.headers.get('authorization') || '';
    const who = await fetch(`${env.SUPABASE_URL}/auth/v1/user`, { headers: { apikey: env.SUPABASE_SERVICE_KEY, authorization: auth } });
    if (!who.ok) return json({ error: 'войди в аккаунт' }, 401);
    const { id } = await who.json();
    const { url, prompt } = await request.json();
    const own = `${env.SUPABASE_URL}/storage/v1/object/public/media/${id}/`;
    const clean = typeof url === 'string' ? new URL(url).href : '';
    if (!clean.startsWith(own)) return json({ error: 'нужен твой загруженный файл' }, 400);
    const file = await fetch(clean);
    if (!file.ok) return json({ error: 'файл не найден' }, 404);
    const bytes = new Uint8Array(await file.arrayBuffer());
    if (bytes.length > 8e6) return json({ error: 'файл больше 8 МБ' }, 413);
    let audio;
    if (bytes.toBase64) audio = bytes.toBase64();
    else { let s = ''; for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768)); audio = btoa(s); }
    const out = await env.AI.run('@cf/openai/whisper-large-v3-turbo', { audio, condition_on_previous_text: false, ...(typeof prompt === 'string' && prompt ? { initial_prompt: prompt.slice(0, 600) } : {}) });
    return json({ segments: out.segments || [] });
  } catch (e) {
    console.error('transcribe', e);
    return json({ error: String(e.message || e).slice(0, 160) }, 500);
  }
}

async function invite(request, env, url) {
  const code = url.searchParams.get('code') || '';
  if (request.method !== 'GET' || !/^[a-zA-Z0-9-]{2,32}$/.test(code)) return json({ error: 'bad' }, 400);
  const headers = { 'user-agent': DC_UA };
  const get = h => fetch(`${DC}/invites/${code}?with_counts=true`, { headers: h, cf: { cacheTtlByStatus: { '200-299': 300, '404': 60 } } });
  try {
    // сначала от имени бота (у него свои лимиты), если не вышло, то без токена
    let r = env.DISCORD_BOT_TOKEN ? await get({ ...headers, authorization: 'Bot ' + env.DISCORD_BOT_TOKEN }) : null;
    if (!r || !r.ok) r = await get(headers);
    const i = r.ok ? await r.json() : null;
    if (!r.ok) console.error('invite', r.status);
    if (!i || !i.guild) return json({ error: 'none', code: r.status }, r.status === 404 ? 404 : 502);
    return json({ id: i.guild.id, name: i.guild.name, icon: i.guild.icon, online: i.approximate_presence_count, members: i.approximate_member_count },
      200, { 'cache-control': 'public, max-age=300' });
  } catch (e) { console.error('invite', e); return json({ error: 'server' }, 502); }
}

// виджет Octane: браузер не ходит на octane.wtf сам, запрос идёт через Worker
async function octane(request, url) {
  const id = url.searchParams.get('id') || '';
  if (request.method !== 'GET' || !/^\d{1,12}$/.test(id)) return json({ error: 'bad' }, 400);
  const cache = { 'cache-control': 'public, max-age=300' };
  const get = u => fetch(u, { headers: { 'user-agent': 'niceui.bond widget' }, cf: { cacheTtl: 300 } });
  try {
    if (url.pathname === '/api/octane') {
      const r = await get('https://octane.wtf/apisite/users/v1/users/' + id);
      const u = r.ok ? await r.json() : null;
      if (!u || !u.name || u.isBanned) return json({ error: 'none' }, 404);
      return json({ name: u.name, displayName: u.displayName, created: u.created, hasVerifiedBadge: !!u.hasVerifiedBadge }, 200, cache);
    }
    let src = '';
    for (const size of ['420x420', '48x48']) {
      const r = await get(`https://octane.wtf/apisite/thumbnails/v1/users/avatar-headshot?userIds=${id}&size=${size}&format=png`);
      src = (r.ok && (await r.json())?.data?.[0]?.imageUrl) || '';
      if (src) break;
    }
    const full = src && new URL(src, 'https://octane.wtf');
    if (!full || full.protocol !== 'https:') return json({ error: 'none' }, 404);
    const img = await get(full.href);
    const type = img.headers.get('content-type') || '';
    if (!img.ok || !/^image\/(png|jpeg|webp)/.test(type)) return json({ error: 'none' }, 404);
    return new Response(img.body, { headers: { 'content-type': type, 'x-content-type-options': 'nosniff', ...cache } });
  } catch (e) { console.error('octane', e); return json({ error: 'server' }, 502); }
}

/* =====================================================================
   Подключение Discord: OAuth2 (identify, email, guilds.join) + бот добавляет человека на сервер.
   Секреты остаются в Worker, браузер их не видит. Токен пользователя нигде не сохраняется.
   ===================================================================== */
const DC = 'https://discord.com/api/v10';
const DC_UA = 'DiscordBot (https://niceui.bond, 1.0)';
const SB_PUB = 'sb_publishable_a2jwK1usWCx2MQHkVmAjyw_C8glzoBs';   // публичный ключ, он и так лежит в app.js
const enc = new TextEncoder();

const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
const randHex = n => [...crypto.getRandomValues(new Uint8Array(n))].map(b => b.toString(16).padStart(2, '0')).join('');
const hmacKey = secret => crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);

async function signState(secret, obj) {
  const p = b64u(enc.encode(JSON.stringify(obj)));
  const sig = await crypto.subtle.sign('HMAC', await hmacKey(secret), enc.encode(p));
  return p + '.' + b64u(sig);
}
async function readState(secret, state) {
  const [p, sg] = String(state || '').split('.');
  if (!p || !sg) return null;
  try {
    if (!(await crypto.subtle.verify('HMAC', await hmacKey(secret), unb64u(sg), enc.encode(p)))) return null;
    const o = JSON.parse(new TextDecoder().decode(unb64u(p)));
    return o && typeof o.uid === 'string' && typeof o.n === 'string' && o.exp > Date.now() ? o : null;
  } catch { return null; }
}

function dcConfigOk(env) {
  const miss = ['DISCORD_CLIENT_ID', 'DISCORD_CLIENT_SECRET', 'DISCORD_BOT_TOKEN', 'DISCORD_GUILD_ID', 'STATE_SECRET', 'SUPABASE_URL', 'SUPABASE_SERVICE_KEY'].filter(k => !env[k]);
  if (miss.length) { console.error('discord: не заданы', miss.join(', ')); return false; }
  if (!/^\d{15,21}$/.test(env.DISCORD_GUILD_ID)) { console.error('discord: DISCORD_GUILD_ID должен быть числом (ID сервера)'); return false; }
  if (env.DISCORD_ROLE_ID && !/^\d{15,21}$/.test(env.DISCORD_ROLE_ID)) { console.error('discord: DISCORD_ROLE_ID должен быть числом'); return false; }
  if (String(env.STATE_SECRET).length < 24) { console.error('discord: STATE_SECRET слишком короткий'); return false; }
  return true;
}

// шаг 1: браузер просит ссылку на Discord; мы узнаём, кто это, и подписываем state
async function discordStart(request, env, url) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  if (request.headers.get('origin') !== url.origin) return json({ error: 'origin' }, 403);
  if (!dcConfigOk(env)) return json({ error: 'server' }, 500);
  const jwt = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '');
  if (!jwt || jwt.length > 4096) return json({ error: 'auth' }, 401);
  const r = await fetch(`${env.SUPABASE_URL}/auth/v1/user`, { headers: { apikey: SB_PUB, authorization: 'Bearer ' + jwt } }).catch(() => null);
  const u = r && r.ok ? await r.json().catch(() => null) : null;
  if (!u || !u.id) return json({ error: 'auth' }, 401);

  const n = randHex(16);
  const state = await signState(env.STATE_SECRET, { uid: u.id, n, exp: Date.now() + 10 * 60 * 1000 });
  const q = new URLSearchParams({
    client_id: env.DISCORD_CLIENT_ID, response_type: 'code',
    redirect_uri: url.origin + '/api/discord/callback',
    scope: 'identify email guilds.join', state
  });
  return json({ url: 'https://discord.com/oauth2/authorize?' + q }, 200,
    { 'set-cookie': `dnonce=${n}; Path=/api/discord; Max-Age=600; HttpOnly; Secure; SameSite=Lax` });
}

// шаг 2: Discord вернул человека сюда с кодом
async function discordCallback(request, env, url) {
  const back = code => new Response(null, {
    status: 302,
    headers: {
      location: '/dashboard?dc=' + code,
      'cache-control': 'no-store',
      'set-cookie': 'dnonce=; Path=/api/discord; Max-Age=0; HttpOnly; Secure; SameSite=Lax'
    }
  });
  if (request.method !== 'GET') return json({ error: 'method' }, 405);
  if (!dcConfigOk(env)) return back('fail');
  if (url.searchParams.get('error')) return back('cancel');

  const st = await readState(env.STATE_SECRET, url.searchParams.get('state'));
  const nonce = ((request.headers.get('cookie') || '').match(/(?:^|; )dnonce=([0-9a-f]{32})/) || [])[1];
  if (!st || !nonce || st.n !== nonce) return back('fail');         // подделка или чужой браузер
  const code = url.searchParams.get('code') || '';
  if (!code || code.length > 512) return back('fail');

  // код -> токен
  const tr = await fetch(DC + '/oauth2/token', {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded', 'user-agent': DC_UA },
    body: new URLSearchParams({
      client_id: env.DISCORD_CLIENT_ID, client_secret: env.DISCORD_CLIENT_SECRET,
      grant_type: 'authorization_code', code, redirect_uri: url.origin + '/api/discord/callback'
    })
  }).catch(() => null);
  const tk = tr && tr.ok ? await tr.json().catch(() => null) : null;
  if (!tk || !tk.access_token) { console.error('discord token', tr && tr.status); return back('fail'); }

  // кто это
  const ur = await fetch(DC + '/users/@me', { headers: { authorization: 'Bearer ' + tk.access_token, 'user-agent': DC_UA } }).catch(() => null);
  const du = ur && ur.ok ? await ur.json().catch(() => null) : null;
  if (!du || !/^\d{15,21}$/.test(du.id || '')) return back('fail');
  if (!du.verified) return back('unverified');                       // почта в Discord не подтверждена
  const minDays = Number(env.DISCORD_MIN_AGE_DAYS) || 0;             // по желанию: не пускать совсем новые аккаунты
  if (minDays > 0) {
    const created = Number((BigInt(du.id) >> 22n) + 1420070400000n);
    if (Date.now() - created < minDays * 864e5) return back('young');
  }

  // бот добавляет человека на сервер (и выдаёт роль, если задана)
  let joined = false;
  try {
    const jr = await fetch(`${DC}/guilds/${env.DISCORD_GUILD_ID}/members/${du.id}`, {
      method: 'PUT',
      headers: { authorization: 'Bot ' + env.DISCORD_BOT_TOKEN, 'content-type': 'application/json', 'user-agent': DC_UA },
      body: JSON.stringify({ access_token: tk.access_token })
    });
    joined = jr.status === 201 || jr.status === 204;                 // 201 добавлен, 204 уже был на сервере
    if (!joined) console.error('discord guild join', jr.status, (await jr.text().catch(() => '')).slice(0, 300));
    if (joined && env.DISCORD_ROLE_ID) {
      const rr = await fetch(`${DC}/guilds/${env.DISCORD_GUILD_ID}/members/${du.id}/roles/${env.DISCORD_ROLE_ID}`, {
        method: 'PUT', headers: { authorization: 'Bot ' + env.DISCORD_BOT_TOKEN, 'user-agent': DC_UA }
      });
      if (!rr.ok) console.error('discord role', rr.status);
    }
  } catch (e) { console.error('discord join error', e); }

  // запись в базу: только через сервисный ключ
  const key = env.SUPABASE_SERVICE_KEY;
  const headers = { apikey: key, 'content-type': 'application/json' };
  if (key.startsWith('eyJ')) headers.authorization = `Bearer ${key}`;
  let out = null;
  try {
    const res = await fetch(`${env.SUPABASE_URL}/rest/v1/rpc/link_discord`, {
      method: 'POST', headers,
      body: JSON.stringify({
        p_user: st.uid, p_did: du.id,
        p_username: String(du.username || '').slice(0, 40), p_name: String(du.global_name || '').slice(0, 40),
        p_email: String(du.email || '').slice(0, 254), p_verified: true, p_joined: joined
      })
    });
    out = res.ok ? await res.json().catch(() => null) : null;
    if (!res.ok) console.error('link_discord', res.status, (await res.text().catch(() => '')).slice(0, 300));
  } catch (e) { console.error('link_discord error', e); }
  if (!out) return back('fail');
  if (!out.ok) return back(out.reason === 'taken' ? 'taken' : 'fail');
  return back(joined ? 'ok' : 'okp');
}
