// 影片：靜態檔案不支援分段讀取（iPhone 需要），所以由這裡依 Range 把小段接起來送出
import sizes from './sizes.json';
import { pic } from './pics.js';
import { rank, medal } from './rank.js';
export { Pics } from './pics.js';
export { Rank } from './rank.js';

const PART = 1 << 20;

// 回傳 [開始, 結束]；沒有指定範圍是 null，範圍不成立是 false
function range(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header || '');
  if (!m || (!m[1] && !m[2])) return null;
  const a = m[1] ? +m[1] : Math.max(0, size - m[2]), b = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
  return a < size && a <= b ? [a, b] : false;
}

async function send(env, url, no, a, b, out) {
  try {
    for (let i = Math.floor(a / PART); i * PART <= b; i++) {
      const r = await env.ASSETS.fetch(new URL(`/part/${no}/${i}.bin`, url));
      if (!r.ok) throw new Error('part ' + r.status);
      const from = Math.max(0, a - i * PART), to = Math.min(PART, b - i * PART + 1);
      if (from === 0 && (i + 1) * PART - 1 <= b) await r.body.pipeTo(out, { preventClose: true });
      else {
        const w = out.getWriter();
        await w.write(new Uint8Array(await r.arrayBuffer(), from, to - from));
        w.releaseLock();
      }
    }
    await out.close();
  } catch (e) {
    await out.abort(e).catch(() => {});   // 看到一半關掉影片也會走到這裡
  }
}

export default {
  async fetch(req, env, ctx) {
    if (/^\/pic(\/|$)/.test(new URL(req.url).pathname)) return pic(req, env);
    if (new URL(req.url).pathname === '/rank') return rank(req, env);
    if (new URL(req.url).pathname === '/medal') return medal(req, env);
    const no = (/^\/v\/(\d\dn?)\.mp4$/.exec(new URL(req.url).pathname) || [])[1], size = sizes[no];
    if (!size) return new Response('Not found', { status: 404 });
    if (req.method !== 'GET' && req.method !== 'HEAD') return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    const h = { 'Content-Type': 'video/mp4', 'Accept-Ranges': 'bytes', 'Cache-Control': 'public, max-age=86400', 'X-Robots-Tag': 'noindex' };
    const r = range(req.headers.get('Range'), size);
    if (r === false) return new Response(null, { status: 416, headers: { ...h, 'Content-Range': 'bytes */' + size } });
    const [a, b] = r || [0, size - 1];
    if (r) h['Content-Range'] = `bytes ${a}-${b}/${size}`;
    if (req.method === 'HEAD') return new Response(null, { status: r ? 206 : 200, headers: { ...h, 'Content-Length': String(b - a + 1) } });
    const { readable, writable } = new FixedLengthStream(b - a + 1);
    ctx.waitUntil(send(env, req.url, no, a, b, writable));
    return new Response(readable, { status: r ? 206 : 200, headers: h });
  }
};
