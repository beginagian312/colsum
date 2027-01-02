import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { origin, preview } from './src/config.mjs';
import { chat, footer, header, langSwitch } from './src/layout.mjs';
import { news } from './src/news.mjs';
import * as P from './src/pages.mjs';
import { toJa } from './src/ja.mjs';

const PER = 9; // 消息列表每页几条
const co = 'colsum株式会社';
// 文件内容变了，网址后面的版本号就变，浏览器不会用到旧文件
const ver = (f) => `/assets/${f}?v=${createHash('sha1').update(readFileSync(`public/assets/${f}`)).digest('hex').slice(0, 8)}`;
const file = { boot: ver('boot.js'), css: ver('style.css'), js: ver('site.js'), chat: ver('chat.js') };
const pages = [
  ['/', P.home(), `${co}｜日本代购集运与就医咨询`, 'colsum株式会社在日本经营，用中文服务中国客户：日本商品的销售、代购与集运（JapanHub），日本就医与医美咨询（MEDIJAPAN）。'],
  ['/about', P.about(), `关于我们｜${co}`, 'colsum株式会社的公司理念、代表的话和公司概要。', [[null, '关于我们']]],
  ['/business', P.business(), `公司业务｜${co}`, 'colsum 的两项业务：JapanHub 日本商店、代购与集运，MEDIJAPAN 日本就医与医美咨询。', [[null, '公司业务']]],
  ['/business/japanhub', P.japanhub(), `JapanHub 日本商店、代购与集运｜${co}`, '自营商店、委托代购与集运服务。了解办理步骤、主要收费和常见问题。', [['/business', '公司业务'], [null, 'JapanHub']]],
  ['/business/medijapan', P.medijapan(), `MEDIJAPAN 日本就医与医美咨询｜${co}`, '精密体检、癌症筛查、第二诊疗与医疗美容的咨询。了解就医步骤和各自负责的范围。', [['/business', '公司业务'], [null, 'MEDIJAPAN']]],
  ['/contact', P.contact(), `联系我们｜${co}`, '电话、邮箱和微信，中文、日文均可。', [[null, '联系我们']]],
  ['/privacy', P.privacy(), `隐私政策｜${co}`, 'colsum株式会社公司网站的隐私政策。', [[null, '隐私政策']]],
  ['/404', P.notFound(), `找不到页面｜${co}`, '找不到这个页面。', [[null, '找不到页面']]],
];
const total = Math.max(1, Math.ceil(news.length / PER));
for (let i = 1; i <= total; i++) pages.push([i === 1 ? '/news' : `/news/page-${i}`, P.newsList(i, total, news.slice((i - 1) * PER, i * PER)), `最新消息｜${co}`, 'colsum株式会社的公告、服务与运费消息。', i === 1 ? [[null, '最新消息']] : [['/news', '最新消息'], [null, `第 ${i} 页`]]]);
news.forEach((n, i) => pages.push([`/news/${n.slug}`, P.article(n, i), `${n.title}｜${co}`, n.body[0], [['/news', '最新消息'], [null, n.title]]]));

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
// 中文：每页开头居中的介绍，只在逗号、句号后换行，不从词中间断开
const clauses = (html) => html.replace(/<section class="(?:about|lead) wrap">.*?<\/section>/gs, (sec) => sec.replace(/<p>([^<]*[，。][^<]*(?:<br[^>]*>[^<]*)*)<\/p>/g, (_, t) => `<p>${t.replace(/[^，。<>]+[，。]/g, '<span class="nb">$&</span>')}</p>`));
// 去 JapanHub、MEDIJAPAN 的入口另开一页，公司网站留在原处
const outside = (html) => html.replace(/<a (?=[^>]*href="https:\/\/(?:jiyun|yiliao)\.colsum\.com)/g, '<a target="_blank" rel="noopener" ');
const jaUrl = (u) => (u === '/' ? '/ja' : `/ja${u}`);
const page = (lang, [url, body, title, desc, trail]) => {
  const ja = lang === 'ja', self = ja ? jaUrl(url) : url, only = url === '/404'; // 404 只有一页，中文日文写在一起
  const html = `<!doctype html>
<html lang="${ja ? 'ja' : 'zh-CN'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${preview || only ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${origin}${self}">
<link rel="alternate" hreflang="zh-CN" href="${origin}${url}">
<link rel="alternate" hreflang="ja" href="${origin}${jaUrl(url)}">
<link rel="alternate" hreflang="x-default" href="${origin}${url}">`}
<meta property="og:type" content="website">
<meta property="og:locale" content="${ja ? 'ja_JP' : 'zh_CN'}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:image" content="${origin}/assets/img/${ja ? 'og-ja' : 'og'}.jpg">
<meta name="theme-color" content="#f4f4f4">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
${url === '/' ? '<link rel="preload" as="image" href="/assets/img/sea-phone.webp" media="(max-width:760px)">\n<link rel="preload" as="image" href="/assets/img/sea.webp" media="(min-width:761px)">\n' : ''}<link rel="preload" href="/assets/fonts/lexend.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/${ja ? 'ja' : 'zh'}-700.woff2" as="font" type="font/woff2" crossorigin>
<script src="${file.boot}"></script>
<link rel="stylesheet" href="${file.css}">
<script src="${file.js}" defer></script>${only ? '' : `\n<script src="${file.chat}" defer></script>`}
</head>
<body>
${header(url, trail)}
<main id="main">
${body}
</main>
${footer()}
${only ? '' : chat()}
</body>
</html>
`;
  const out = `dist${self === '/' ? '/index' : self}.html`;
  mkdirSync(out.slice(0, out.lastIndexOf('/')), { recursive: true });
  writeFileSync(out, outside(ja ? toJa(html, self) : clauses(html)).replace('<!--lang-->', langSwitch(lang, only ? '/' : url, only ? '/ja' : jaUrl(url))));
};
for (const p of pages) { page('zh', p); if (p[0] !== '/404') page('ja', p); }
writeFileSync('dist/robots.txt', preview ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
if (!preview) writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(([u]) => u !== '/404').flatMap(([u]) => [u, jaUrl(u)]).map((u) => `<url><loc>${origin}${u}</loc></url>`).join('')}</urlset>\n`);
console.log(`built ${pages.length * 2 - 1} pages`);
