import { company, contactForm, photos } from './config.mjs';
import { news } from './news.mjs';
import { J, M, MARK, contactBand, esc, head, img, titleBar } from './layout.mjs';

const cur = (f, alt) => `<div class="cur">${img(f, alt)}</div>`;
const nb = (...a) => a.map((x) => `<span class="nb">${x}</span>`).join('');
const quick = (list) => `<div class="quick">${list.map(([u, t, d]) => `<a href="${u}"><b>${t}</b><small>${d}</small></a>`).join('')}</div>`;
const quickHub = quick([[`${J}/zh-CN/shop`, '自营商店', '精选日本商品，直接下单'], [`${J}/zh-CN/buy`, '委托代购', '发来链接图片，我们代买'], [`${J}/zh-CN/guide`, '集运服务', '寄到日本仓库，合箱寄回']]);
const quickMed = quick([[`${M}/services#checkup`, '精密体检', '按照年龄需求，选择项目'], [`${M}/services#cancer`, '癌症筛查', '结合家族病史，了解检查'], [`${M}/services#other`, '第二诊疗', '已有诊断结果，再听意见'], [`${M}/services#beauty`, '医疗美容', '了解项目风险，再去面诊']]);
const toolsHub = quick([[`${J}/zh-CN/buy`, '免费询价', '一个链接，或一张图片就够了'], [`${J}/zh-CN/freight`, '运费试算', '寄回家要多少钱，马上算出来'], [`${J}/zh-CN/fees`, '费用说明', '手续费 5%，每件 500–1,000 日元']]);
const toolsMed = quick([[`${M}/services`, '服务项目', '每一项查什么、适合谁'], [`${M}/apply`, '申请方法', '从咨询到就诊，一共六步'], [`${M}/contact`, '中文咨询', '无需完整病历，说个大概即可']]);
const when = (n) => `<time datetime="${n.date.replaceAll('.', '-')}">${n.date}</time>`;
// 首页：只列日期、分类、标题
const newsLines = (list) => `<ul class="nl">${list.map((n) => `<li><a href="/news/${n.slug}">${when(n)}<span>${n.tag}</span><h3>${n.title}</h3></a></li>`).join('')}</ul>`;
// “最新消息”页：大图，最新一条占整行
const newsBig = (list) => `<ul class="nb2">${list.map((n, i) => `<li${i ? '' : ' class="top"'}><a href="/news/${n.slug}">${img(n.image)}<div><span>${n.tag}</span><h3>${n.title}</h3>${when(n)}<p>${n.body[0]}</p></div></a></li>`).join('')}</ul>`;
const tags = [...new Set(news.map((n) => n.tag))];
const faq = (cls, list) => `<section class="faq ${cls}">${head('FAQ', '常见问题')}<div class="one wrap">${list.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>`;
const steps = (list) => `<ol class="steps">${list.map(([h, p], i) => `<li${i ? '' : ' class="on"'}><span class="en">STEP 0${i + 1}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol><div class="bar"><i></i></div>`;

/* ---------- 首页 ---------- */
const show = (id, cls, name, zh, items) => `<div class="show ${cls}" id="${id}" role="group" aria-label="${name} 业务场景"><h3 lang="en">${name}</h3><p>${zh}</p><div class="big5">${items.map(([f, t, d], i) => `<figure${i ? '' : ' class="on"'}>${img(f, t + '示意图')}<figcaption><b>${t}</b><span>${d}</span></figcaption></figure>`).join('')}<button class="pp" type="button" aria-label="暂停播放" data-pause="暂停播放" data-play="继续播放"></button></div><div class="ln"></div><div class="nx"></div></div>`;

export const home = () => `<section class="hero"><div class="blk"></div><div class="ph"><div class="cur"><picture><source media="(max-width:760px)" srcset="/assets/img/sea-phone.webp"><img src="/assets/img/sea.webp" alt="富士山前的海面，一艘货船驶过" fetchpriority="high"></picture></div></div><div class="big" aria-hidden="true">${MARK}<b class="en">colsum</b><small>株式会社</small></div><h1>以信为桥，连接日本与中国</h1></section>
<section class="about wrap"><h2 class="zh">扎根日本，懂得中国</h2><p>colsum株式会社在日本经营，用中文服务中国客户。</p><p>无论选购日本商品，还是赴日就医，<br>语言、规则与沟通，都由我们承接。</p><p>价格与做法先行说明，您确认之后，我们再着手办理。</p><a class="btn" href="/about">关于我们</a></section>
<section class="doors">${head('BUSINESS', '公司业务')}
<article class="door c-hub"><div class="pic" data-in>${cur('parcel.webp', '窗边木桌上待寄出的包裹示意图')}</div><div class="card"><h3>JapanHub</h3><strong>日本商店、代购与集运</strong><p class="hook">看中了日本的哪一件？</p><p><span class="ln">发来链接或图片，我们买好，寄到中国。</span><span class="ln">满意报价再付款，没买到全额退回。</span></p><div class="bt2"><a class="btn go" href="${J}">进入 JapanHub</a><a class="btn" href="/business/japanhub">了解 JapanHub</a></div></div>${quickHub}</article>
<article class="door rv c-med"><div class="pic" data-in>${cur('room.webp', '白色纱帘前的木长椅示意图')}</div><div class="card"><h3>MEDIJAPAN</h3><strong>日本就医与医美咨询</strong><p class="hook">去日本体检，从哪里开始？</p><p><span class="ln">查什么、去哪家医院、准备哪些资料，</span><span class="ln">用中文为您逐项说明。</span></p><div class="bt2"><a class="btn go" href="${M}">进入 MEDIJAPAN</a><a class="btn" href="/business/medijapan">了解 MEDIJAPAN</a></div></div>${quickMed}</article></section>
<section class="wall dark">${head('SCENES', '业务场景')}<div class="duo wrap">${show('s1', 'c-hub', 'JapanHub', '日本商店、代购与集运', [
  ['ware.webp', '仓储保管', '商品抵达日本仓库，免费存放 30 天起。'],
  ['port.webp', '国际运输', '按打包后的重量计算运费，寄往中国。'],
  ['skin.webp', '自营商店', '精选日本商品，直接下单。'],
  ['pot.webp', '委托代购', '一个链接、一张图片，由我们报价并购买。'],
  ['parcel2.webp', '合箱打包', '多件商品，合为一箱。'],
])}${show('s2', 'c-med', 'MEDIJAPAN', '日本就医与医美咨询', [
  ['desk2.webp', '资料整理', '病历、检查报告与用药清单，逐一理清。'],
  ['hall.webp', '医院条件', '各医院接待海外患者的条件，逐一说明。'],
  ['room2.webp', '精密体检', '依年龄与关注部位，选择合适的项目。'],
  ['desk.webp', '就医咨询', '先以中文说明情况，再选择医院。'],
  ['room.webp', '第二诊疗', '请日本专科医生审阅资料，多一种意见。'],
])}</div></section>
<section class="hub nws">${head('NEWS', '最新消息')}${newsLines(news.slice(0, 3))}<p class="mid"><a class="btn" href="/news">查看全部消息</a></p></section>
${contactBand()}`;

/* ---------- 关于我们 ---------- */
const concept = [
  ['desk2.webp', '事先说明', ['价格、流程，以及能否办理，', '都在开始之前向您说明。', '您确认之后，我们才着手。']],
  ['room.webp', '中文沟通', ['从第一次咨询到办理完成，', '都可以用中文联系，', '不必为日语和当地规则费心。']],
  ['parcel2.webp', '当地办理', ['下单、收货与打包，', '整理医院公布的就诊条件，', '都由我们在日本当地处理。']],
];
const row = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
const opt = (k, v) => (v ? row(k, esc(v)) : '');

export const about = () => `${titleBar('ABOUT', '关于我们')}
<section class="lead wrap"><h2 class="zh">扎根日本，懂得中国</h2><p>从中国购买日本的商品，或来日本的医院就诊，难的往往不是事情本身，<br class="pc">而是语言、规则与距离。</p><p>colsum株式会社在日本经营，用中文服务中国客户，把这些环节承接过来。</p></section>
<section class="cpt">${head('CONCEPT', '公司理念')}<ol>${concept.map(([f, h, p], i) => `<li${i % 2 ? ' class="rv"' : ''}><div class="cp" data-in>${cur(f, '')}</div><div class="cx"><span class="en">0${i + 1}</span><h3>${h}</h3><p>${p.map((x) => `<span class="ln">${x}</span>`).join('')}</p></div></li>`).join('')}</ol></section>
<div class="wide" data-in>${cur('sea.webp', '')}</div>
<section class="co" id="company">${head('COMPANY', '公司概要')}<dl>${row('公司名称', company.name)}${opt('代表姓名', company.representative)}${opt('成立时间', company.founded)}${opt('公司资本', company.capital)}${opt('许可登记', company.licence)}${opt('公司地址', company.address)}${row('业务内容', '日本商品的销售、代购与集运<br>日本就医与医美咨询')}${row('营业时间', company.hours)}${row('联系电话', company.phone)}</dl>${photos.map ? `<div class="map">${img(photos.map, '公司地图')}</div>` : ''}</section>
<section class="msg">${head('MESSAGE', '代表的话')}<div class="say ph1"><div class="face">${photos.representative ? img(photos.representative, '代表人照片') : img('room2.webp')}</div><h3>${nb('先说明白，', '再着手办理')}</h3><div class="txt"><p>我在日本生活、工作，常有国内的朋友托我购买商品、打听医院。大家担心的，往往不是麻烦，而是不清楚。</p><p>所以我们始终坚持一件事：价格先说明白，能否办理先说明白。您点头之后，我们才动手。</p><p class="sg">colsum株式会社 代表${company.representative ? `<b>${esc(company.representative)}</b>` : ''}</p></div></div></section>
${contactBand()}`;

/* ---------- 公司业务 ---------- */
const ico = {
  car: '<path d="M5 16h34v28H5zM39 25h11l9 10v9H39z"/><circle cx="17" cy="47" r="5"/><circle cx="48" cy="47" r="5"/>',
  med: '<path d="M10 57V16h44v41zM4 57h56M32 23v16M24 31h16M26 57V47h12v10M22 16V8h20v8"/>',
  talk: '<path d="M8 10h30v22H22l-9 8v-8H8z"/><path d="M44 20h12v22h-5v7l-8-7H28v-4M15 18h16M15 24h10"/>',
  doc: '<path d="M16 6h24l10 10v42H16zM40 6v10h10M23 26h20M23 34h20M23 42h12"/>',
  ok: '<circle cx="32" cy="32" r="24"/><path d="M21 33l8 8 15-17"/>',
  go: '<path d="M32 7l23 12v26L32 57 9 45V19zM9 19l23 12 23-12M32 31v26M20 13l23 12"/>',
};
// 常见问题：详情页用全部，公司业务页各挑三条
const hubFaq = [
  ['商品没有买到，费用怎么处理？', '商品价、手续费和日本国内运费，全部退回您的 JapanHub 钱包。'],
  ['付款之后还能取消吗？', '付款后 15 分钟内，可以在订单中自行取消，全额退款。超过 15 分钟，请联系客服。'],
  ['付款后商家涨价怎么办？', '我们先不购买，会询问您补差价还是全额退款，由您决定后再办理。'],
  ['自己在日本网站买的商品，能代为寄送吗？', '可以。寄到我们的日本仓库，收件人写上您的会员编号；入库后，在网站上选择要寄出的商品。'],
];
const medFaq = [
  ['你们是医院吗？', '不是。我们负责说明项目、整理资料和各医院的条件，诊断和治疗都由医院的医生进行。'],
  ['日本的医院都可以预约吗？', '不是。有些医院不接待海外患者，有些只接受日本政府登记机构的申请。我们会说明各医院公布的条件和申请渠道。'],
  ['首次咨询需要准备什么？', '请说明想做的检查，或目前的病情。如有病历、检查报告和用药清单，请一并提供。'],
  ['不会日语可以吗？', '可以。咨询使用中文。医院内的翻译安排因医院而异，请在申请时确认。'],
];
const ask = (cls, en, zh, to, list) => `<div class="${cls}"><h3><span lang="en">${en}</span><small>${zh}</small></h3>${list.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q}</summary><p>${a}</p></details>`).join('')}<a class="mo" href="${to}">查看更多问题</a></div>`;
// 办理流程：两项业务各一条
const line = (cls, en, zh, to, list) => `<div class="fr ${cls}"><div class="fh"><h3 lang="en">${en}</h3><p>${zh}</p><a class="btn" href="${to}">查看详情</a></div><ol>${list.map(([i, h, p], n) => `<li><span class="ic"><svg viewBox="0 0 64 64" aria-hidden="true">${ico[i]}</svg></span><span class="en">STEP 0${n + 1}</span><h4>${h}</h4><p>${p}</p></li>`).join('')}</ol></div>`;
// 两项业务各做什么，公司业务页和详情页共用
const hubList = [['自营商店', '精选日本商品，直接下单，免收手续费。'], ['委托代购', '发来链接、图片或型号，由我们报价并购买。'], ['集运服务', '自己买的商品寄到日本仓库，合为一箱，寄回中国。']];
const medList = [['精密体检', '按照年龄与关注部位，选择合适的检查项目。'], ['癌症筛查', '结合家族病史与身体状况，了解可行的检查。'], ['第二诊疗', '已有诊断结果，请日本专科医生审阅资料，再听一份意见。'], ['医疗美容', '先了解项目、风险与费用，再去面诊，由医生判断是否适合。']];
const svc = (n, cls, en, zh, f, list, to, out, label) => `<article class="svc ${cls}"><div class="sp" data-in>${cur(f, '')}<b class="en" aria-hidden="true">${en}</b></div><div class="sc"><h3><span class="en">0${n}</span><span><span lang="en">${en}</span><small>${zh}</small></span></h3><ul class="kv">${list.map(([k, v]) => `<li><b>${k}</b><span>${v}</span></li>`).join('')}</ul><p class="bts"><a class="btn" href="${to}">查看详情</a><a class="btn fill" href="${out}">${label}</a></p></div></article>`;

export const business = () => `${titleBar('BUSINESS', '公司业务')}
<section class="lead wrap"><h2 class="zh">两项业务，同一种做法</h2><p>JapanHub 让日本的商品安心抵达中国，<br class="pc">MEDIJAPAN 协助您了解日本就医。</p><p>先说明，再确认，然后办理。两项业务都是同样的原则。</p></section>
${svc(1, 'c-hub', 'JapanHub', '日本商店、代购与集运', 'parcel2.webp', hubList, '/business/japanhub', J, '进入 JapanHub')}
${svc(2, 'c-med', 'MEDIJAPAN', '日本就医与医美咨询', 'desk.webp', medList, '/business/medijapan', M, '进入 MEDIJAPAN')}
<section class="fl">${head('FLOW', '办理流程')}${line('c-hub', 'JapanHub', '购买与寄送', '/business/japanhub', [['talk', '提出需求', '发来链接、图片或型号，询价免费。'], ['doc', '确认报价', '商品价、手续费与日本国内运费一并列明，确认后付款。'], ['go', '入库保管', '商品抵达日本仓库，可拍照查看，也可等候凑齐合箱。'], ['car', '寄往中国', '国际运费按打包后的重量计算，付清后寄出。']])}${line('c-med', 'MEDIJAPAN', '咨询与就诊', '/business/medijapan', [['talk', '说明情况', '想做的检查，或目前的病情；已有报告，一并发来。'], ['doc', '方案费用', '整理可选的医院、流程与预计费用，供您比较。'], ['ok', '正式申请', '向医院或日本政府登记的机构提出申请，由他们答复能否接待。'], ['med', '来日就诊', '带上整理好的资料与问题清单，由医院的医生诊察。']])}</section>
<section class="qa">${head('FAQ', '常见问题')}<div class="qc">${ask('c-hub', 'JapanHub', '购买与寄送', '/business/japanhub', [0, 2, 3].map((i) => hubFaq[i]))}${ask('c-med', 'MEDIJAPAN', '咨询与就诊', '/business/medijapan', [0, 1, 3].map((i) => medFaq[i]))}</div></section>
${contactBand()}`;

/* ---------- JapanHub ---------- */
export const japanhub = () => `${titleBar('JapanHub', '日本商店、代购与集运', 'c-hub')}
<section class="lead wrap"><h2 class="zh">日本好物，安心抵达</h2><p>报价、付款、入库照片与物流单号，每一步都清楚可见，用手机就能办理。</p></section>
<section class="hub in">${head('SERVICE', '三项服务')}<ul class="cards wrap">${['skin2.webp', 'pot2.webp', 'ware2.webp'].map((f, i) => [f, ...hubList[i]]).map(([f, h, p]) => `<li><figure>${img(f)}</figure><div class="x"><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ul>
<div class="calc wrap"><p><b>运费试算</b><span>寄回中国要多少钱，填上重量就能算出来。</span></p><a class="btn" href="${J}/zh-CN/freight">试算运费</a></div>
<div class="track" id="track"><div class="stage wrap"><div class="dev"><div class="phone" id="phone"><div class="screen" id="screen"><img src="/assets/img/app-home.webp" width="479" height="992" alt="JapanHub 首页画面"><img src="/assets/img/app-freight.webp" width="479" height="992" alt="JapanHub 运费试算画面"><span class="lens" id="lens"></span></div></div></div><div>${steps([['提出需求', '发来链接、图片或型号，询价免费。'], ['确认报价', '商品价、手续费与日本国内运费一并列明，确认后付款。'], ['入库保管', '商品抵达日本仓库，可拍照查看，也可等候凑齐合箱。'], ['寄往中国', '国际运费按打包后的重量计算，付清后寄出。']])}</div></div></div></section>
<section class="fees wrap">${head('PRICE', '主要收费')}<dl>${[['代购手续费', '商品价 5%', ['每件最低 500 日元', '最高 1,000 日元']], ['日本仓库存放', '免费 30 天起', ['会员等级越高', '免费期越长']], ['付款后取消', '15 分钟内', ['可在订单中自行取消', '全额退款']], ['未能购得', '全额退回', ['含商品价、手续费', '与日本国内运费']]].map(([a, b, c]) => `<div><dt>${a}</dt><dd class="n">${b}</dd><dd>${nb(...c)}</dd></div>`).join('')}</dl><a class="btn" href="${J}/zh-CN/fees">查看全部收费</a></section>
${faq('c-hub gr', hubFaq)}
<section class="cta c-hub"><h2 class="zh">从一个链接开始</h2><p>看中的商品，把链接或图片发给我们，询价免费。</p><a class="btn" href="${J}">进入 JapanHub</a>${toolsHub}</section>
${contactBand()}`;

/* ---------- MEDIJAPAN ---------- */
const paper = [
  ['咨询内容', [['希望的检查', '精密体检'], ['关注部位', '胃、肠'], ['已有资料', '去年的体检报告']]],
  ['医院与费用', [['可选医院', '两家，附说明'], ['预计费用', '出发前列明']]],
  ['正式申请', [['申请渠道', '医院或登记机构'], ['资料', '已备齐']]],
  ['就诊之前', [['翻译安排', '向医院确认'], ['想问的问题', '已列成清单']]],
];
export const medijapan = () => `${titleBar('MEDIJAPAN', '日本就医与医美咨询', 'c-med')}
<section class="lead wrap"><h2 class="zh">为健康，多一种选择</h2><p>去哪家医院、准备什么资料、大概多少费用，出发之前一一理清。</p></section>
<section class="med"><div class="band rv" data-in>${cur('desk.webp', '窗边的诊疗咨询室示意图')}</div><div class="sheet"><h2 class="zh">咨询范围</h2><ul>${medList.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ul></div>
<div class="track" id="track2"><div class="stage st2 wrap"><div class="dev"><div class="paper" id="paper"><p><b>就医资料</b><small>示例</small></p><ol>${paper.map(([h, r], i) => `<li${i ? '' : ' class="on"'}><h4><span class="en">0${i + 1}</span>${h}<i></i></h4><div><dl>${r.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></div></li>`).join('')}</ol></div></div><div>${steps([['说明情况', '想做的检查，或目前的病情；已有报告，一并发来。'], ['方案与费用', '整理可选的医院、流程与预计费用，供您比较。'], ['正式申请', '向医院或日本政府登记的机构提出申请，由他们答复能否接待。'], ['来日就诊', '带上整理好的资料与问题清单，由医院的医生诊察。']])}</div></div></div></section>
<section class="scope">${head('SCOPE', '各自负责什么')}<div class="wrap"><div class="us"><h3>我们负责</h3><ul><li>整理病历、报告等资料</li><li>整理各医院公布的接待条件</li><li>说明申请渠道与步骤</li><li>列出要问医生和医院的问题</li></ul></div><div><h3>由医院决定</h3><ul><li>能否接待</li><li>检查与治疗的内容</li><li>诊断结果</li><li>实际费用</li></ul></div></div><p class="wrap">本公司不是医疗机构，不做诊断和治疗。</p></section>
${faq('c-med', medFaq)}
<section class="cta c-med"><h2 class="zh">先从了解开始</h2><p>还没有决定也没关系，先说明情况，再看有哪些选择。</p><a class="btn" href="${M}">进入 MEDIJAPAN</a>${toolsMed}</section>
${contactBand()}`;

/* ---------- 最新消息 ---------- */
export const newsList = (page, pages, list) => `${titleBar('NEWS', '最新消息')}
<section class="arc"><p class="nf" id="nf" role="group" aria-label="消息分类">${['全部', ...tags].map((t, i) => `<button type="button" aria-pressed="${!i}">${t}</button>`).join('')}</p>${newsBig(list)}${pages > 1 ? `<p class="pg">${Array.from({ length: pages }, (_, i) => `<a href="${i ? `/news/page-${i + 1}` : '/news'}"${i + 1 === page ? ' aria-current="page"' : ''}>${i + 1}</a>`).join('')}</p>` : ''}</section>
${contactBand()}`;

export const article = (n, i) => {
  const near = (x, label) => (x ? `<a href="/news/${x.slug}"><small>${label}</small>${x.title}</a>` : '<span></span>');
  return `<article class="art"><figure data-in>${cur(n.image, '')}</figure><div class="ab"><p class="dt"><time datetime="${n.date.replaceAll('.', '-')}">${n.date}</time><span>${n.tag}</span></p><h1>${n.title}</h1>${n.body.map((p) => `<p>${p}</p>`).join('')}${n.link ? `<p><a class="btn" href="${n.link[0]}">${n.link[1]}</a></p>` : ''}</div>
<nav class="pn" aria-label="前后消息">${near(news[i + 1], '上一条')}${near(news[i - 1], '下一条')}</nav><p class="mid"><a class="btn" href="/news">返回消息列表</a></p></article>
${contactBand()}`;
};

/* ---------- 联系我们 ---------- */
const form = () => `<form id="form" method="post" action="/api/contact" novalidate data-busy="发送中" data-sent="留言已发送。我们会在营业时间内回复您。" data-fail="没有发送成功，请稍后再试，或直接打电话、发邮件联系我们。" data-reach="请填写微信、手机或邮箱，方便我们回复您。" data-msg="请写下想咨询的内容。" data-demo="这是测试网站，留言没有发送。需要联系时，请发邮件到 ${company.email}。"><h2 class="zh">在线留言</h2><fieldset><legend>咨询内容</legend><div class="rad"><label><input type="radio" name="topic" value="japanhub" checked><span>商品与包裹</span></label><label><input type="radio" name="topic" value="medical"><span>日本就医</span></label><label><input type="radio" name="topic" value="other"><span>合作与其他</span></label></div></fieldset>
<div class="two"><p><label for="fn">称呼</label><input id="fn" name="name" autocomplete="name" maxlength="80"></p><p><label for="fr">微信、手机或邮箱<i>必填</i></label><input id="fr" name="reach" required maxlength="120" aria-describedby="er"><small id="er" aria-live="polite"></small></p></div>
<p><label for="fm">留言<i>必填</i></label><textarea id="fm" name="message" rows="6" required maxlength="2000" aria-describedby="em"></textarea><small id="em" aria-live="polite"></small></p>
<p class="xt" aria-hidden="true"><input name="extra" tabindex="-1" autocomplete="off"></p>
<div class="snd"><button class="btn" type="submit">发送留言</button><span>您填写的内容，只用于回复您。<a href="/privacy">隐私政策</a></span></div><p id="ok" role="status"></p></form>`;
export const contact = () => `${titleBar('CONTACT', '联系我们')}
<section class="ct"><div class="ctx wrap"><p>${nb('商品、包裹、就医或合作，', '都可以联系我们。')}<br>${nb('中文、日文均可。', company.hours)}</p><a class="tel en" href="tel:${company.phone.replaceAll('-', '')}">TEL ${company.phone}</a><div class="cw"><a href="mailto:${company.email}"><small>邮箱</small><b class="en">${company.email}</b></a><div><small>微信</small>${photos.wechat ? img(photos.wechat, '微信二维码') : '<b>二维码待补</b>'}</div></div></div>
${contactForm ? form() : ''}</section>`;

/* ---------- 隐私政策、找不到页面 ---------- */
export const privacy = () => `${titleBar('PRIVACY', '隐私政策')}
<section class="doc"><p>colsum株式会社重视您的个人信息。本页说明您在公司网站留下的信息如何使用。JapanHub 与 MEDIJAPAN 的隐私政策，请查看各自的网站。</p>${[
  ['收集的信息', '您联系我们时提供的称呼、联系方式和咨询内容。'],
  ['使用目的', '只用于回复您的咨询，以及办理您委托的事项。'],
  ['处理留言的服务', '留言通过网站托管服务和邮件发送服务送达我们的邮箱，这些服务的服务器可能位于日本以外。'],
  ['向第三方提供', '未经您同意，不会提供给第三方，法律要求的情况除外。涉及就医时，需要把资料交给医院之前，会先征得您的同意。'],
  ['请不要填写的内容', '首次留言时，请不要填写身份证号、银行卡号和密码。病历等详细资料，请等我们回复后，再按说明提供。'],
  ['查看、更正与删除', '如需查看、更正或删除您的信息，请发邮件或打电话联系我们，确认是本人后办理。'],
].map(([h, p]) => `<h2 class="zh">${h}</h2><p>${p}</p>`).join('')}<h2 class="zh">联系窗口</h2><p>${company.name}${company.representative ? `<br>代表人 ${esc(company.representative)}` : ''}${company.address ? `<br>地址 ${esc(company.address)}` : ''}<br>电话 ${company.phone}<br>邮箱 ${company.email}</p></section>`;

export const notFound = () => `${titleBar('404', '找不到这个页面')}<section class="lead wrap"><p>页面可能已经移动，或网址有误。</p><p lang="ja">お探しのページが見つかりません。</p><p><a class="btn" href="/">回到首页</a> <a class="btn" href="/ja" lang="ja">日本語ホーム</a></p></section>`;
