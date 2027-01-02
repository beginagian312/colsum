import { company, contactForm, photos, sites } from './config.mjs';
import { hubFaq, medFaq } from './facts.mjs';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const J = sites.japanhub;
export const M = sites.medical;
export const img = (f, alt = '', cls = '') => `<img src="/assets/img/${f}" alt="${alt}"${cls ? ` class="${cls}"` : ''} loading="lazy">`;
export const value = (v) => (v ? esc(v) : '<em>待补</em>');

export const MARK = '<svg class="mark" viewBox="0 0 240 240" aria-hidden="true"><path d="M108.2 0.4C107.8 0.6 104.8 1.2 101.6 1.6C52.3 8.8 11.3 48.1 2.2 97C1.6 100.1 0.9 103.8 0.6 105.2C-0.2 108.8-0.2 131.7 0.6 134.4C0.9 135.4 1.3 137.7 1.6 139.4C7.2 177.3 37 216.2 67.4 225.4C86.3 231.1 106.6 227 121.8 214.5C125.8 211.2 125.7 211.1 116.2 210.6C38.4 206.2 1.2 117.1 52.7 58.7C61.1 49.2 62 49.3 62 60.2C62 88 73.4 104.4 110.6 130.4C129.3 143.4 135.4 148.7 141.4 156.6C161.8 183.6 148.1 221.2 112.6 235.6C104.9 238.8 107.2 240.1 120.2 239.9C208.8 238.3 266.1 146 227.2 67.4C202.6 17.6 157-1.8 121.7 22.4C113 28.3 113.2 29 124 29.4C202.8 32.6 239.6 129.7 182.9 184.9C177.7 190 177.8 190.2 177.6 179.4C176.8 151.6 165.6 134.6 132.9 112C111.9 97.6 104 91 98 83C77.1 55.2 92 17.6 129.5 3.1C131.2 2.4 131.7 1.5 130.7 0.5C130.2-0.1 109.5-0.2 108.2 0.4Z"/></svg>';
const logo = `<a class="logo" href="/" aria-label="colsum株式会社 首页">${MARK}<b class="en">COLSUM</b><small>株式会社</small></a>`;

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

// AI 咨询。平时藏着，Vercel 里填好 GROQ_API_KEY 才出现。现成的问题直接显示写好的答案，不用 AI。
const asks = (list, ul) => list.map(([q, a]) => `<li><button type="button" data-a="${a}" data-in="${ul}">${q}</button></li>`).join('');
export const chat = () => `<div id="ai" hidden data-ph="输入您的问题" data-wait="正在查阅公司资料" data-fail="现在无法回答，请稍后再试，或直接联系我们。" data-busy="提问太频繁了，请过几分钟再试，或直接联系我们。" data-open="打开 AI 咨询" data-close="关闭 AI 咨询" data-faq="公司解答" data-gen="AI 回答" data-page="相关页面" data-more="您可能还想了解">
<section id="aip" role="dialog" aria-label="AI 咨询" hidden>
<div class="ah">${img('sea.webp')}<div class="atop"><button type="button" id="abk" aria-label="返回问题列表" hidden></button>${MARK}<b><span class="en" lang="en">COLSUM</span><small>AI 咨询</small></b><button type="button" id="aix" aria-label="关闭 AI 咨询"></button></div><div class="hi"><p>您好，<span class="nb">想了解什么？</span></p></div></div>
<div class="al as" id="aho"><button type="button" id="art" hidden>继续刚才的对话</button>
<div class="tabs" role="tablist" aria-label="选择业务"><button type="button" role="tab" id="at1" class="c-hub" aria-controls="ap1" aria-selected="true"><b lang="en">JapanHub</b><span>购买与寄送</span></button><button type="button" role="tab" id="at2" class="c-med" aria-controls="ap2" aria-selected="false" tabindex="-1"><b lang="en">MEDIJAPAN</b><span>咨询与就诊</span></button></div>
<ul class="aq c-hub" role="tabpanel" id="ap1" aria-labelledby="at1">${asks(hubFaq, 'ap1')}</ul><ul class="aq c-med" role="tabpanel" id="ap2" aria-labelledby="at2" hidden>${asks(medFaq, 'ap2')}</ul></div>
<div class="al" id="ail" role="log" aria-live="polite" tabindex="0" hidden></div>
<form id="aif"><textarea id="ait" rows="1" maxlength="300" aria-label="输入您的问题"></textarea><button type="submit" aria-label="发送"></button></form>
<p class="an">AI 的回答仅供参考，请勿输入证件号码或病历。<a href="/privacy">隐私政策</a></p>
<div class="hu"><p><b>人工服务</b><span>${company.hours}</span></p><a href="/contact">微信咨询</a><a href="tel:${company.phone.replaceAll('-', '')}">电话咨询</a></div></section>
<template id="apr"><div class="ai-pr">${photos.wechat ? `<img src="/assets/img/${photos.wechat}" alt="微信二维码" width="96" height="96">` : ''}<div><b>由专人为您确认</b><p class="ai-pc">微信扫码咨询，或致电 <span class="nb">${company.phone}</span></p><p class="ai-ph">加微信咨询，或致电 <span class="nb">${company.phone}</span></p><a href="/contact">联系我们</a></div></div></template>
<template id="apg"><a class="c-hub" href="/business/japanhub">JapanHub 收费与流程</a><a class="c-med" href="/business/medijapan">MEDIJAPAN 项目与流程</a></template>
<button type="button" id="aib" aria-expanded="false" aria-controls="aip" aria-label="打开 AI 咨询">${MARK}<span><b>AI 咨询</b><small>中文、日文，随时可问</small></span></button></div>`;
