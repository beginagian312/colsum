// AI 咨询：右下角按钮。先是问题列表，提问后换成对话。
// 现成的问题显示公司写好的答案（公司解答），自己打字的由 /api/chat 回答（AI 回答）。
const box = document.getElementById('ai');
if (box) {
  const el = (i) => document.getElementById(i), d = box.dataset, KEY = 'colsum-ai-' + document.documentElement.lang;
  const panel = el('aip'), btn = el('aib'), log = el('ail'), home = el('aho'), back = el('abk'), again = el('art'), form = el('aif'), input = el('ait'), send = form.querySelector('button');
  const make = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const all = [...home.querySelectorAll('.aq button')];
  let talk = [], busy = false;
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(talk)); } catch { /* 不能保存也照常使用 */ } };
  const view = (chatting) => { box.classList.toggle('talk', chatting); log.hidden = !chatting; home.hidden = chatting; back.hidden = !chatting; again.hidden = !talk.length; if (chatting) log.scrollTop = log.scrollHeight; };

  // 只有本公司的网址可以点
  const write = (p, text) => text.split(/(https:\/\/(?:[a-z]+\.)?colsum\.com(?:\/[\w/-]*)?)/).forEach((t, i) => { if (i % 2) { const a = make('a', '', t); a.href = t; a.target = '_blank'; a.rel = 'noopener'; p.append(a); } else p.append(t); });
  // 这句话说的是哪项业务
  const topic = (t) => /医|病|体检|检查|癌|诊|手术|美容|検|診|治療|MEDIJAPAN/.test(t) ? 'ap2' : /代购|手续费|商品|买|寄|运费|集运|仓库|包裹|订单|付款|退款|商店|購入|手数料|送料|発送|倉庫|注文|支払|返金|JapanHub/.test(t) ? 'ap1' : '';
  const asked = () => new Set(talk.filter((m) => m.role === 'user').map((m) => m.content));
  const list = (from) => { const u = make('ul', 'aq ' + (from[0].dataset.in === 'ap2' ? 'c-med' : 'c-hub')); from.forEach((b) => { const li = make('li'); li.append(b.cloneNode(true)); u.append(li); }); return u; };
  const more = (ul) => {
    log.querySelector('.ai-nx')?.remove();
    const done = asked(), rest = ul ? all.filter((b) => b.dataset.in === ul && !done.has(b.textContent)).slice(0, 2) : [];
    if (rest.length) { const n = make('div', 'ai-nx'); n.append(make('p', '', d.more), list(rest)); log.append(n); }
  };
  const add = ({ role, content, faq, ul, wait, err }) => {
    log.querySelector('.ai-nx')?.remove();
    let row;
    if (role === 'user') row = make('p', 'au', content);
    else {
      row = make('div', 'am' + (wait ? ' aw' : ''));
      const who = make('p', 'ai-wh'), tx = make('p', 'ai-tx');
      who.append(btn.querySelector('.mark').cloneNode(true)); if (!wait && !err) who.append(faq ? d.faq : d.gen);
      write(tx, content); row.append(who, tx);
      if (wait) { who.append(content); tx.remove(); }
      if (err || /联系我们|お問い合わせ|微信|WeChat/i.test(content) && !faq) row.append(el('apr').content.cloneNode(true));
      else if (ul) { const g = make('p', 'ai-pg', d.page); g.append(el('apg').content.children[ul === 'ap2' ? 1 : 0].cloneNode(true)); row.append(g); }
    }
    log.append(row);
    if (role !== 'user' && !wait) { more(ul); log.scrollTop = Math.max(0, row.offsetTop - 110); } else log.scrollTop = log.scrollHeight;
    return row;
  };
  const say = (m) => { talk.push(m); talk = talk.slice(-20); if (talk[0].role !== 'user') talk.shift(); keep(); if (!box.classList.contains('talk')) view(true); return add(m); };

  const show = (o) => { panel.hidden = !o; box.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); if (o) { view(talk.length > 0); if (matchMedia('(min-width:761px)').matches) input.focus(); } };
  input.placeholder = d.ph;
  btn.onclick = () => show(true);
  el('aix').onclick = () => { show(false); btn.focus(); };
  back.onclick = () => { view(false); home.scrollTop = 0; };
  again.onclick = () => view(true);
  const tabs = [...box.querySelectorAll('[role=tab]')];
  const pick = (t) => tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; el(x.getAttribute('aria-controls')).hidden = !on; });
  tabs.forEach((t, i) => { t.onclick = () => pick(t); t.onkeydown = (e) => { if (/^Arrow(Left|Right)$/.test(e.key)) { const n = tabs[1 - i]; pick(n); n.focus(); } }; });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { show(false); btn.focus(); } });
  panel.addEventListener('click', (e) => { const b = e.target.closest('.aq button'); if (!b || busy) return; const { a, in: ul } = b.dataset, q = b.textContent; say({ role: 'user', content: q }); say({ role: 'assistant', content: a, faq: true, ul }); });

  const ask = async () => {
    const q = input.value.trim(); if (!q || busy) return;
    busy = true; send.disabled = true; input.value = ''; say({ role: 'user', content: q });
    const wait = add({ role: 'assistant', content: d.wait, wait: true });
    let text = '', status = 0;
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang: document.documentElement.lang, messages: talk.slice(-7).map(({ role, content }) => ({ role, content })) }) });
      status = r.status; text = (await r.json()).reply || '';
    } catch { /* 断网，按没有回答处理 */ }
    wait.remove(); busy = false; send.disabled = false;
    if (text) say({ role: 'assistant', content: text, ul: topic(q) || topic(text) });
    else { talk.pop(); keep(); input.value ||= q; add({ role: 'assistant', content: status === 429 ? d.busy : d.fail, err: true }); }
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); ask(); } });

  // 手机：往下滑时按钮藏起来，往上滑就出来，不挡内容（电脑上不藏，见 style.css）
  let last = scrollY;
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - last) < 12) return; box.classList.toggle('away', y > last && y > 200); last = y; }, { passive: true });
  fetch('/api/chat').then((r) => r.json()).then((s) => {
    if (!s.on) return;
    try { talk = JSON.parse(sessionStorage.getItem(KEY)) || []; talk.forEach(add); } catch { talk = []; }
    box.hidden = false;
  }).catch(() => {});
}
