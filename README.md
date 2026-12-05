# 拾味餅室 Crumb & Tea — 網站使用及部署指南

這是一套專為香港手作蛋糕小店設計的**傳統多頁式靜態 HTML 網站**（無需 React 或任何打包工具），3 個頁面皆可獨立編輯更新，並已預留 GTM / GA4 追蹤與 SEO 結構。

## 檔案結構

- `index.html` — 首頁（品牌理念、三款招牌推薦、預訂流程）
- `products.html` — 蛋糕款式與價目（支援分類篩選、專屬 WhatsApp 落單連結）
- `about.html` — 關於小店與常見問題 FAQ
- `css/style.css` — 全站樣式表
- `js/main.js` — 手機選單、產品篩選、GTM `dataLayer` (`whatsapp_click`) 事件
- `images/` — 圖片資料夾（目前已放入 SVG 插畫，可直接換成 `.jpg` / `.webp` 實拍相片）
- `sitemap.xml` / `robots.txt` — 搜尋引擎索引設定
- `vercel.json` — Vercel 部署設定

## 上線前必改項目（全專案搜尋取代即可）

1. **換上真實 WhatsApp 電話號碼**
   - 搜尋 `8526542XXXX` 並換成你的完整號碼（例如 `85265421234`）。
   - 搜尋 `6542-XXXX` 及 `6542XXXX` 換成顯示用號碼。
2. **換上你的正式網址**
   - 搜尋 `https://yourdomain.hk` 並換成你的自訂網域（例如 `https://crumbandtea.hk`），涵蓋 3 頁 HTML 的 `canonical`、`og:url`、`og:image`、`JSON-LD` 以及 `sitemap.xml`、`robots.txt`。
3. **填入 Google Tag Manager (GTM) ID**
   - 在 `index.html`、`products.html`、`about.html` 搜尋 `GTM-XXXXXXX`，換成你的 GTM 容器 ID。
   - 網站已於 `js/main.js` 內建 `whatsapp_click` 事件，當訪客點擊任何 `wa.me` 連結時會推送：
     ```js
     {
       event: "whatsapp_click",
       button_location: "...",
       product_name: "...",
       page_path: "...",
       link_url: "..."
     }
     ```
   - 在 GTM 後台新增 **自訂事件觸發條件（Custom Event：`whatsapp_click`）**，即可將轉換事件傳送至 GA4。

## 部署到 Vercel 並綁定自己網址

1. 將整個資料夾上傳至 GitHub（或直接於 Vercel CLI 執行 `vercel --prod`）。
2. 在 Vercel 建立新專案並匯入該 Repository（Framework Preset 選 **Other**，Build Command 留空）。
3. 部署完成後，進入專案 **Settings → Domains**，輸入你的自訂網址並依指示設定 DNS（A / CNAME 紀錄）。
