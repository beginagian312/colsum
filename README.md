# colsum.com 公司主页

静态网页，中文 `/`，日文 `/ja`。不需要数据库。

- 改公司资料、照片、两个业务网站的网址：`src/config.mjs`
- 改中文文字：`src/page.mjs`；对应的日文：`src/ja.json`（少翻译一句就不能生成，防止漏掉）
- 改样子：`public/assets/style.css`
- 生成网站：`node build.mjs`，结果在 `dist/`
- 用了新的汉字以后，重新做字体：看 `scripts/fonts.py`

## 正式上线前

1. `src/config.mjs` 里填好公司资料和照片，更新医疗和 JapanHub 的网址
2. 把留言表接到 info@colsum.com（`public/assets/site.js`）
3. 隐私政策请负责人确认
4. 把 `preview` 改成 `false`
