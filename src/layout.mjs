import { company, contactForm, sites } from './config.mjs';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const J = sites.japanhub;
export const M = sites.medical;
export const img = (f, alt = '', cls = '') => `<img src="/assets/img/${f}" alt="${alt}"${cls ? ` class="${cls}"` : ''} loading="lazy">`;
export const value = (v) => (v ? esc(v) : '<em>待补</em>');

export const MARK = '<svg class="mark" viewBox="0 0 100 100" aria-hidden="true"><path d="M2 48a48 48 0 0 1 96 0H72a22 22 0 0 0-44 0z"/><path d="M2.3 54h26.4a22 22 0 0 0 1.5 5.5H3.5a48 48 0 0 1-1.2-5.5zM97.7 54H71.3a22 22 0 0 1-1.5 5.5h26.7a48 48 0 0 0 1.2-5.5zM5.4 66h28.2a22 22 0 0 0 6.4 6.5H8.7a48 48 0 0 1-3.3-6.5zM94.6 66H66.4a22 22 0 0 1-6.4 6.5h31.3a48 48 0 0 0 3.3-6.5zM13.6 80h72.8a48 48 0 0 1-8.4 7.5H22a48 48 0 0 1-8.4-7.5z"/></svg>';
const logo = `<a class="logo" href="/" aria-label="colsum株式会社 首页">${MARK}<b class="en">colsum</b><small>株式会社</small></a>`;

// 栏目大标题：英文大字，中文小字
export const head = (en, zh) => `<div class="tt"><h2 lang="en">${en}</h2><p>${zh}</p></div>`;

// 每个内页顶部的标题栏
export const titleBar = (en, zh, cls = '') => `<section class="tb ${cls}"><h1><span class="en" lang="en">${en}</span><small>${zh}</small></h1></section>`;

// 位置提示：除首页外每页都有，固定在导航下面。trail 例：[['/business', '公司业务'], [null, 'JapanHub']]
const crumb = (trail) => (trail ? `<nav class="crumb" aria-label="当前位置"><ol><li><a href="/">首页</a></li>${trail.map(([to, label]) => (to ? `<li><a href="${to}">${label}</a></li>` : `<li aria-current="page">${label}</li>`)).join('')}</ol></nav>` : '');

// 语言切换：指向同一页的另一种语言。生成网页时填进 <!--lang-->
export const langSwitch = (lang, zh, ja) => `<p class="lg" role="group" aria-label="中文 / 日本語">${lang === 'zh' ? '<span aria-current="true">中文</span>' : `<a href="${zh}" lang="zh-CN" hreflang="zh-CN">中文</a>`}${lang === 'ja' ? '<span aria-current="true">日本語</span>' : `<a href="${ja}" lang="ja" hreflang="ja">日本語</a>`}</p>`;

export function header(path, trail) {
  const at = (p) => (path === p || (p !== '/' && path.startsWith(p + '/')) ? ` aria-current="${path === p ? 'page' : 'true'}"` : '');
  return `<a class="skip" href="#main">跳到正文</a>
<header id="head">${logo}
<button id="menu" type="button" aria-expanded="false" aria-controls="nav" data-open="关闭" data-close="菜单">菜单</button>
<nav id="nav" aria-label="主导航">
<a href="/"${at('/')}>首页</a>
<a href="/about"${at('/about')}>关于我们</a>
<div class="sub"><a href="/business"${at('/business')}>公司业务</a><div class="dd"><a class="c-hub" href="/business/japanhub"${at('/business/japanhub')}><b>JapanHub</b><small>日本代购与转运</small></a><a class="c-med" href="/business/medijapan"${at('/business/medijapan')}><b>MEDIJAPAN</b><small>日本就医咨询</small></a></div></div>
<a href="/news"${at('/news')}>最新消息</a>
<a class="nc" href="/contact"${at('/contact')}>联系我们</a>
</nav><!--lang-->${crumb(trail)}</header>`;
}

// 每页最后统一的“联系我们”
export const contactBand = () => `<section class="contact">${img('port.webp')}<div class="panel">${head('CONTACT', '联系我们')}<p><span class="nb">中文、日文均可。</span><span class="nb">${company.hours}</span></p><div class="ways"><a href="tel:${company.phone.replaceAll('-', '')}">电话<b class="en">${company.phone}</b></a><a href="/contact">${contactForm ? '在线留言<b>填写留言表</b>' : '微信与邮箱<b>查看联系方式</b>'}</a></div></div></section>`;

export const footer = () => `<footer><div>${logo}<p class="adr">${company.address ? esc(company.address) + '<br>' : ''}电话 ${company.phone}<br>${company.email}</p><ul><li><a href="/about">关于我们</a></li><li><a href="/business">公司业务</a></li><li><a href="/business/japanhub">JapanHub</a></li><li><a href="/business/medijapan">MEDIJAPAN</a></li><li><a href="/news">最新消息</a></li><li><a href="/contact">联系我们</a></li></ul></div>
<div class="end"><p><a href="/privacy">隐私政策</a><span>网站图片为示意图，并非本公司实景。</span></p><p>© 2026 colsum株式会社</p></div></footer>`;
