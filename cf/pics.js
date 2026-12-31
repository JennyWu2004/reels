// 證據牆的照片：存在 Durable Object。只有試算表裡還看得到的線報，照片才會送出；隱藏或撤回後就看不到
import { DurableObject } from 'cloudflare:workers';

const API = 'https://script.google.com/a/~/macros/s/AKfycbyWC_7ZYGGnHtsErOQmt5V77jWaUagmqg4Fk87GdKMU478aFf38XxM-0LQWB9j2tO6C/exec';
const MAX = 700 * 1024, KEEP = 1500, FRESH = 10 * 60e3, HOUR = 3600e3;
const rand = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => x.toString(16).padStart(2, '0')).join('');
const json = (v, status = 200) => Response.json(v, { status, headers: { 'Cache-Control': 'no-store' } });

export async function pic(req, env) {
  const u = new URL(req.url), id = (/^\/pic\/([0-9a-f]{24})\.jpg$/.exec(u.pathname) || [])[1], box = env.PICS.get(env.PICS.idFromName('all'));
  if (req.method === 'POST' && u.pathname === '/pic') {
    if (req.headers.get('Origin') !== u.origin) return json({ err: '不能從這裡上傳' }, 403);
    if (+req.headers.get('Content-Length') > MAX) return json({ err: '照片太大' }, 413);
    const b = new Uint8Array(await req.arrayBuffer());
    if (b.length > MAX) return json({ err: '照片太大' }, 413);
    if (b.length < 200 || b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) return json({ err: '照片格式不對' }, 415);
    const r = await box.add(b, req.headers.get('CF-Connecting-IP') || '');
    return json(r, r.err ? 429 : 200);
  }
  if (!id) return new Response('Not found', { status: 404 });
  if (req.method === 'DELETE') return json({ ok: await box.drop(id, req.headers.get('X-Key') || '') });
  if (req.method !== 'GET') return new Response(null, { status: 405 });
  const b = await box.read(id);
  if (b === 0) return new Response('Try again', { status: 503, headers: { 'Cache-Control': 'no-store', 'Retry-After': '3' } });
  if (!b) return new Response('Not found', { status: 404, headers: { 'Cache-Control': 'no-store' } });
  return new Response(b, { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'private, max-age=60', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex', 'Content-Security-Policy': "default-src 'none'" } });
}

export class Pics extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS pics (id TEXT PRIMARY KEY, k TEXT, at INTEGER, b BLOB)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS seen (n INTEGER PRIMARY KEY, at INTEGER, ids TEXT)');
    const s = this.sql.exec('SELECT at, ids FROM seen WHERE n=1').toArray()[0];     // 上次查到的名單，重新啟動後先用這份
    this.hits = new Map(); this.live = s ? new Set(JSON.parse(s.ids)) : null; this.at = s ? s.at : 0; this.wait = 0; this.job = null;
  }
  add(b, ip) {
    const now = Date.now(), h = (this.hits.get(ip) || []).filter(t => now - t < HOUR);
    if (h.length >= 40) return { err: '傳太多張了，晚一點再試' };
    if (this.sql.exec('SELECT COUNT(*) AS n FROM pics').one().n >= KEEP) return { err: '照片已經放滿了' };
    h.push(now); this.hits.set(ip, h);
    const id = rand(12), key = rand(12);
    this.sql.exec('INSERT INTO pics VALUES (?,?,?,?)', id, key, now, b);
    return { id, key };
  }
  drop(id, key) { return this.sql.exec('DELETE FROM pics WHERE id=? AND k=? RETURNING id', id, key).toArray().length > 0; }
  // 向試算表查目前看得到的線報用了哪些照片；失敗就沿用上次的名單，10 秒後再查
  ask() {
    if (this.job || Date.now() < this.wait) return this.job;
    this.job = fetch(this.env.API || API, { method: 'POST', body: JSON.stringify({ f: 'social', a: [''] }), signal: AbortSignal.timeout(15e3) }).then(r => r.json()).then(r => {
      const ids = [...new Set(['98', '99'].flatMap(n => r.ok.says[n] || []).flatMap(c => [...c.text.matchAll(/【照片#([0-9a-f]{24})/g)].map(m => m[1])))];
      this.live = new Set(ids); this.at = Date.now();
      this.sql.exec('INSERT OR REPLACE INTO seen VALUES (1,?,?)', this.at, JSON.stringify(ids));
    }).catch(() => { this.wait = Date.now() + 10e3; }).finally(() => { this.job = null; });
    return this.job;
  }
  async read(id) {
    const r = this.sql.exec('SELECT at, b FROM pics WHERE id=?', id).toArray()[0];
    if (!r) return null;
    if (Date.now() - r.at < +(this.env.FRESH || FRESH)) return r.b;      // 剛上傳、還在送出
    const old = Date.now() - this.at, has = () => !!this.live && this.live.has(id);
    if (old > +(this.env.STALE || 60e3)) {
      const j = this.ask();
      if (!has() || old > HOUR) await j;                                   // 名單裡有就先送出，背景再更新；超過一小時沒更新才等
      else if (j) this.ctx.waitUntil(j);
    }
    return has() ? r.b : Date.now() - this.at > +(this.env.STALE || 60e3) ? 0 : null;   // 0＝現在問不到，請稍後再試
  }
}
