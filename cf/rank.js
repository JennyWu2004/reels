// 小遊戲「獵殺比爾」的命中數排行榜。測試版（try）和正式版（main）分開存，每人只留最高的一次
import { DurableObject } from 'cloudflare:workers';

const json = (v, status = 200) => Response.json(v, { status, headers: { 'Cache-Control': 'no-store' } });
const WHO = /^(0[1-9]|[12]\d|30|n01)$/, HOUR = 3600e3;
// 31 建檔前的編號是 n01，紀錄都算同一個人
const one = w => w === '31' ? 'n01' : w;

export async function rank(req, env) {
  const u = new URL(req.url), box = env.RANK.get(env.RANK.idFromName('all'));
  if (req.method === 'GET') return json({ list: await box.list(u.searchParams.get('b') === 'try' ? 'try' : 'main') });
  if (req.method !== 'POST') return new Response(null, { status: 405 });
  if (req.headers.get('Origin') !== u.origin) return json({ err: '不能從這裡送出' }, 403);
  const t = await req.text();
  let d; try { d = JSON.parse(t.slice(0, 500)); } catch (e) { return json({ err: '資料不對' }, 400); }
  if (d) d.who = one(d.who);
  const n = (k, max) => Number.isInteger(d[k]) && d[k] >= 0 && d[k] <= max;
  if (!d || !WHO.test(d.who) || !['try', 'main'].includes(d.b) || !n('hits', 5000) || !n('head', d.hits) || !n('best', d.hits) || !n('men', 99)) return json({ err: '資料不對' }, 400);
  const r = await box.add(d, req.headers.get('CF-Connecting-IP') || '');
  return json(r, r.err ? 429 : 200);
}

/* 榮譽勳章：協助追捕過的人各一枚，記第一次領到的時間。只能查指定的人，不列出全部 */
export async function medal(req, env) {
  const u = new URL(req.url), box = env.RANK.get(env.RANK.idFromName('all'));
  if (req.method === 'GET') {
    const w = one(u.searchParams.get('who'));
    return WHO.test(w) ? json({ at: await box.medal(u.searchParams.get('b') === 'try' ? 'try' : 'main', w) }) : json({ err: '資料不對' }, 400);
  }
  if (req.method !== 'POST') return new Response(null, { status: 405 });
  if (req.headers.get('Origin') !== u.origin) return json({ err: '不能從這裡送出' }, 403);
  let d; try { d = JSON.parse((await req.text()).slice(0, 300)); } catch (e) { return json({ err: '資料不對' }, 400); }
  if (d) d.who = one(d.who);
  if (!d || !WHO.test(d.who) || !['try', 'main'].includes(d.b) || !['hunt', 'help'].includes(d.how)) return json({ err: '資料不對' }, 400);
  return json({ at: await box.award(d) });
}

export class Rank extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql; this.seen = new Map();
    this.sql.exec('CREATE TABLE IF NOT EXISTS rank (b TEXT, who TEXT, hits INTEGER, head INTEGER, best INTEGER, men INTEGER, at INTEGER, PRIMARY KEY (b, who))');
    this.sql.exec('CREATE TABLE IF NOT EXISTS medal (b TEXT, who TEXT, how TEXT, at INTEGER, PRIMARY KEY (b, who))');
  }
  medal(b, who) { const r = this.sql.exec('SELECT at FROM medal WHERE b=? AND who=?', b, who).toArray()[0]; return r ? r.at : 0; }
  award(d) { this.sql.exec('INSERT OR IGNORE INTO medal VALUES (?,?,?,?)', d.b, d.who, d.how, Date.now()); return this.medal(d.b, d.who); }
  list(b) { return this.sql.exec('SELECT who, hits, head, best, men, at FROM rank WHERE b=? ORDER BY hits DESC, at', b).toArray(); }
  add(d, ip) {
    const now = Date.now(), h = (this.seen.get(ip) || []).filter(t => now - t < HOUR);
    if (h.length >= 120) return { err: '送出太多次了，晚一點再試' };
    h.push(now); this.seen.set(ip, h);
    const o = this.sql.exec('SELECT hits FROM rank WHERE b=? AND who=?', d.b, d.who).toArray()[0];
    if (o && o.hits >= d.hits) return { kept: o.hits > d.hits ? o.hits : 0, list: this.list(d.b) };
    this.sql.exec('INSERT OR REPLACE INTO rank VALUES (?,?,?,?,?,?,?)', d.b, d.who, d.hits, d.head, d.best, d.men, now);
    return { list: this.list(d.b) };
  }
}
