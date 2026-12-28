import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { origin, preview } from './src/config.mjs';
import { footer, header, helpers, homePage, privacyPage } from './src/page.mjs';

const ja = JSON.parse(readFileSync('src/ja.json', 'utf8'));
const missing = new Set();
const translate = {
  zh: (s) => s,
  ja: (s) => {
    if (s in ja) return ja[s];
    if (/[\u3400-\u9fff]/.test(s)) missing.add(s);
    return s;
  },
};
const htmlLang = { zh: 'zh-CN', ja: 'ja' };
const pages = [
  { path: '', body: homePage, title: 'colsum株式会社｜日本代买转运和就医咨询', desc: 'colsum株式会社在日本经营，用中文服务中国客户：日本商品代买和转运（JapanHub），日本就医咨询（MEDIJAPAN）。' },
  { path: 'privacy', body: privacyPage, title: '隐私政策｜colsum株式会社', desc: 'colsum株式会社公司主页的隐私政策。' },
];
const urlOf = (lang, p) => '/' + [lang === 'ja' ? 'ja' : '', p].filter(Boolean).join('/');

rmSync('dist', { recursive: true, force: true });
cpSync('public', 'dist', { recursive: true });
for (const p of pages) {
  for (const lang of ['zh', 'ja']) {
    const t = translate[lang];
    const h = { ...helpers(lang, t), other: urlOf(lang === 'ja' ? 'zh' : 'ja', p.path) };
    const url = urlOf(lang, p.path);
    const html = `<!doctype html>
<html lang="${htmlLang[lang]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t(p.title)}</title>
<meta name="description" content="${t(p.desc)}">
${preview ? '<meta name="robots" content="noindex, nofollow">' : `<link rel="canonical" href="${origin}${url}">`}
<link rel="alternate" hreflang="zh-CN" href="${origin}${urlOf('zh', p.path)}">
<link rel="alternate" hreflang="ja" href="${origin}${urlOf('ja', p.path)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${t(p.title)}">
<meta property="og:description" content="${t(p.desc)}">
<meta property="og:image" content="${origin}/assets/og.jpg">
<meta name="theme-color" content="#0f2a43">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/${lang}-serif-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/fonts-${lang}.css">
<link rel="stylesheet" href="/assets/style.css">
</head>
<body>
${header(lang, t, h)}
${p.body(lang, t)}
${footer(lang, t, h)}
<script src="/assets/site.js" defer></script>
</body>
</html>
`;
    const file = `dist${url === '/' ? '/index' : url}.html`;
    mkdirSync(file.slice(0, file.lastIndexOf('/')), { recursive: true });
    writeFileSync(file, html);
  }
}
writeFileSync('dist/robots.txt', preview ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\n');
if (missing.size) {
  console.error('缺少日文翻译：\n' + [...missing].join('\n'));
  process.exit(1);
}
console.log('built');
