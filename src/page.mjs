import { company, photos, sites } from './config.mjs';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const icons = {
  shop: '<path d="M5 13v14h22V13M3 13l3-8h20l3 8a4 4 0 0 1-8.6 0 4.4 4.4 0 0 1-8.8 0A4 4 0 0 1 3 13zM13 27v-8h6v8"/>',
  link: '<path d="M6 4h14l6 6v18H6zM20 4v6h6M11 16h10M11 21h7"/>',
  box: '<path d="M16 3l12 6v14l-12 6-12-6V9zM4 9l12 6 12-6M16 15v14M10 6l12 6"/>',
  scan: '<path d="M4 10V4h6M22 4h6v6M28 22v6h-6M10 28H4v-6M4 16h24"/><circle cx="16" cy="16" r="6"/>',
  search: '<circle cx="14" cy="14" r="9"/><path d="M21 21l7 7M14 10v8M10 14h8"/>',
  talk: '<path d="M5 5h22v17H14l-6 6v-6H5zM10 11h12M10 16h8"/>',
};
const icon = (n) => `<svg class="icon" viewBox="0 0 32 32" aria-hidden="true">${icons[n]}</svg>`;

// t：把中文原文换成当前语言（日文在 ja.json 里，按中文原文查找）
export function helpers(lang, t) {
  const J = sites.japanhub;
  const M = sites.medical;
  const pick = (v) => (v && typeof v === 'object' ? v[lang] : v);
  const todo = (label) => `<span class="todo">${t('待补')}：${t(label)}</span>`;
  const value = (v, label) => (v ? esc(pick(v)) : todo(label));
  const slot = (file, label, cls) =>
    file
      ? `<img class="photo ${cls}" src="/assets/${file}" alt="${t(label)}" loading="lazy">`
      : `<div class="slot ${cls}">${t(label)}</div>`;
  const home = lang === 'ja' ? '/ja' : '/';
  const phrases = (...a) => a.map((x) => `<span class="phrase">${t(x)}</span>`).join('');
  return { J, M, pick, value, slot, home, phrases };
}

export function header(lang, t, { home, other }) {
  const links = [['japanhub', 'JapanHub'], ['medical', '日本就医'], ['about', '关于我们'], ['company', '公司概要'], ['faq', '常见问题']];
  const nav = links.map(([id, label]) => `<a href="${home}#${id}">${t(label)}</a>`).join('');
  const langLink = `<a class="lang" href="${other}" lang="${lang === 'ja' ? 'zh-CN' : 'ja'}" hreflang="${lang === 'ja' ? 'zh-CN' : 'ja'}">${lang === 'ja' ? '中文' : '日本語'}</a>`;
  return `<a class="skip" href="#main">${t('跳到正文')}</a>
<header class="head">
  <a class="logo" href="${home}"><b>colsum</b><span>株式会社</span></a>
  <button class="menu" type="button" aria-expanded="false" aria-controls="nav" data-open="${t('关闭')}" data-close="${t('菜单')}">${t('菜单')}</button>
  <nav id="nav" aria-label="${t('主导航')}">${nav}${langLink}</nav>
  <a class="head-contact" href="${home}#contact">${t('联系我们')}</a>
</header>`;
}

export function footer(lang, t, { home, J, M, value }) {
  const col = (title, items) => `<div class="foot-col"><strong>${title}</strong>${items.map(([h, x]) => `<a href="${h}">${t(x)}</a>`).join('')}</div>`;
  return `<footer class="foot wrap">
  <div class="foot-top">
    <div class="foot-co"><p class="foot-logo">colsum <span>株式会社</span></p><p>${value(company.address, '公司地址')}<br>${t('电话')} ${company.phone}<br>${company.email}</p></div>
    ${col('JapanHub', [[J, '进入网站'], [`${J}/zh-CN/fees`, '收费说明'], [`${J}/zh-CN/freight`, '运费试算']])}
    ${col('MEDIJAPAN', [[M, '进入网站'], [`${home}#medical`, '就医流程']])}
    ${col(t('公司'), [[`${home}#company`, '公司概要'], [`${home}#contact`, '联系我们'], [lang === 'ja' ? '/ja/privacy' : '/privacy', '隐私政策']])}
  </div>
  <p class="foot-note">${t('MEDIJAPAN 提供就医咨询和协调。本公司不是医疗机构，不做诊断和治疗。')}</p>
  <p>© 2026 colsum株式会社</p>
</footer>`;
}

export function homePage(lang, t) {
  const h = helpers(lang, t);
  const { J, M, value, slot, phrases } = h;
  const service = (i, title, text) => `<li>${icon(i)}<div><h3>${t(title)}</h3><p>${t(text)}</p></div></li>`;
  const step = (n, title, text) => `<li><span class="num">${n}</span><h4>${t(title)}</h4><p>${t(text)}</p></li>`;
  const fact = (k, v, s) => `<div><dt>${t(k)}</dt><dd><strong>${t(v)}</strong>${t(s)}</dd></div>`;
  const qa = (q, a, open) => `<details${open ? ' open' : ''}><summary>${t(q)}</summary><p>${t(a)}</p></details>`;
  const row = (k, v) => `<div><dt>${t(k)}</dt><dd>${v}</dd></div>`;
  const news = (d, tag, text) => `<li><time datetime="${d.replaceAll('.', '-')}">${d}</time><span class="tag">${t(tag)}</span><span class="news-text">${t(text)}</span></li>`;
  const entry = (cls, name, sub, text, href, button, links) => `<div class="entry ${cls}">
      <h2>${name} <small>${t(sub)}</small></h2>
      <p>${t(text)}</p>
      <a class="btn btn-light" href="${href}">${t(button)}</a>
      <div class="quick">${links.map(([u, x]) => `<a href="${u}">${t(x)}</a>`).join('')}</div>
    </div>`;

  return `<main id="main">
<section class="hero">
  <picture>
    <source media="(max-width: 700px)" srcset="/assets/harbor-phone.webp">
    <img src="/assets/harbor-1500.webp" srcset="/assets/harbor-1500.webp 1500w, /assets/harbor-2400.webp 2400w" sizes="100vw" alt="${t('清晨的日本港口，富士山前一艘货船正在出港')}" fetchpriority="high">
  </picture>
  <div class="hero-text wrap">
    <h1>${phrases('连接日本与中国的')}<br>${phrases('商品和医疗')}</h1>
    <p>${t('colsum株式会社在日本经营，用中文服务中国客户。买日本的商品、来日本看病，都可以找我们。')}</p>
  </div>
</section>

<section class="entries wrap" aria-label="${t('业务入口')}">
  <div class="entry-row">
    ${entry('red', 'JapanHub', '日本代买和转运', '发来商品链接，我们报价、购买、入库，再合并打包寄到中国。', J, '进入 JapanHub', [[`${J}/zh-CN/buy`, '发链接询价'], [`${J}/zh-CN/freight`, '试算运费'], [`${J}/zh-CN/my-warehouse`, '查我的包裹']])}
    ${entry('blue', 'MEDIJAPAN', '日本就医咨询', '体检、癌症筛查、第二诊疗。先用中文说明情况，再选医院、定日程。', M, '进入医疗网站', [[`${M}/contact`, '提交咨询'], [`${M}/apply`, '看就医流程'], [`${M}/faq`, '常见问题']])}
  </div>
  <div class="news">
    <h2>${t('最新消息')}</h2>
    <ul>${news('2026.12.28', '服务', 'JapanHub 新版上线，商店、代买和包裹转运可以在一个网站里办')}${news('2026.12.28', '运费', '2027年2月1日起，EMS 运费按日本邮局的新价格计算')}</ul>
  </div>
</section>

<section id="about" class="about wrap">
  <h2 class="title">${phrases('在日本经营，', '用中文服务')}</h2>
  <div>
    <p>${t('从中国买日本的东西、来日本的医院看病，难的往往是语言、规则和距离。看不懂页面，不知道该问谁，出了问题找不到人。')}</p>
    <p>${t('我们在日本，把这些事接过来：商品由我们下单、收货和打包；就医由我们整理资料、确认医院、协调日程。每一步先说清楚价钱和做法，您同意了再往下办。')}</p>
  </div>
</section>

<section id="japanhub" class="hub">
  <div class="split">
    <div class="phones"><img src="/assets/app-home.webp" width="479" height="992" alt="${t('JapanHub 首页画面')}" loading="lazy"><img src="/assets/app-freight.webp" width="479" height="992" alt="${t('JapanHub 运费试算画面')}" loading="lazy"></div>
    <div class="split-text">
      <h2 class="title">${phrases('日本的商品，', '买得到，', '寄得回')}</h2>
      <p class="lead">${t('在 JapanHub，报价、付款、入库照片和物流单号都看得到，手机上就能办完。')}</p>
      <ul class="services">
        ${service('shop', '自营商店', '我们挑好的日本商品，直接下单，不收手续费。')}
        ${service('link', '帮我代买', '日本网站上看中的商品，发链接、图片或型号，我们报价后代您购买。')}
        ${service('box', '包裹转运', '自己买的寄到我们的日本仓库，攒齐后合成一箱，寄到中国。')}
      </ul>
      <a class="btn btn-red" href="${J}">${t('进入 JapanHub')}</a>
    </div>
  </div>
  <div class="wrap block">
    <h3 class="subtitle">${t('从看中到收货')}</h3>
    <ol class="steps">
      ${step(1, '告诉我们买什么', '发链接、图片或型号，询价免费。')}
      ${step(2, '看报价，付商品款', '商品价、手续费和日本国内运费。')}
      ${step(3, '到日本仓库', '可以拍照给您看，也可以等几件凑齐。')}
      ${step(4, '付运费，寄到中国', '国际运费按打包后的重量算。')}
    </ol>
    <dl class="facts">
      ${fact('代买手续费', '商品价的 5%', '每件最低 500、最高 1,000 日元')}
      ${fact('日本仓库存放', '免费 30 天起', '会员等级越高，免费越久')}
      ${fact('付款后想取消', '15 分钟内', '自己在订单里取消，全额退款')}
      ${fact('商品没买到', '全额退回', '商品价、手续费、国内运费都退')}
    </dl>
    <a class="more" href="${J}/zh-CN/fees">${t('查看全部收费')}</a>
  </div>
</section>

<section id="medical" class="med">
  <div class="split">
    <div class="split-text">
      <h2 class="title">${phrases('来日本看病，', '先弄清楚再出发')}</h2>
      <p class="lead">${t('去哪家医院、准备什么资料、大概多少费用，出发之前先弄明白。')}</p>
      <ul class="services">
        ${service('scan', '精密体检', '按年龄和关心的部位，选择合适的体检项目。')}
        ${service('search', '癌症筛查', '根据家族史和身体情况，了解可以做哪些检查。')}
        ${service('talk', '第二诊疗', '已经有诊断时，请日本的专科医生看资料，听听另一种意见。')}
      </ul>
      <a class="btn btn-blue" href="${M}">${t('进入医疗网站')}</a>
    </div>
    <div class="clinic"><img src="/assets/clinic.webp" alt="${t('明亮的医院走廊')}" loading="lazy"></div>
  </div>
  <div class="wrap block med-steps">
    <h3 class="subtitle">${t('从咨询到就诊')}</h3>
    <ol class="steps">
      ${step(1, '说明情况', '想做的检查、现在的病情，有报告就一起发来。')}
      ${step(2, '看方案和费用', '整理可选的医院、流程和预计费用。')}
      ${step(3, '定医院和日程', '医院确认可以接待后，再安排来日本。')}
      ${step(4, '来日就诊', '可以安排中文陪同，之后协助您看懂报告。')}
    </ol>
    <p class="med-note">${t('能不能接待、做什么检查和治疗、诊断结果和费用，都由医院决定。我们负责资料、沟通和日程，不做诊断和治疗。')}</p>
  </div>
</section>

<section class="rep wrap">
  ${slot(photos.representative, '代表人照片', 'square')}
  <div>
    <h2 class="title">${t('代表的话')}</h2>
    <p class="quote">${t('我在日本生活和工作，常有国内的朋友托我买东西、问医院。大家怕的不是麻烦，是不清楚。所以我们做事只有一个要求：价钱先说明白，能不能办先说明白，您点头了，我们再动手。')}</p>
    <p class="sign">${t('colsum株式会社 代表')}<br><strong>${value(company.representative, '代表人姓名')}</strong></p>
  </div>
</section>

<section id="company" class="tint">
  <div class="wrap block company">
    <div><h2 class="title">${t('公司概要')}</h2>${slot(photos.office, '办公室或仓库照片', 'wide')}</div>
    <dl class="table">
      ${row('公司名', company.name)}
      ${row('代表人', value(company.representative, '代表人姓名'))}
      ${row('成立时间', value(company.founded, '成立年月'))}
      ${row('地址', value(company.address, '公司地址'))}
      ${row('资本金', value(company.capital, '资本金'))}
      ${company.licence === false ? '' : row('许可登记', value(company.licence, '许可名称和编号'))}
      ${row('营业时间', t('平日 10:00–18:00（日本时间）'))}
      ${row('业务内容', t('日本商品的销售、代买和转运；日本就医的咨询和协调'))}
    </dl>
  </div>
</section>

<section id="faq" class="wrap block faq">
  <h2 class="title">${t('常见问题')}</h2>
  <div class="faq-cols">
    <div><h3 class="red-text">JapanHub</h3>
      ${qa('商品没买到，钱怎么办？', '商品价、手续费和日本国内运费全部退回您的 JapanHub 钱包。', true)}
      ${qa('付款后还能取消吗？', '付款后 15 分钟内，可以自己在订单里取消，全额退款。超过 15 分钟请联系客服。')}
      ${qa('付款后商家涨价了怎么办？', '我们先不买，问您要补差价还是全额退款，您决定了再办。')}
      ${qa('自己在日本网站买的，能帮我寄吗？', '可以。寄到我们的日本仓库，收件人写上您的会员编号，入库后在网站上选择要寄哪些。')}
    </div>
    <div><h3 class="blue-text">${t('日本就医')}</h3>
      ${qa('你们是医院吗？', '不是。我们负责整理资料、和医院沟通、协调日程。诊断和治疗都由医院的医生来做。', true)}
      ${qa('日本的医院都能帮我约吗？', '不是。有些医院不接待海外患者，有些只接受登记机构的申请。我们会先确认，再告诉您能不能办。')}
      ${qa('第一次咨询要准备什么？', '说清楚想做什么检查，或者现在的病情。有病历、检查报告和用药清单，就一起发来。')}
      ${qa('不会日语，可以吗？', '可以。咨询用中文，就诊时可以安排中文陪同。')}
    </div>
  </div>
</section>

<section id="contact" class="tint">
  <div class="wrap block contact">
    <div>
      <h2 class="title">${t('联系我们')}</h2>
      <p>${t('中文、日文都可以。')}<br>${t('平日 10:00–18:00（日本时间）')}</p>
      <p class="label">${t('电话')}</p><a class="tel" href="tel:${company.phone.replaceAll('-', '')}">${company.phone}</a>
      <p class="label">${t('邮箱')}</p><a class="mail" href="mailto:${company.email}">${company.email}</a>
      <p class="label">${t('微信')}</p>${slot(photos.wechat, '微信二维码', 'qr')}
    </div>
    <form id="form" novalidate data-need-reach="${t('请填写微信、手机或邮箱，我们才能回复您。')}" data-need-msg="${t('请写下您想咨询的内容。')}" data-demo="${t('这是测试网站，留言还没有发送。请先发邮件到 info@colsum.com。')}">
      <fieldset><legend>${t('想咨询什么')}</legend>
        <label><input type="radio" name="topic" value="japanhub" checked>${t('商品和包裹')}</label>
        <label><input type="radio" name="topic" value="medical">${t('日本就医')}</label>
        <label><input type="radio" name="topic" value="other">${t('其他')}</label>
      </fieldset>
      <div class="two">
        <label class="field">${t('称呼')}<input type="text" name="name" autocomplete="name" maxlength="80"></label>
        <label class="field">${t('微信、手机或邮箱（必填）')}<input type="text" name="reach" required maxlength="120" aria-describedby="note"></label>
      </div>
      <label class="field">${t('留言（必填）')}<textarea name="message" rows="5" required maxlength="2000" aria-describedby="note"></textarea></label>
      <div class="send"><button class="btn btn-navy" type="submit">${t('发送留言')}</button><span>${t('您填写的内容只用来回复您。')}</span></div>
      <p id="note" role="status"></p>
    </form>
  </div>
</section>
</main>`;
}

export function privacyPage(lang, t) {
  const { value } = helpers(lang, t);
  const s = (h, p) => `<h2>${t(h)}</h2><p>${t(p)}</p>`;
  return `<main id="main" class="wrap block prose">
<h1 class="title">${t('隐私政策')}</h1>
<p>${t('colsum株式会社重视您的个人信息。本页说明在本网站（公司主页）留下的信息会怎么使用。JapanHub 和 MEDIJAPAN 的隐私政策，请看各自的网站。')}</p>
${s('收集什么', '您在留言表里填写的称呼、联系方式和咨询内容。')}
${s('用来做什么', '只用来回复您的咨询，以及办理您委托的事。')}
${s('会不会给别人', '没有您的同意，不会提供给第三方，法律要求的情况除外。涉及就医时，需要把资料交给医院之前，会先征得您的同意。')}
${s('请不要写的内容', '第一次留言时，请不要填写身份证号、银行卡号和密码。病历等详细资料，等我们回复后再按说明提供。')}
${s('查看、更正和删除', '想查看、更正或删除您的信息，请发邮件或打电话联系我们，确认是本人后办理。')}
<h2>${t('联系窗口')}</h2><p>${company.name}<br>${t('代表人')} ${value(company.representative, '代表人姓名')}<br>${value(company.address, '公司地址')}<br>${company.phone}<br>${company.email}</p>
</main>`;
}
