import { company, contactForm, sites } from './config.mjs';
import { hubFaq, medFaq } from './facts.mjs';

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
<div class="sub"><a href="/business"${at('/business')}>公司业务</a><div class="dd"><a class="c-hub" href="/business/japanhub"${at('/business/japanhub')}><b>JapanHub</b><small>日本商店、代购与集运</small></a><a class="c-med" href="/business/medijapan"${at('/business/medijapan')}><b>MEDIJAPAN</b><small>日本就医与医美咨询</small></a></div></div>
<a href="/news"${at('/news')}>最新消息</a>
<a class="nc" href="/contact"${at('/contact')}>联系我们</a>
</nav><!--lang-->${crumb(trail)}</header>`;
}

// 每页最后统一的“联系我们”
export const contactBand = () => `<section class="contact">${img('port.webp')}<div class="panel">${head('CONTACT', '联系我们')}<p><span class="nb">中文、日文均可。</span><span class="nb">${company.hours}</span></p><div class="ways"><a href="tel:${company.phone.replaceAll('-', '')}">电话<b class="en">${company.phone}</b></a><a href="/contact">${contactForm ? '在线留言<b>填写留言表</b>' : '微信与邮箱<b>查看联系方式</b>'}</a></div></div></section>`;

const col = (h, list) => `<div class="fc"><b>${h}</b>${list.map(([t, to]) => `<a href="${to}">${t}</a>`).join('')}</div>`;
export const footer = () => `<footer><div class="ft"><div class="fi">${logo}<dl>${company.address ? `<div><dt>地址</dt><dd>${esc(company.address)}</dd></div>` : ''}<div><dt>电话</dt><dd>${company.phone}</dd></div><div><dt>邮箱</dt><dd>${company.email}</dd></div></dl></div>${col('JapanHub', ['自营商店', '委托代购', '集运服务'].map((t) => [t, '/business/japanhub']))}${col('MEDIJAPAN', ['精密体检', '癌症筛查', '第二诊疗', '医疗美容'].map((t) => [t, '/business/medijapan']))}${col('公司信息', [['关于我们', '/about'], ['公司业务', '/business'], ['最新消息', '/news'], ['联系我们', '/contact']])}</div>
<div class="end"><p><a href="/privacy">隐私政策</a><span>网站图片为示意图，并非本公司实景。</span></p><p>© 2026 colsum株式会社</p></div></footer>`;

// AI 问答。平时藏着，Vercel 里填好 GROQ_API_KEY 才出现。现成的问题直接显示写好的答案，不用 AI。
export const chat = () => `<div id="ai" hidden data-ph="输入您的问题" data-wait="正在回答" data-fail="现在无法回答，请稍后再试，或直接联系我们。" data-busy="提问太频繁了，请过几分钟再试，或直接联系我们。" data-open="打开 AI 问答" data-close="关闭 AI 问答">
<section id="aip" role="dialog" aria-label="AI 问答" hidden><div class="ah"><b>AI 问答</b><button type="button" id="aix" aria-label="关闭 AI 问答"></button></div>
<div class="al" id="ail" role="log" aria-live="polite" tabindex="0"><p class="am">您好，我是 AI 助手，可以回答 JapanHub 和 MEDIJAPAN 的常见问题。请不要输入姓名、证件号码或病历。</p><div class="aq">${[[hubFaq[0], 'c-hub'], [hubFaq[1], 'c-hub'], [medFaq[0], 'c-med'], [medFaq[3], 'c-med']].map(([[q, a], c]) => `<button type="button" class="${c}" data-a="${a}">${q}</button>`).join('')}</div></div>
<form id="aif"><textarea id="ait" rows="1" maxlength="300" aria-label="输入您的问题"></textarea><button type="submit">发送</button></form>
<p class="an"><span>AI 可能答错，请以我们的回复为准。</span><a href="/contact">联系我们</a></p></section>
<button type="button" id="aib" aria-expanded="false" aria-controls="aip" aria-label="打开 AI 问答"><span>AI 问答</span></button></div>`;
