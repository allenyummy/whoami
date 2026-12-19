/**
 * Site-wide identity and page copy.
 *
 * Single source of truth for:
 *  - the visible page (App.vue)
 *  - build-time SEO output: JSON-LD, prerendered HTML, llms.txt,
 *    llms-full.txt, sitemap.xml, robots.txt (see seo/generate.ts)
 *
 * Moving to another domain or path? Change SITE.url only.
 */
export const SITE = {
  /** Canonical URL of the home page, with trailing slash. */
  url: "https://allenyummy.github.io/whoami/",
  name: "Let's Studio",
  language: "zh-Hant-TW",
  title: "Let's Studio｜訂閱制 AI 產品開發工作室 — 用 AI 把想法變成上線的產品",
  description:
    "Let's Studio（由 Yulun 主理）是訂閱制 AI 產品開發工作室：直接展示 lets-xiangqi、lets-stock、lets-zone、startup-notes、lets-order 等已上線產品，提供 2 週 MVP 體驗衝刺（NT$18,000）與產品訂閱 Pro（NT$38,000/月），無綁約可隨時暫停。",
  /** Answer-first definition sentence — the line AI answers are most likely to quote. */
  definition:
    "Let's Studio 是位於台灣的訂閱制 AI 產品開發工作室，由開發者 Yulun 主理，透過自建的 AI 設計與開發工作流，以固定月費協助創辦人與個人經營者把想法快速做成真正上線的 Web App，並依真實使用者回饋持續迭代。",
  definitionEn:
    "Let's Studio is a Taiwan-based, subscription AI product development studio run by developer Yulun. Using an in-house AI-assisted design and engineering workflow, the studio turns founders' and solo operators' ideas into live web apps for a fixed monthly fee, then keeps iterating on real user feedback.",
  serviceDescription:
    "以訂閱制提供 AI 驅動的介面設計、前後端開發與部署服務，協助創辦人與個人經營者快速驗證 MVP 並持續迭代數位產品。",
  /** Social share (OG / Twitter) description. */
  ogDescription:
    "不靠空泛提案，直接用已上線運作的作品說話。提供 2 週 MVP 體驗衝刺與彈性月訂閱 AI 開發服務，快速交付可操作的 Web App。",
  ogImage: "og-image.png",
  ogImageAlt: "Let's Studio — 用 AI 把你的想法變成真正上線的產品",
  contactEmail: "chiangyulun0914@gmail.com",
  areaServed: "TW",
  /** Monthly cap on Pro subscriptions. */
  monthlySlots: 2,
  /** Topics the founder demonstrably works in (shown in Person.knowsAbout). */
  knowsAbout: [
    "AI 輔助軟體開發",
    "MVP 產品開發",
    "Web App 開發",
    "UI 設計",
    "Vue.js",
    "Next.js",
    "Supabase",
    "Google OAuth",
    "資料視覺化",
    "地圖與 GPS 定位應用",
  ],
};

export const PAGE_COPY = {
  heroTitleLines: ["用 AI 把你的想法", "變成真正上線的產品"],
  heroLead:
    "我不靠空泛的簡報提案，直接用已經上線運作的作品說話。以訂閱制方式把我的 AI 設計與開發工作流產品化——你專注在點子與商業方向，我負責把功能穩定交付到真實使用者手上。",
  casesTitle: "實作案例",
  casesDesc:
    "每個作品都從真實生活或工作痛點出發，完整設計並公開部署，點擊卡片即可直接開啟體驗。",
  workflowTitle: "訂閱制 AI 開發，怎麼合作？",
  workflowDesc:
    "適合想快速驗證點子、打造專屬工具或持續迭代產品，卻不想自建龐大開發團隊的創辦人與個人經營者。",
  pricingTitle: "方案與價格",
  pricingDesc:
    "兩種透明簡單的合作方式，不綁長約；你可以先用 2 週衝刺驗證點子，再視需求轉為彈性月訂閱。",
  pricingNote: `為確保交付品質，每月限收 ${SITE.monthlySlots} 組訂閱名額。網域、雲端主機與 AI API 用量皆由你的帳號實支實付。`,
  faqTitle: "常見問題",
  faqDesc:
    "關於訂閱制 AI 開發的運作方式、暫停規則與程式碼歸屬，這裡整理了最常被問到的細節。",
  aboutTitle: "關於 Let's Studio",
};
