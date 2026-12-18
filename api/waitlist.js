// Waitlist signups: saved first (private Vercel Blob), then emailed to the team inbox in the background.
import { put } from '@vercel/blob';
import { waitUntil } from '@vercel/functions';

const MAIL = 'bestshot_startup@proton.me';
const SITE = 'https://bestshot-landing.vercel.app';
const ALLOWED = [
  /^https:\/\/bestshot-landing(-[a-z0-9-]+)?\.vercel\.app$/,
  /^https:\/\/([a-z0-9-]+\.)*claudeusercontent\.com$/,
  /^https:\/\/([a-z0-9-]+\.)*claude\.ai$/,
  /^http:\/\/localhost(:\d+)?$/
];
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const cors = (req) => {
  const o = req.headers.get('origin') || '';
  const h = { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', Vary: 'Origin' };
  if (ALLOWED.some((r) => r.test(o))) Object.assign(h, { 'Access-Control-Allow-Origin': o, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' });
  return h;
};
const json = (body, status, headers) => new Response(JSON.stringify(body), { status, headers });
const clean = (v, n = 120) => String(v ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').trim().slice(0, n);

export function OPTIONS(req) {
  return new Response(null, { status: 204, headers: cors(req) });
}

export async function POST(req) {
  const headers = cors(req);
  let d;
  try {
    const text = await req.text();
    if (text.length > 4000) throw new Error('too large');
    d = JSON.parse(text);
  } catch {
    return json({ ok: false, error: 'bad_request' }, 400, headers);
  }
  if (d._honey) return json({ ok: true }, 200, headers); // bots fill the hidden field

  const email = clean(d.email, 254).toLowerCase();
  if (!EMAIL.test(email)) return json({ ok: false, error: 'invalid_email' }, 422, headers);

  const rec = {
    email,
    venue: clean(d.venue),
    type: clean(d.type, 40),
    page: clean(d.page, 300),
    country: req.headers.get('x-vercel-ip-country') || '',
    at: new Date().toISOString()
  };
  const id = `${rec.at.replace(/[:.]/g, '-')}_${crypto.randomUUID().slice(0, 8)}`;

  try {
    await put(`waitlist/${id}.json`, JSON.stringify(rec, null, 2), { access: 'private', contentType: 'application/json' });
  } catch (e) {
    console.error('waitlist: could not save signup', e?.message);
    return json({ ok: false, error: 'store_failed' }, 500, headers);
  }

  waitUntil(notify(rec));
  return json({ ok: true }, 200, headers);
}

async function notify(rec) {
  try {
    const r = await fetch(`https://formsubmit.co/ajax/${MAIL}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Origin: SITE, Referer: `${SITE}/` },
      body: JSON.stringify({
        email: rec.email, venue: rec.venue || '—', type: rec.type || '—', country: rec.country || '—', time: rec.at,
        _subject: `Bestshot waitlist: ${rec.venue || rec.email}`, _template: 'table', _captcha: 'false'
      }),
      signal: AbortSignal.timeout(15000)
    });
    const j = await r.json().catch(() => ({}));
    if (String(j.success) !== 'true') console.warn('waitlist: email not sent', r.status, j.message || '');
  } catch (e) {
    console.warn('waitlist: email failed', e?.message);
  }
}
