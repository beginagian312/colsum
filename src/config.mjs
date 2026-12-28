// 公司资料：填好一项，网页上就显示一项；null 表示还没有资料，测试版会显示"待补"。
export const company = {
  name: 'colsum株式会社',
  representative: null, // 代表人姓名，例如 '山田 太郎'
  founded: null, // { zh: '2020年1月', ja: '2020年1月' }
  address: null, // { zh: '…', ja: '…' }
  capital: null, // { zh: '1,000 万日元', ja: '1,000万円' }
  licence: null, // { zh: '…', ja: '…' }；没有许可就写 false，这一行会去掉
  phone: '050-6867-8970',
  email: 'info@colsum.com',
};

// 照片：放进 public/assets/ 后写文件名，例如 'representative.webp'
export const photos = { representative: null, office: null, wechat: null };

// 两个业务网站的网址。搬家后只改这里。
export const sites = {
  japanhub: 'https://daipai.colsum.com',
  medical: 'https://colsum.com',
};

// 正式网址，用于分享卡片和语言标记
export const origin = 'https://colsum.com';

// true = 测试版：不让搜索引擎收录，缺的资料标"待补"，留言表不发送。正式上线前改成 false。
export const preview = true;
