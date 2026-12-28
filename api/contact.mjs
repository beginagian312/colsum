// 接收网站留言，转发到公司邮箱。需要在 Vercel 设置 RESEND_API_KEY；没有设置时不发送，网页会显示测试提示。
// 不保存、不记录留言内容。
import { createHash } from 'node:crypto';

const TO = process.env.CONTACT_TO || 'info@colsum.com';
const FROM = process.env.CONTACT_FROM || 'colsum 官网 <noreply@send.colsum.com>';
const TOPICS = { japanhub: '商品与包裹', medical: '日本就医', other: '合作与其他' };
const MAX = { name: 80, reach: 120, message: 2000 };

// 同一个人 10 分钟最多 5 条，全站每天最多 40 条（发信额度和 JapanHub 的验证码共用，不能被刷光）
const hits = new Map();
let day = '', count = 0;
export const reset = () => { hits.clear(); day = ''; count = 0; };
const limited = (ip, now = Date.now()) => {
  const today = new Date(now).toISOString().slice(0, 10);
  if (today !== day) { day = today; count = 0; hits.clear(); }
  const list = (hits.get(ip) || []).filter((t) => now - t < 600000);
  if (list.length >= 5 || count >= 40) return true;
  hits.set(ip, [...list, now]); count += 1;
  return false;
};

const reply = (status, result) => Response.json({ result }, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(request) {
  const origin = request.headers.get('origin'), host = request.headers.get('host');
  try { if (!origin || new URL(origin).host !== host) return reply(403, 'fail'); } catch { return reply(403, 'fail'); }
  if (!(request.headers.get('content-type') || '').startsWith('application/json')) return reply(415, 'fail');
  const raw = await request.text();
  if (raw.length > 12000) return reply(413, 'fail');
  let d; try { d = JSON.parse(raw); } catch { return reply(400, 'fail'); }
  if (!d || typeof d !== 'object') return reply(400, 'fail');
  const text = (k) => (typeof d[k] === 'string' ? d[k].trim() : '');
  const name = text('name').replace(/\s+/g, ' '), reach = text('reach').replace(/\s+/g, ' '), message = text('message');
  if (!reach || !message || name.length > MAX.name || reach.length > MAX.reach || message.length > MAX.message) return reply(400, 'fail');
  // 机器人会填看不见的格子，或打开网页不到 2 秒就提交
  if (text('extra') || !(Number(d.spent) >= 2000)) return reply(400, 'fail');
  if (!process.env.RESEND_API_KEY) return reply(503, 'off');
  if (limited((request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown')) return reply(429, 'fail');

  const topic = Object.hasOwn(TOPICS, d.topic) ? TOPICS[d.topic] : TOPICS.other, lang = d.lang === 'ja' ? '日文' : '中文';
  const at = new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Tokyo', hour12: false });
  const mail = {
    from: FROM, to: [TO],
    subject: `【官网留言】${topic}${name ? `｜${name}` : ''}`,
    text: `咨询内容：${topic}\n称呼：${name || '（没有填写）'}\n联系方式：${reach}\n网页语言：${lang}\n时间：${at}（日本时间）\n\n${message}\n`,
  };
  if (/^[^\s@<>,;]+@[^\s@<>,;]+\.[a-z]{2,}$/i.test(reach)) mail.reply_to = reach; // 填的是邮箱，点“回复”就直接回给客户
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', signal: AbortSignal.timeout(8000),
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json', 'Idempotency-Key': createHash('sha256').update([d.topic, name, reach, message].join('\n')).digest('hex') },
      body: JSON.stringify(mail),
    });
    if (r.ok) return reply(200, 'sent');
    // 一天内重复提交同一条：上一条已经发出，不再发第二封
    if (r.status === 409 && (await r.text()).includes('invalid_idempotent_request')) return reply(200, 'sent');
    console.error('contact mail failed', r.status);
  } catch (e) { console.error('contact mail error', e.name); }
  return reply(502, 'fail');
}
