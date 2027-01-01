// 把要公開的檔案放進 dist。影片切成 1 MB 一段，worker.js 再依瀏覽器要的範圍送出
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';

const PART = 1 << 20, sizes = {};
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const f of ['index.html', 'form.html', 'desk.html', 'wanted.html', 'ticket.html', 'card.html', 'wanted-card3.jpg', 'wanted-line4.jpg', 'line.html', 'plea.html', 'siege.html', 'siege-card1.jpg', 'siege-line1.jpg', 'plea-card1.jpg', 'plea-line1.jpg', 'games.js', 'hunt.html', 'hunt.js', 'hunt-t3.webp', 'hunt-t4.webp', 'hunt-t5.webp', 'hunt-ks.webp', 'hunt-b1.webp', 'hunt-b2.webp', 'hunt-paper.webp', 'hunt-m1.webp', 'hunt-m2.webp', 'hunt-face.jpg', 'coins.json', 'img', 'try']) if (existsSync(f)) cpSync(f, 'dist/' + f, { recursive: true });
for (const f of readdirSync('v').filter(f => /^\d\dn?\.mp4$/   /* 編號後面有 n：還沒換上的新版，只給測試版用 */.test(f))) {
  const no = f.slice(0, -4), b = readFileSync('v/' + f);
  sizes[no] = b.length;
  mkdirSync('dist/part/' + no, { recursive: true });
  for (let i = 0; i * PART < b.length; i++) writeFileSync(`dist/part/${no}/${i}.bin`, b.subarray(i * PART, (i + 1) * PART));
}
writeFileSync('dist/_headers', '/*\n  X-Robots-Tag: noindex\n/img/*\n  Cache-Control: public, max-age=31536000, immutable\n/try/img/*\n  Cache-Control: public, max-age=31536000, immutable\n');
writeFileSync('cf/sizes.json', JSON.stringify(sizes));
console.log(Object.keys(sizes).length + ' 支影片');
