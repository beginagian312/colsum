// 顶部导航、菜单、图片拉幕、首页变暗
const $ = (i) => document.getElementById(i);
const head = $('head'), js = document.documentElement.className === 'js';
const onScroll = (fn) => {
  let q = false;
  const ask = () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; fn(); }); } };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); addEventListener('load', ask); fn();
};
const wall = document.querySelector('.wall');
onScroll(() => {
  head.classList.toggle('on', scrollY > 40);
  if (js && wall) { const w = wall.getBoundingClientRect(), h = innerHeight; document.body.classList.toggle('night', w.top < h * .62 && w.bottom > h * .6); }
});
const menu = $('menu');
const setMenu = (o) => { head.classList.toggle('open', o); menu.setAttribute('aria-expanded', o); menu.textContent = o ? menu.dataset.open : menu.dataset.close; document.body.style.overflow = o ? 'hidden' : ''; };
menu.onclick = () => setMenu(!head.classList.contains('open'));
$('nav').addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (head.classList.contains('open')) { setMenu(false); menu.focus(); } else if (document.activeElement.closest('.sub')) document.activeElement.blur(); });
addEventListener('resize', () => { if (innerWidth > 1040) setMenu(false); });
addEventListener('pageshow', () => setMenu(false));
if (js) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .18 });
  document.querySelectorAll('[data-in]').forEach((e) => io.observe(e));
}

// 四步演示：页面停住，往下滑动时一步步换
const stage = (id, change) => {
  const T = $(id); if (!T || !js) return;
  const lis = [...T.querySelectorAll('.steps li')], bar = T.querySelector('.bar i'); let now = -1;
  const step = (force) => {
    const r = T.getBoundingClientRect(), h = innerHeight, p = Math.max(0, Math.min(1, -r.top / (r.height - h))), n = Math.min(3, Math.floor(p * 4));
    bar.style.transform = `scaleX(${p})`;
    if (n !== now || force === true) { now = n; lis.forEach((e, i) => e.classList.toggle('on', i === n)); change(n); }
  };
  onScroll(() => step()); addEventListener('resize', () => step(true)); addEventListener('load', () => step(true));
};
const focus = [[10.3, 6], [58.4, 8.4], [66.6, 6], [55, 18]]; // JapanHub：每一步在手机画面里要看的位置，上边和高度（百分比）
stage('track', (n) => {
  const [t, h] = focus[n]; $('phone').classList.toggle('f4', n === 3); $('lens').style.top = t + '%'; $('lens').style.height = h + '%';
  const win = $('phone').clientHeight, full = $('screen').offsetHeight;
  $('screen').style.transform = `translateY(${-Math.max(0, Math.min(full - win, (t + h / 2) / 100 * full - win / 2))}px)`;
});
stage('track2', (n) => document.querySelectorAll('#paper li').forEach((e, i) => { e.classList.toggle('on', i === n); e.classList.toggle('ok', i < n); }));

// 最新消息：按分类看
const nf = $('nf');
if (nf) {
  const bs = [...nf.children], ls = [...document.querySelectorAll('.nb2 li')];
  bs.forEach((b, i) => { b.onclick = () => {
    bs.forEach((x) => x.setAttribute('aria-pressed', x === b));
    let first = true;
    ls.forEach((l) => { const show = !i || l.querySelector('span').textContent === b.textContent; l.hidden = !show; l.classList.toggle('top', show && first); if (show) first = false; });
  }; });
}

// 首页业务场景：两组图片轮流播放
{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
for(const box of document.querySelectorAll('.show')){
  const id=box.id,big=box.querySelector('.big5'),figs=[...big.querySelectorAll('figure')],N=figs.length,ln=box.querySelector('.ln'),nx=box.querySelector('.nx'),pp=box.querySelector('.pp');
  const name=i=>figs[i].querySelector('b').textContent;let now=0,seen=false,over=false;
  figs.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label',`${i+1} / ${N} ${name(i)}`);b.append(document.createElement('i'));b.onclick=()=>go(i);ln.append(b)});
  const idle=()=>box.classList.toggle('idle',!seen||over||document.hidden);
  const go=i=>{now=(i+N)%N;figs.forEach((f,k)=>{f.classList.toggle('on',k===now);f.setAttribute('aria-hidden',k!==now)});
    [...ln.children].forEach((b,k)=>{b.className=k<now?'done':'';if(k===now){const bar=b.firstChild;bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';b.className='now';b.setAttribute('aria-current','true')}else b.removeAttribute('aria-current')});
    nx.replaceChildren(...[1,2].map(d=>{const k=(now+d)%N,b=document.createElement('button'),g=document.createElement('img'),t=document.createElement('span');b.type='button';g.src=figs[k].querySelector('img').src;g.alt='';t.textContent=name(k);b.append(g,t);b.onclick=()=>{go(k);nx.children[0].focus({preventScroll:true})};return b}))};
  ln.addEventListener('animationend',()=>{if(!box.classList.contains('stop'))go(now+1)});
  pp.onclick=()=>{const s=box.classList.toggle('stop');pp.setAttribute('aria-label',s?pp.dataset.play:pp.dataset.pause);if(!s)go(now)};
  big.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){over=true;idle()}});big.addEventListener('pointerleave',()=>{over=false;idle()});
  let x0=null;big.addEventListener('pointerdown',e=>{x0=e.target===pp?null:e.clientX});big.addEventListener('pointerup',e=>{if(x0!==null&&Math.abs(e.clientX-x0)>44)go(now+(e.clientX<x0?1:-1));x0=null});big.addEventListener('dragstart',e=>e.preventDefault());
  document.addEventListener('visibilitychange',idle);
  if(calm)box.classList.add('stop');go(0);idle();
  // 右边晚两秒半开始，两边不同时换
  if('IntersectionObserver' in window){let t;new IntersectionObserver(([e])=>{clearTimeout(t);if(e.isIntersecting)t=setTimeout(()=>{seen=true;idle()},id==='s2'&&!box.dataset.ran?2500:0),box.dataset.ran=1;else{seen=false;idle()}},{threshold:.25}).observe(big)}else{seen=true;idle()}
}
}

// 留言表。由 api/contact.mjs 转发到公司邮箱。
const form = $('form');
if (form) {
  const ok = $('ok'), need = [['fr', 'er', form.dataset.reach], ['fm', 'em', form.dataset.msg]];
  const test = ([a, b, t], quiet) => { const bad = !$(a).value.trim(); if (!quiet || !bad) { $(a).setAttribute('aria-invalid', bad); $(b).textContent = bad ? t : ''; } return bad; };
  need.forEach((n) => $(n[0]).addEventListener('input', () => { ok.textContent = ''; test(n, true); }));
  form.addEventListener('submit', (e) => { e.preventDefault(); ok.textContent = ''; const bad = need.filter((n) => test(n)); if (bad.length) { $(bad[0][0]).focus(); return; } send(); });
  const go = form.querySelector('button[type=submit]'), label = go.textContent;
  const send = async () => {
    if (go.disabled) return;
    go.disabled = true; go.textContent = form.dataset.busy;
    let result = 'fail';
    try {
      const body = { ...Object.fromEntries(new FormData(form)), lang: document.documentElement.lang, spent: Math.round(performance.now()) };
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      result = (await r.json()).result;
    } catch { /* 断网等情况，按没有发送成功处理 */ }
    if (result === 'sent') form.reset(); // 只有真的发出去才清空，失败时客户写的内容还在
    ok.textContent = result === 'sent' ? form.dataset.sent : result === 'off' ? form.dataset.demo : form.dataset.fail;
    ok.classList.toggle('bad', result !== 'sent');
    go.disabled = false; go.textContent = label;
  };
}
