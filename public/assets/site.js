const menu = document.querySelector('.menu');
const nav = document.getElementById('nav');
const setMenu = (open) => {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? menu.dataset.open : menu.dataset.close;
  nav.classList.toggle('open', open);
};
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
});

const form = document.getElementById('form');
if (form) {
  const note = document.getElementById('note');
  const { reach, message } = form.elements;
  const fail = (field, text) => { note.textContent = text; field.setAttribute('aria-invalid', 'true'); field.focus(); };
  form.addEventListener('input', (e) => { note.textContent = ''; e.target.removeAttribute('aria-invalid'); });
  // 测试版不发送。正式上线前在这里接上邮箱。
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!reach.value.trim()) return fail(reach, form.dataset.needReach);
    if (!message.value.trim()) return fail(message, form.dataset.needMsg);
    note.textContent = form.dataset.demo;
  });
}
