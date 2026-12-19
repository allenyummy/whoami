import { SITE } from "./site";

export type AppIconId =
  | "xiangqi"
  | "stock"
  | "zone"
  | "notes"
  | "order"
  | "default";

export type AppCategoryId =
  | "game"
  | "finance"
  | "fitness"
  | "notes"
  | "business";

export interface AppCategory {
  id: AppCategoryId;
  label: string;
}

export interface AppHighlight {
  lead: string;
  detail: string;
}

export interface PortalApp {
  id: string;
  index: string;
  name: string;
  title: string;
  url?: string;
  status?: "live" | "coming-soon";
  icon: AppIconId;
  categoryId: AppCategoryId;
  category: string;
  summary: string;
  previewImage: string;
  highlights: AppHighlight[];
  tags: string[];
  /** One-line English description, used for llms.txt and English AI queries. */
  summaryEn: string;
  /**
   * Optional long-form case study. When present, a standalone page is
   * generated at `cases/<id>/` at build time (see seo/generate.ts).
   */
  caseStudy?: CaseStudy;
}

export interface CaseStudy {
  /** 想解決的問題：誰、在什麼情境、遇到什麼痛點 */
  problem: string;
  /** 做法：關鍵設計與功能決策 */
  approach: string[];
  /** 技術選擇與原因 */
  stack: string[];
  /** 成果：上線後的使用情況、數字或回饋 */
  outcome: string[];
}

export interface SocialLink {
  id: "github" | "linkedin" | "medium" | "gmail";
  label: string;
  url: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  price: string;
  /** Numeric price in TWD, used for structured data. */
  amount: number;
  billing: "one-time" | "monthly";
  period: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaUrl: string;
  featured?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const APP_CATEGORIES: AppCategory[] = [
  { id: "business", label: "商務系統" },
  { id: "game", label: "遊戲互動" },
  { id: "finance", label: "理財工具" },
  { id: "fitness", label: "運動地圖" },
  { id: "notes", label: "知識筆記" },
];

/**
 * Add or edit your live applications here.
 * Update each `url` and `previewImage` (placed under `public/previews/`).
 */
export const PORTAL_APPS: PortalApp[] = [
  {
    id: "lets-xiangqi",
    index: "01",
    name: "lets-xiangqi",
    title: "lets-xiangqi｜面對面台灣象棋 Web App",
    url: "https://allenyummy.github.io/lets-xiangqi/",
    icon: "xiangqi",
    categoryId: "game",
    category: "遊戲互動",
    summary:
      "不用下載 App、不用註冊帳號，把手機或平板平放桌上就能立刻面對面開局。專為雙人同桌設計的雙向視角與內建規則提示，讓新手也能輕鬆享受象棋對弈。",
    previewImage: "previews/lets-xiangqi.webp",
    highlights: [
      { lead: "雙向翻轉", detail: "紅黑雙方各自正向閱讀" },
      { lead: "即開即玩", detail: "零安裝、內建規則引導" },
    ],
    tags: ["Web App", "互動介面", "跨裝置"],
    summaryEn:
      "A no-install, no-signup Xiangqi (Chinese chess) web app for two players sharing one device face to face, with a flipped view for each side and built-in rule hints.",
  },
  {
    id: "lets-stock",
    index: "02",
    name: "lets-stock",
    title: "lets-stock｜家庭共享持股帳本與回測日曆",
    url: "https://lets-stock.vercel.app",
    icon: "stock",
    categoryId: "finance",
    category: "理財工具",
    summary:
      "「兩個人的帳，記在同一本日曆上。」專為家庭設計的私人持股記帳工具，整合 Google 一鍵登入、範例家庭預覽，以及「如果當初買了 0050」時光機回測功能。",
    previewImage: "previews/lets-stock.webp",
    highlights: [
      { lead: "家庭共帳", detail: "日曆視角一眼掌握收支與持股" },
      { lead: "0050 時光機", detail: "內建投資回測與範例體驗" },
    ],
    tags: ["全端開發", "Google OAuth", "資料視覺化"],
    summaryEn:
      'A private family stock-holding ledger on a shared calendar, with Google sign-in and a "what if I had bought 0050" backtesting time machine.',
  },
  {
    id: "lets-zone",
    index: "03",
    name: "lets-zone",
    title: "lets-zone｜世界迷霧足跡與地點回憶地圖",
    url: "https://lets-zone-nine.vercel.app",
    icon: "zone",
    categoryId: "fitness",
    category: "運動地圖",
    summary:
      "「凡走過，必留下痕跡。」把日常散步與跑步變成街道級世界迷霧探索，以半徑 25 公尺精準刮開真實街道，隨手拍照留字，並內建住家 200 公尺自動隱私防護圈。",
    previewImage: "previews/lets-zone.webp",
    highlights: [
      { lead: "25m 精度", detail: "街道級世界迷霧即時刮開" },
      { lead: "200m 隱私圈", detail: "住家周邊自動模糊保護" },
    ],
    tags: ["地圖應用", "GPS 定位", "雲端同步"],
    summaryEn:
      "A street-level (25 m) fog-of-war world map that turns walks and runs into exploration, with geotagged photo notes and an automatic 200 m privacy zone around home.",
  },
  {
    id: "startup-notes",
    index: "04",
    name: "startup-notes",
    title: "startup-notes｜中英文創業影片與 Podcast 精華庫",
    url: "https://allenyummy.github.io/startup-notes/",
    icon: "notes",
    categoryId: "notes",
    category: "知識筆記",
    summary:
      "把優質的創業訪談、YC 課程與 Podcast 濃縮成可帶走的結構化筆記。支援關鍵字即時搜尋、中英語言、內容類型與主題標籤多維篩選，快速吸收點子驗證與團隊經驗。",
    previewImage: "previews/startup-notes.webp",
    highlights: [
      { lead: "16 篇精選", detail: "涵蓋點子、MVP、募資與心態" },
      { lead: "多維篩選", detail: "語言、類型、主題標籤秒查" },
    ],
    tags: ["知識管理", "靜態網站", "搜尋篩選"],
    summaryEn:
      "A searchable library of 16 structured notes from Chinese and English startup talks, YC lectures and podcasts, filterable by language, format and topic.",
  },
  {
    id: "lets-order",
    index: "05",
    name: "lets-order",
    title: "lets-order｜社區吧檯三端點餐與點數系統",
    url: "https://lets-order-richone.vercel.app",
    icon: "order",
    categoryId: "business",
    category: "商務系統",
    summary:
      "專為社區打造的現代化三端點餐與點數管理系統，整合住戶即時點餐與預估出餐、餐廳 KDS 三欄接單看板，以及物業月結點數對帳後台，全面取代傳統老舊點餐系統。",
    previewImage: "previews/lets-order.webp",
    highlights: [
      { lead: "三端整合", detail: "住戶點餐・餐廳 KDS・物業後台" },
      { lead: "即時同步", detail: "四階段進度與點數月結對帳" },
    ],
    tags: ["Next.js 16", "Supabase", "即時系統"],
    summaryEn:
      "A three-sided ordering and points system for community bars: resident ordering, a restaurant KDS board and a property-management monthly settlement back office.",
  },
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "釐清痛點與最小可行範圍",
    description:
      "你不需要寫出完整的規格書。只要分享想解決的問題、草圖或參考案例，我會先幫你收斂成清晰的功能結構與優先順序。",
  },
  {
    step: "02",
    title: "AI 驅動快速實作與真實部署",
    description:
      "透過我持續打磨的 AI 設計與開發工作流，將介面設計、前後端邏輯到雲端部署串成高效率產線，每個階段都交付可直接點擊測試的線上版本。",
  },
  {
    step: "03",
    title: "訂閱制持續迭代，隨需求演進",
    description:
      "產品上線只是起點。以彈性訂閱方式持續根據真實回饋新增功能、微調體驗與維護系統，讓你用可控成本擁有隨叫隨到的產品開發力。",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "mvp-sprint",
    name: "MVP 體驗衝刺",
    price: "NT$18,000",
    amount: 18000,
    billing: "one-time",
    period: "/ 2 週（單次）",
    description: "適合想先驗證點子、或第一次合作想先看到實際成果的創辦人。",
    features: [
      "聚焦 1 個核心功能或單頁 Web App",
      "含介面設計、前後端開發與公開部署上線",
      "交付完整原始碼與可實際操作的線上連結",
      "合作滿意後可直接銜接月訂閱持續迭代",
    ],
    ctaLabel: "預約 MVP 體驗衝刺",
    ctaUrl:
      "https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=chiangyulun0914@gmail.com&su=%E9%A0%90%E7%B4%84%20MVP%20%E9%AB%94%E9%A9%97%E8%A1%9D%E5%88%BA%EF%BC%882%20%E9%80%B1%20NT%2418%2C000%EF%BC%89",
  },
  {
    id: "pro-subscription",
    name: "產品訂閱 Pro",
    badge: "推薦主力",
    price: "NT$38,000",
    amount: 38000,
    billing: "monthly",
    period: "/ 月",
    description: "適合從 0 到 1 打造產品或內部工具，並依真實用戶回饋持續優化。",
    features: [
      "無限需求排隊，同時專注推進 1 項核心任務",
      "每 2–3 個工作天交付可點擊測試的線上進度",
      "涵蓋 UI 設計、前後端開發、部署與日常維運",
      "無長期綁約，可隨時暫停保留天數或取消",
    ],
    ctaLabel: "洽詢產品訂閱 Pro",
    ctaUrl:
      "https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=chiangyulun0914@gmail.com&su=%E6%B4%BD%E8%A9%A2%E7%94%A2%E5%93%81%E8%A8%82%E9%96%B1%20Pro%EF%BC%88NT%2438%2C000%2F%E6%9C%88%EF%BC%89",
    featured: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "訂閱制 AI 開發和傳統軟體外包有什麼不同？",
    answer:
      "傳統外包通常需要漫長的規格報價、高額頭期款，每次調整需求都要重新估價。訂閱制 AI 開發將需求拆分成 2–3 個工作天就能上線驗證的小里程碑，讓你用固定月費持續推進產品，隨市場回饋快速調整方向。",
  },
  {
    question: "「無限需求排隊，同時進行 1 項任務」是什麼意思？",
    answer:
      "你可以把所有想做的新功能、介面優化或 Bug 修正都放進需求清單中排隊。我會依照你排定的優先順序，一次專注把 1 項任務做到可上線交付，完成後立刻接續下一項，確保品質與交付節奏穩定。",
  },
  {
    question: "訂閱後如果暫時沒有新需求，可以暫停或取消嗎？",
    answer:
      "可以，不綁長期合約。例如你這期用了 15 天完成第一版 MVP，想先花時間推廣與收集使用者回饋，可以隨時通知暫停，剩餘的 15 天會完整保留，等你準備好下一輪迭代時再繼續使用。",
  },
  {
    question: "費用是否包含網域、雲端主機或 AI API 的花費？",
    answer:
      "不包含。為了讓你的產品資產完全掌握在自己手上，網域、雲端主機（如 Vercel、Supabase）與 LLM API 用量都會直接綁定在你的帳號下實支實付，交付時也會附上完整原始碼。",
  },
  {
    question: "我不懂技術、沒有完整的設計稿或規格書，也可以合作嗎？",
    answer:
      "完全可以。你只需要用文字、語音整理、手繪草圖或參考網站說明你想解決的問題，我會先協助你收斂成最小可行範圍（MVP），再直接用可操作的線上原型來對齊細節。",
  },
];

export const PROFILE = {
  brandName: "Let's Studio",
  name: "Yulun",
  fullName: "Yulun",
  role: "Let's Studio 主理人・AI 產品化實踐者",
  bio: "I'm Yulun. Being a reader and developer and delivering impacts on society.",
  bioZh:
    "熱愛閱讀與動手打造產品的開發者。透過自建的 AI 開發工作流，協助創辦人與個人經營者把想法高效率轉化為真正上線運作的數位產品。",
  avatarFile: "PhotoSticker.svg",
  homeUrl: SITE.url,
  contactUrl:
    "https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=chiangyulun0914@gmail.com&su=%E8%A8%82%E9%96%B1%E5%88%B6%20AI%20%E9%96%8B%E7%99%BC%E5%90%88%E4%BD%9C%E6%B4%BD%E8%A9%A2",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/allenyummy",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/yulun-chiang/",
  },
  {
    id: "medium",
    label: "Medium",
    url: "https://medium.com/@allenyummy",
  },
  {
    id: "gmail",
    label: "Gmail",
    url: "https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=chiangyulun0914@gmail.com",
  },
];
