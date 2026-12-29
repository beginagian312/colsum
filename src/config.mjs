// 公司资料：填好一项，网页上就显示一项；null 表示还没有资料，那一行不显示。
export const company = {
  name: 'colsum株式会社',
  representative: null, // 代表人姓名，例如 '山田 太郎'
  founded: null, // '2020年1月'
  capital: null, // '1,000 万日元'
  licence: null, // 许可名称和编号
  address: null,
  phone: '050-6867-8970',
  email: 'info@colsum.com',
  hours: '平日 10:00–18:00（日本时间）',
};

// 照片：放进 public/assets/img/ 后写文件名，例如 'representative.webp'
export const photos = { representative: null, map: null, wechat: 'wechat-qr.jpg' };

// 两个业务网站的网址。搬家后只改这里。
export const sites = {
  japanhub: 'https://jiyun.colsum.com',
  medical: 'https://yiliao.colsum.com',
};

// 正式网址，用于分享卡片
export const origin = 'https://colsum.com';

// true = 测试版：不让搜索引擎收录。正式上线前改成 false。
export const preview = false;

// 在线留言表。Vercel 里设置好 RESEND_API_KEY 之后改成 true
export const contactForm = false;
