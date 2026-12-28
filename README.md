# colsum.com 公司网站

静态网页，不需要数据库。现在是中文版，日文版待做（`/ja` 暂时跳到首页）。

| 网址 | 页面 |
|---|---|
| `/` | 首页 |
| `/about` | 关于我们（理念、代表的话、公司概要） |
| `/business` | 公司业务（两项业务总览、办理流程） |
| `/business/japanhub`、`/business/medijapan` | 业务详情 |
| `/news`、`/news/<slug>` | 最新消息、正文（超过 9 条自动分页） |
| `/contact` | 联系我们、留言表 |
| `/privacy` | 隐私政策 |

- 公司资料、照片、两个业务网站的网址：`src/config.mjs`（没填的会显示“待补”）
- 发消息：`src/news.mjs`，新的放最上面
- 页面文字：`src/pages.mjs`；导航、页脚：`src/layout.mjs`
- 样子和动效：`public/assets/style.css`、`public/assets/site.js`
- 生成网站：`node build.mjs`，结果在 `dist/`
- 用了新的汉字以后，重新做字体：看 `scripts/fonts.py`
- 安全设置不允许在网页里写 `style="…"`，样式都放在 `style.css`

## 正式上线前

1. `src/config.mjs` 填好公司资料和照片，更新医疗和 JapanHub 的网址
2. 换掉 `public/assets/img/` 里的示意图；换成实拍后，去掉页脚“网站图片为示意图”
3. 把留言表接到 info@colsum.com（`public/assets/site.js`）
4. 隐私政策请负责人确认
5. 把 `preview` 改成 `false`
