# 冠澔｜輪式吊車吊裝規劃

## GitHub Pages 部署

本版本由現有網站第 3 版的靜態發布檔案整理而成，不依賴 ChatGPT 帳號、AI API、伺服器端程式或資料庫。

1. 登入 [GitHub](https://github.com/)（建議由公司帳號持有專案）。
2. 新增 Repository，建議名稱 `crane-planner`，免費方案使用 Public。
3. 將本壓縮檔解壓縮，將 `index.html`、`app.js`、`catalog.js`、`charts.js`、`.nojekyll`、`README.md` 放在 Repository 根目錄，提交至 `main` 分支。不要將整個資料夾再包一層；`.nojekyll` 是隱藏檔，請一併上傳（若上傳介面不顯示，可在 GitHub 新增同名空檔）。
4. 進入 Settings → Pages，Source 選擇 Deploy from a branch，Branch 選 `main`，資料夾選 `/ (root)`，按 Save。
5. 等待發布完成；網址通常為 `https://<GitHub帳號>.github.io/crane-planner/`。
6. 可將此網址提供給同事，或在公司官網做「吊裝規劃」連結。如需自訂網域，依 GitHub Pages 官方說明設定 DNS。

官方說明：
- [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
- [發布設定](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [使用限制](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [自訂網域](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages)

## 檔案用途

| 檔案 | 用途 |
|---|---|
| index.html | 網頁介面及樣式 |
| app.js | 吊車模型、吊裝幾何、干涉警示、查表及操作功能 |
| catalog.js | 車型工況、主臂長度、配重、副桿及人字臂配置 |
| charts.js | 已收錄的荷重表資料與來源 |
| .nojekyll | 靜態檔案直接發布設定 |

修改檔案並提交至 main 後，GitHub Pages 會重新發布。自訂匯入的荷重資料存於各瀏覽器的 localStorage，不會自動跨裝置同步，亦不會自動從 ChatGPT 網址移轉。若要全公司共用新增的荷重資料，應核對正式原廠資料後更新 charts.js，再提交發布。

## 使用限制

本工具為吊裝前期規劃及查表輔助，不是現場安全核准依據。未收錄的車型工況、配重、臂長或副桿荷重表不代表可吊；須使用實際吊車的有效原廠荷重表及完整配置，由合格人員核對吊裝計畫。幾何干涉檢查只反映所輸入的二維模型，不能替代現場淨空、地基、支腿、風速、吊具等確認。公開 GitHub Repository 的程式及資料可被其他人取得；發布前應確認資料可依法對外使用，勿上傳公司機密或個人資料。
