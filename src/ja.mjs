// 日文版：中文网页生成后，按 ja.json 逐句换成日文。少翻一句就停下来报错，不会漏掉。
import { readFileSync } from 'node:fs';
const dict = JSON.parse(readFileSync(new URL('./ja.json', import.meta.url), 'utf8'));
const han = /[\u3400-\u9fff]/;
const same = /^(© \d+ )?(colsum)?株式会社$/; // 两种语言写法一样
const labels = { 电话: '電話', 邮箱: 'メール', 代表人: '代表者', 地址: '所在地' };

export function toJa(html, page) {
  const miss = new Set();
  const tr = (s) => {
    const t = s.trim();
    if (!han.test(t) || same.test(t)) return s;
    const put = (x) => s.replace(t, () => x);
    if (dict[t]) return put(dict[t]);
    if (t.includes('｜')) return put(t.split('｜').map(tr).join('｜'));
    const p = t.match(/^第 (\d+) 页$/);
    if (p) return put(`${p[1]}ページ目`);
    const l = t.match(/^(电话|邮箱|代表人|地址)(?: ([\w@.\-]+))?$/);
    if (l) return put(labels[l[1]] + (l[2] ? ` ${l[2]}` : ''));
    miss.add(t);
    return s;
  };
  const out = html
    .replace(/>([^<]+)</g, (_, t) => `>${tr(t)}<`)
    .replace(/ (alt|aria-label|content|data-[a-z]+)="([^"]*)"/g, (_, k, v) => ` ${k}="${tr(v)}"`)
    .replace(/ href="\/(?!assets\/|favicon)([^"]*)"/g, (_, u) => ` href="/ja${u && !u.startsWith('#') ? '/' : ''}${u}"`)
    .replace(/<a ([^>]*)href="(https:[^"]+)"/g, '<a $1href="$2" hreflang="zh-CN"')
    .replace(/(<a class="btn[^>]*hreflang="zh-CN"[^>]*>)([^<（]+)</g, '$1$2（中国語）<')
    // 两个业务网站只有中文，先告诉日文读者
    .replace(/(<div class="quick">.*?<\/div>)/g, (m) => m.replace(/<\/div>$/, '<p class="lk">リンク先は中国語のサイトです。</p></div>'));
  if (miss.size) throw new Error(`${page} 还没有日文：\n${[...miss].join('\n')}`);
  return out;
}
