// Cloudflare Worker: выдаёт одноразовый билет на регистрацию.
// Секреты: SUPABASE_URL, SUPABASE_SERVICE_KEY, TURNSTILE_SECRET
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
