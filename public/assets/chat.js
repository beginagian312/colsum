// AI 咨询：右下角按钮。回答来自 /api/chat；现成的问题直接显示写好的答案。
const box = document.getElementById('ai');
if (box) {
  const el = (i) => document.getElementById(i), d = box.dataset, KEY = 'colsum-ai-' + document.documentElement.lang;
  const panel = el('aip'), btn = el('aib'), log = el('ail'), form = el('aif'), input = el('ait'), send = form.querySelector('button');
  let talk = [], busy = false;
  const keep = () => { try { sessionStorage.setItem(KEY, JSON.stringify(talk)); } catch { /* 不能保存也照常使用 */ } };
  // 只有本公司的网址可以点
  const write = (p, text) => text.split(/(https:\/\/(?:[a-z]+\.)?colsum\.com(?:\/[\w/-]*)?)/).forEach((t, i) => { if (i % 2) { const a = document.createElement('a'); a.href = t; a.textContent = t; a.target = '_blank'; a.rel = 'noopener'; p.append(a); } else p.append(t); });
  const mark = btn.querySelector('.mark'), again = el('air');
  const add = (who, text) => {
    let p = document.createElement('p'), row = p;
    if (who === 'user') p.className = 'au';
    else {
      row = document.createElement('div'); row.className = 'am'; row.append(mark.cloneNode(true), p);
      if (/联系我们|お問い合わせ|微信|WeChat/i.test(text)) { const a = document.createElement('a'); a.className = 'go'; a.href = box.querySelector('.hu a').href; a.textContent = d.go; row.append(a); }
    }
    write(p, text); log.append(row); box.classList.add('talk'); again.hidden = false;
    log.scrollTop = who === 'user' ? log.scrollHeight : row.offsetTop - 90; return row;
  };
  const say = (role, content) => { talk.push({ role, content }); talk = talk.slice(-20); keep(); return add(role, content); };
  const show = (o) => { panel.hidden = !o; box.classList.toggle('open', o); btn.setAttribute('aria-expanded', o); btn.setAttribute('aria-label', o ? d.close : d.open); if (o) { log.scrollTop = log.scrollHeight * (talk.length > 0); if (matchMedia('(min-width:761px)').matches) input.focus(); } };
  input.placeholder = d.ph;
  btn.onclick = () => show(panel.hidden);
  el('aix').onclick = () => { show(false); btn.focus(); };
  again.onclick = () => { if (busy) return; talk = []; keep(); log.querySelectorAll('.am,.au').forEach((e) => e.remove()); box.classList.remove('talk'); again.hidden = true; log.scrollTop = 0; input.focus(); };
  const tabs = [...box.querySelectorAll('[role=tab]')];
  const pick = (t) => tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; el(x.getAttribute('aria-controls')).hidden = !on; });
  tabs.forEach((t, i) => { t.onclick = () => pick(t); t.onkeydown = (e) => { if (/^Arrow(Left|Right)$/.test(e.key)) { const n = tabs[1 - i]; pick(n); n.focus(); } }; });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { show(false); btn.focus(); } });
  log.addEventListener('click', (e) => { const b = e.target.closest('.aq button'); if (b && !busy) { say('user', b.textContent); say('assistant', b.dataset.a); } });
  const ask = async () => {
    const q = input.value.trim(); if (!q || busy) return;
    busy = true; send.disabled = true; input.value = ''; say('user', q);
    const wait = add('assistant', d.wait); wait.classList.add('aw');
    let text = '', status = 0;
    try {
      const r = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ lang: document.documentElement.lang, messages: talk.slice(-7) }) });
      status = r.status; text = (await r.json()).reply || '';
    } catch { /* 断网，按没有回答处理 */ }
    wait.remove(); busy = false; send.disabled = false;
    if (text) say('assistant', text); else { talk.pop(); keep(); input.value ||= q; add('assistant', status === 429 ? d.busy : d.fail); }
  };
  form.addEventListener('submit', (e) => { e.preventDefault(); ask(); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); ask(); } });
  // 手机：往下滑时按钮藏起来，往上滑就出来，不挡内容（电脑上不藏，见 style.css）
  let last = scrollY;
  addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - last) < 12) return; box.classList.toggle('away', y > last && y > 200); last = y; }, { passive: true });
  fetch('/api/chat').then((r) => r.json()).then((s) => {
    if (!s.on) return;
    try { talk = JSON.parse(sessionStorage.getItem(KEY)) || []; talk.forEach((m) => add(m.role, m.content)); } catch { talk = []; }
    box.hidden = false;
  }).catch(() => {});
}
