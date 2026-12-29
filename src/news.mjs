// 最新消息：新的放最上面。slug 是网址，用英文和数字；image 是 public/assets/img/ 里的图。
import { sites } from './config.mjs';

export const news = [
  {
    slug: 'website-renewal', date: '2026.12.29', tag: '公告', image: 'sea.webp',
    title: 'colsum 公司网站全新改版',
    body: [
      '公司网站重新设计，分为关于我们、公司业务、最新消息和联系我们，方便您了解公司与两项业务。',
      '代购与转运请使用 JapanHub，就医咨询请使用 MEDIJAPAN，两个网站的入口都在“公司业务”中。',
    ],
    link: ['/business', '查看公司业务'],
  },
  {
    slug: 'japanhub-renewal', date: '2026.12.28', tag: '服务', image: 'skin2.webp',
    title: 'JapanHub 新版上线',
    body: [
      '委托代购与合箱转运，现在可以在同一个网站里办理。自营商店的商品即将上架。',
      '报价、付款、入库照片和物流单号，用手机就能查看。',
    ],
    link: [sites.japanhub, '进入 JapanHub'],
  },
  {
    slug: 'ems-2027', date: '2026.12.28', tag: '运费', image: 'ware2.webp',
    title: '2027年2月1日起，EMS 运费按新价格计算',
    body: [
      '日本邮局调整国际邮件资费，JapanHub 的 EMS 运费从 2027年2月1日起按新价格计算。',
      '寄出之前，请先在运费试算页面确认金额。',
    ],
    link: [`${sites.japanhub}/zh-CN/freight`, '试算运费'],
  },
];
