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
const TYPES = ['Restaurant', 'Café', 'Bar', 'Hotel', 'Multi-vendor', 'Other'];

/* the same rules the form uses, so nothing malformed is stored */
const tidy = (s) => String(s ?? '').normalize('NFC').replace(/\s+/g, ' ').trim();
const checkEmail = (raw) => {
  const v = String(raw ?? '').trim();
  if (!v) return 'Enter your email address.';
  if (/\s/.test(v)) return 'Email addresses can’t contain spaces.';
  if (v.length > 254) return 'That email address is too long.';
  const at = v.lastIndexOf('@');
  if (at < 1 || v.indexOf('@') !== at) return 'Enter an email address with one @, like name@yourvenue.com.';
  const local = v.slice(0, at), dom = v.slice(at + 1).toLowerCase();
  if (local.length > 64 || !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local) || /^\.|\.$|\.\./.test(local)) return 'The part before the @ isn’t valid.';
  if (!/^(?=.{4,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}$/.test(dom)) return 'The part after the @ isn’t a valid domain, like yourvenue.com.';
  return '';
};
const checkVenue = (raw) => {
  const v = tidy(raw);
  if (!v) return '';
  if (v.length < 2) return 'Use at least 2 characters, or leave it empty.';
  if (v.length > 80) return 'Keep the venue name under 80 characters.';
  if (/https?:|www\.|@|<|>/i.test(v)) return 'Enter just the venue name, without links or email addresses.';
  if (!/^[\p{L}\p{M}\p{N} &'’.,()\/!#+\-]+$/u.test(v)) return 'Use letters, numbers and simple punctuation only.';
  if (!/[\p{L}\p{N}]/u.test(v)) return 'Include at least one letter or number.';
  return '';
};

/* best-effort limit per connection: 5 signups a minute on a warm instance */
const hits = new Map();
const limited = (ip) => {
  const now = Date.now(), list = (hits.get(ip) || []).filter((t) => now - t < 60000);
  list.push(now); hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 5;
};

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

  if (d === null || typeof d !== 'object' || Array.isArray(d)) return json({ ok: false, error: 'bad_request' }, 400, headers);
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (limited(ip)) return json({ ok: false, error: 'rate_limited' }, 429, headers);

  const fields = {};
  const eErr = typeof d.email === 'string' ? checkEmail(d.email) : 'Enter your email address.';
  const vErr = d.venue == null || typeof d.venue === 'string' ? checkVenue(d.venue) : 'Enter the venue name as text.';
  if (eErr) fields.email = eErr;
  if (vErr) fields.venue = vErr;
  if (d.type && !TYPES.includes(d.type)) fields.type = 'Choose one of the venue types.';
  if (Object.keys(fields).length) return json({ ok: false, error: 'invalid', fields }, 422, headers);

  const rec = {
    email: d.email.trim().toLowerCase(),
    venue: tidy(d.venue),
    type: d.type || '',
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
