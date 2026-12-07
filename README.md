# Let's Studio (`whoami`)

**Let's Studio**（由 Yulun 主理）的官方入口網站與訂閱制 AI 產品開發工作室展示頁，集中呈現已公開部署的 `lets-*` Web App 實作案例與合作方案。

**線上網站：** https://allenyummy.github.io/whoami/

## 已上線作品

| # | 專案名稱 | 類別 | 說明 | 線上體驗 |
| :---: | :--- | :--- | :--- | :--- |
| 01 | `lets-xiangqi` | 遊戲互動 | 面對面台灣象棋 Web App（雙向翻轉視角、免安裝即開即玩） | https://allenyummy.github.io/lets-xiangqi/ |
| 02 | `lets-stock` | 理財工具 | 家庭共享持股帳本與回測日曆（Google 登入、0050 時光機） | https://lets-stock.vercel.app |
| 03 | `lets-zone` | 運動地圖 | 世界迷霧足跡與地點回憶地圖（25m 精度、200m 住家隱私圈） | https://lets-zone-nine.vercel.app |
| 04 | `startup-notes` | 知識筆記 | 中英文創業影片與 Podcast 精華筆記庫（多維搜尋與標籤篩選） | https://allenyummy.github.io/startup-notes/ |
| 05 | `lets-order` | 商務系統 | 社區吧檯三端點餐與點數管理系統（住戶點餐、餐廳 KDS、物業後台） | 即將上線 |

## 新增或更新作品

所有作品資料、分類與合作流程皆集中管理於 [`src/data/apps.ts`](src/data/apps.ts)：

1. 將新作品的 16:10 畫面截圖放到 `public/previews/<app-id>.png`。
2. 在 [`src/data/apps.ts`](src/data/apps.ts) 的 `PORTAL_APPS` 陣列中新增一筆設定（標題、網址、類別、摘要、亮點與標籤）。
3. 執行 `npm run build` 確認 TypeScript 型別與打包無誤，推送至 `master` 即會透過 GitHub Actions 自動部署至 GitHub Pages。

## 技術架構

- **Framework:** Vue 3 + TypeScript + Vite 2 + Sass
- **Design Docs:** [`PRODUCT.md`](PRODUCT.md)、[`DESIGN.md`](DESIGN.md)
- **Deploy:** GitHub Pages（`.github/workflows/deploy.yaml`，base path `/whoami/`）

## 本機開發

```sh
# 安裝依賴
npm install

# 啟動開發伺服器
npm run dev

# 型別檢查與正式打包
npm run build

# 預覽正式打包結果（預設 port 5050）
npm run preview
```
