/**
 * Build-time SEO / AI-SEO output, generated from src/data so the visible page,
 * structured data, prerendered HTML and llms.txt can never drift apart.
 *
 * Every function here is pure: give it the same data and lastmod, get the
 * same string. The Vite plugin (seo/vite-plugin-seo.ts) wires them in.
 */
import {
  FAQ_ITEMS,
  PORTAL_APPS,
  PRICING_PLANS,
  PROFILE,
  SOCIAL_LINKS,
  WORKFLOW_STEPS,
} from "../src/data/apps";
import type { PortalApp, PricingPlan } from "../src/data/apps";
import { PAGE_COPY, SITE } from "../src/data/site";

export interface SeoContext {
  /** ISO date (YYYY-MM-DD) the content last changed. */
  lastmod: string;
}

/* ---------- helpers ---------- */

export const abs = (path = ""): string => new URL(path, SITE.url).href;

const id = (fragment: string): string => `${SITE.url}#${fragment}`;

export const escapeHtml = (text: string): string =>
  text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/** JSON safe to inline inside <script>: no `</script>` breakout. */
const inlineJson = (value: unknown): string =>
  JSON.stringify(value, null, 2).replace(/</g, "\\u003c");

const isLive = (app: PortalApp): boolean => app.status !== "coming-soon";

export const casePath = (app: PortalApp): string => `cases/${app.id}/`;

export const appsWithCaseStudy = (): PortalApp[] =>
  PORTAL_APPS.filter((app) => app.caseStudy);

const SCHEMA_CATEGORY: Record<PortalApp["categoryId"], string> = {
  game: "GameApplication",
  finance: "FinanceApplication",
  fitness: "LifestyleApplication",
  notes: "ReferenceApplication",
  business: "BusinessApplication",
};

const displayTitle = (app: PortalApp): string =>
  isLive(app) ? app.title : `${app.title}（即將上線）`;

const planHeading = (plan: PricingPlan): string =>
  `${plan.name} — ${plan.price} ${plan.period.trim()}`;

/* ---------- head meta ---------- */

export function buildHeadMeta(): string {
  const title = escapeHtml(SITE.title);
  const ogTitle = escapeHtml(
    `${SITE.name}｜${PAGE_COPY.heroTitleLines.join("")}`
  );
  const desc = escapeHtml(SITE.description);
  const shortDesc = escapeHtml(SITE.ogDescription);
  const img = abs(SITE.ogImage);
  return `<title>${title}</title>
    <meta name="description" content="${desc}" />
    <link rel="canonical" href="${SITE.url}" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
    <meta name="author" content="${escapeHtml(PROFILE.fullName)}" />

    <!-- Open Graph -->
    <meta property="og:locale" content="zh_TW" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeHtml(SITE.name)}" />
    <meta property="og:title" content="${ogTitle}" />
    <meta property="og:description" content="${shortDesc}" />
    <meta property="og:url" content="${SITE.url}" />
    <meta property="og:image" content="${img}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(SITE.ogImageAlt)}" />

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${ogTitle}" />
    <meta name="twitter:description" content="${shortDesc}" />
    <meta name="twitter:image" content="${img}" />

    <!-- AI discovery -->
    <link rel="alternate" type="text/plain" title="llms.txt" href="${abs(
      "llms.txt"
    )}" />
    <link rel="alternate" type="text/plain" title="llms-full.txt" href="${abs(
      "llms-full.txt"
    )}" />`;
}

/* ---------- JSON-LD ---------- */

function offerFor(plan: PricingPlan) {
  const base = {
    "@type": "Offer",
    name: plan.name,
    description: plan.features.join("；"),
    url: id("pricing"),
    priceCurrency: "TWD",
    price: String(plan.amount),
    availability: "https://schema.org/LimitedAvailability",
    seller: { "@id": id("service") },
  };
  if (plan.billing === "monthly") {
    return {
      ...base,
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: String(plan.amount),
        priceCurrency: "TWD",
        unitCode: "MON",
        unitText: "月",
        referenceQuantity: {
          "@type": "QuantitativeValue",
          value: 1,
          unitCode: "MON",
        },
      },
    };
  }
  return {
    ...base,
    priceSpecification: {
      "@type": "PriceSpecification",
      price: String(plan.amount),
      priceCurrency: "TWD",
    },
  };
}

function softwareApplication(app: PortalApp) {
  return {
    "@type": "SoftwareApplication",
    "@id": id(`app-${app.id}`),
    name: displayTitle(app),
    alternateName: app.name,
    applicationCategory: SCHEMA_CATEGORY[app.categoryId],
    operatingSystem: "Web",
    description: app.summary,
    image: abs(app.previewImage),
    keywords: app.tags.join(", "),
    creator: { "@id": id("person") },
    ...(app.url ? { url: app.url } : {}),
    ...(app.caseStudy
      ? { subjectOf: { "@id": `${abs(casePath(app))}#webpage` } }
      : {}),
    ...(isLive(app)
      ? { offers: { "@type": "Offer", price: "0", priceCurrency: "TWD" } }
      : { releaseNotes: "即將上線" }),
  };
}

export function buildJsonLd(ctx: SeoContext): Record<string, unknown> {
  const person = {
    "@type": "Person",
    "@id": id("person"),
    name: PROFILE.fullName,
    url: SITE.url,
    image: abs(PROFILE.avatarFile),
    jobTitle: PROFILE.role,
    description: PROFILE.bioZh,
    worksFor: { "@id": id("service") },
    knowsAbout: SITE.knowsAbout,
    sameAs: SOCIAL_LINKS.filter((l) => l.id !== "gmail").map((l) => l.url),
  };

  const service = {
    "@type": "ProfessionalService",
    "@id": id("service"),
    name: SITE.name,
    url: SITE.url,
    image: abs(SITE.ogImage),
    logo: abs(PROFILE.avatarFile),
    description: SITE.definition,
    slogan: PAGE_COPY.heroTitleLines.join(""),
    founder: { "@id": id("person") },
    areaServed: { "@type": "Country", name: SITE.areaServed },
    priceRange: `${PRICING_PLANS[0].price}–${
      PRICING_PLANS[PRICING_PLANS.length - 1].price
    }`,
    knowsAbout: SITE.knowsAbout,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: SITE.contactEmail,
      availableLanguage: ["zh-Hant", "en"],
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "訂閱制 AI 開發方案",
      itemListElement: PRICING_PLANS.map(offerFor),
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": id("website"),
    url: SITE.url,
    name: SITE.name,
    description: SITE.serviceDescription,
    inLanguage: SITE.language,
    publisher: { "@id": id("service") },
  };

  const webpage = {
    "@type": "WebPage",
    "@id": id("webpage"),
    url: SITE.url,
    name: SITE.title,
    description: SITE.description,
    inLanguage: SITE.language,
    isPartOf: { "@id": id("website") },
    about: { "@id": id("service") },
    author: { "@id": id("person") },
    primaryImageOfPage: { "@type": "ImageObject", url: abs(SITE.ogImage) },
    dateModified: ctx.lastmod,
    hasPart: [{ "@id": id("portfolio") }, { "@id": id("faq") }],
  };

  const portfolio = {
    "@type": "ItemList",
    "@id": id("portfolio"),
    name: `${SITE.name} 已上線作品`,
    numberOfItems: PORTAL_APPS.length,
    itemListElement: PORTAL_APPS.map((app, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: softwareApplication(app),
    })),
  };

  const faq = {
    "@type": "FAQPage",
    "@id": id("faq"),
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [website, webpage, person, service, portfolio, faq],
  };
}

export const buildJsonLdScript = (ctx: SeoContext): string =>
  `<script type="application/ld+json">\n${inlineJson(
    buildJsonLd(ctx)
  )}\n    </script>`;

/* ---------- prerendered body (for crawlers that do not run JS) ---------- */

export function buildPrerenderHtml(): string {
  const e = escapeHtml;
  const apps = PORTAL_APPS.map((app) => {
    const name = app.url
      ? `<a href="${e(app.url)}">${e(displayTitle(app))}</a>`
      : `<strong>${e(displayTitle(app))}</strong>`;
    const highlights = app.highlights
      .map((h) => `${e(h.lead)}（${e(h.detail)}）`)
      .join("、");
    const more = app.caseStudy
      ? ` <a href="${abs(casePath(app))}">閱讀完整案例</a>`
      : "";
    return `<li>${name}：${e(app.summary)} 重點：${highlights}。${more}</li>`;
  }).join("\n            ");

  const steps = WORKFLOW_STEPS.map(
    (s) => `<li><h3>${e(s.title)}</h3><p>${e(s.description)}</p></li>`
  ).join("\n            ");

  const plans = PRICING_PLANS.map(
    (p) =>
      `<li><h3>${e(planHeading(p))}</h3><p>${e(
        p.description
      )}</p><ul>${p.features.map((f) => `<li>${e(f)}</li>`).join("")}</ul></li>`
  ).join("\n            ");

  const faqs = FAQ_ITEMS.map(
    (f) => `<dt>${e(f.question)}</dt>\n            <dd>${e(f.answer)}</dd>`
  ).join("\n            ");

  const socials = SOCIAL_LINKS.filter((l) => l.id !== "gmail")
    .map((l) => `<a href="${e(l.url)}">${e(l.label)}</a>`)
    .join("・");

  return `<!-- Semantic prerendered content for non-JS search & AI crawlers; generated by seo/generate.ts, Vue mounts over #app -->
      <main>
        <section>
          <h1>${e(PAGE_COPY.heroTitleLines.join(""))}</h1>
          <p>${e(SITE.definition)}</p>
          <p>${e(PAGE_COPY.heroLead)}</p>
        </section>
        <section id="cases">
          <h2>${e(PAGE_COPY.casesTitle)}</h2>
          <p>${e(PAGE_COPY.casesDesc)}</p>
          <ul>
            ${apps}
          </ul>
        </section>
        <section id="workflow">
          <h2>${e(PAGE_COPY.workflowTitle)}</h2>
          <p>${e(PAGE_COPY.workflowDesc)}</p>
          <ol>
            ${steps}
          </ol>
        </section>
        <section id="pricing">
          <h2>${e(PAGE_COPY.pricingTitle)}</h2>
          <p>${e(PAGE_COPY.pricingDesc)}</p>
          <ul>
            ${plans}
          </ul>
          <p>${e(PAGE_COPY.pricingNote)}</p>
        </section>
        <section id="faq">
          <h2>${e(PAGE_COPY.faqTitle)}</h2>
          <dl>
            ${faqs}
          </dl>
        </section>
        <section id="about">
          <h2>${e(PAGE_COPY.aboutTitle)}</h2>
          <p>${e(PROFILE.fullName)}・${e(PROFILE.role)}</p>
          <p>${e(PROFILE.bioZh)}</p>
          <p lang="en">${e(SITE.definitionEn)}</p>
          <p>聯絡：<a href="mailto:${e(SITE.contactEmail)}">${e(
    SITE.contactEmail
  )}</a>・${socials}</p>
        </section>
      </main>`;
}

/* ---------- llms.txt / llms-full.txt ---------- */

function llmsHeader(): string[] {
  return [
    `# ${SITE.name} — 訂閱制 AI 產品開發工作室`,
    "",
    `> ${SITE.definition}`,
    "",
    `- Website: ${SITE.url}`,
    ...SOCIAL_LINKS.filter((l) => l.id !== "gmail").map(
      (l) => `- ${l.label}: ${l.url}`
    ),
    `- Contact: ${SITE.contactEmail}`,
  ];
}

function llmsPlans(detailed: boolean): string[] {
  const out = ["## 訂閱合作方案", ""];
  PRICING_PLANS.forEach((p, i) => {
    const badge = p.badge ? `（${p.badge}）` : "";
    out.push(`### ${i + 1}. ${p.name}${badge} — ${p.price} ${p.period.trim()}`);
    out.push(`- ${p.description}`);
    if (detailed) p.features.forEach((f) => out.push(`- ${f}`));
    else out.push(`- 內容：${p.features.join("；")}。`);
    out.push("");
  });
  out.push(`備註：${PAGE_COPY.pricingNote}`);
  return out;
}

function llmsApps(detailed: boolean): string[] {
  const out = ["## 已公開上線作品", ""];
  for (const app of PORTAL_APPS) {
    const label = app.url
      ? `[${displayTitle(app)}](${app.url})`
      : `**${displayTitle(app)}**`;
    out.push(`- ${label}: ${app.summary}`);
    if (detailed) {
      app.highlights.forEach((h) => out.push(`  - ${h.lead}：${h.detail}`));
      out.push(`  - 類別：${app.category}；技術標籤：${app.tags.join("、")}`);
      if (app.caseStudy) out.push(`  - 完整案例：${abs(casePath(app))}`);
    }
  }
  return out;
}

function llmsFaq(): string[] {
  return [
    "## 常見問題",
    "",
    ...FAQ_ITEMS.map((f) => `- **${f.question}** ${f.answer}`),
  ];
}

function llmsEnglish(): string[] {
  return [
    "## In English",
    "",
    SITE.definitionEn,
    "",
    ...PRICING_PLANS.map((p) =>
      p.billing === "monthly"
        ? `- ${p.name} (Pro subscription): NT$${p.amount.toLocaleString(
            "en-US"
          )} per month — unlimited request queue, one task in progress at a time, a live update every 2–3 business days, pause or cancel anytime. Limited to ${
            SITE.monthlySlots
          } clients per month.`
        : `- ${p.name} (MVP sprint): NT$${p.amount.toLocaleString(
            "en-US"
          )}, one-off, 2 weeks — one core feature or single-page web app, designed, built, deployed, with full source code.`
    ),
    "",
    "Live work:",
    ...PORTAL_APPS.map(
      (app) =>
        `- ${app.name}${app.url ? ` (${app.url})` : ""}: ${app.summaryEn}`
    ),
  ];
}

export function buildLlmsTxt(): string {
  return [
    ...llmsHeader(),
    "",
    ...llmsPlans(false),
    "",
    ...llmsApps(false),
    "",
    ...llmsFaq(),
    "",
    ...llmsEnglish(),
    "",
    "## Optional",
    "",
    `- [llms-full.txt](${abs(
      "llms-full.txt"
    )}): 完整版，含合作流程、作品重點與技術標籤。`,
    "",
  ].join("\n");
}

export function buildLlmsFullTxt(): string {
  const workflow = [
    `## ${PAGE_COPY.workflowTitle}`,
    "",
    PAGE_COPY.workflowDesc,
    "",
    ...WORKFLOW_STEPS.map((s) => `${s.step}. **${s.title}**：${s.description}`),
  ];
  const cases = appsWithCaseStudy().flatMap((app) => {
    const cs = app.caseStudy;
    if (!cs) return [];
    return [
      "",
      `### ${displayTitle(app)}`,
      "",
      `問題：${cs.problem}`,
      "",
      "做法：",
      ...cs.approach.map((x) => `- ${x}`),
      "",
      "技術選擇：",
      ...cs.stack.map((x) => `- ${x}`),
      "",
      "成果：",
      ...cs.outcome.map((x) => `- ${x}`),
    ];
  });
  return [
    ...llmsHeader(),
    "",
    `主理人：${PROFILE.fullName}・${PROFILE.role}。${PROFILE.bioZh}`,
    `專長：${SITE.knowsAbout.join("、")}`,
    "",
    ...workflow,
    "",
    ...llmsPlans(true),
    "",
    ...llmsApps(true),
    ...(cases.length ? ["", "## 案例詳解", ...cases] : []),
    "",
    ...llmsFaq(),
    "",
    ...llmsEnglish(),
    "",
  ].join("\n");
}

/* ---------- robots.txt / sitemap.xml ---------- */

/** Search and AI crawlers explicitly welcomed. */
export const ALLOWED_BOTS = [
  "Googlebot",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];

export function buildRobotsTxt(): string {
  return [
    "User-agent: *",
    "Allow: /",
    "",
    ...ALLOWED_BOTS.flatMap((bot) => [`User-agent: ${bot}`, "Allow: /", ""]),
    `Sitemap: ${abs("sitemap.xml")}`,
    "",
  ].join("\n");
}

export function buildSitemapXml(ctx: SeoContext): string {
  const image = (loc: string, title: string) =>
    `    <image:image>\n      <image:loc>${loc}</image:loc>\n      <image:title>${escapeHtml(
      title
    )}</image:title>\n    </image:image>`;

  const home = [
    "  <url>",
    `    <loc>${SITE.url}</loc>`,
    `    <lastmod>${ctx.lastmod}</lastmod>`,
    "    <changefreq>weekly</changefreq>",
    "    <priority>1.0</priority>",
    image(abs(SITE.ogImage), SITE.ogImageAlt),
    ...PORTAL_APPS.map((app) => image(abs(app.previewImage), app.title)),
    "  </url>",
  ];

  const cases = appsWithCaseStudy().flatMap((app) => [
    "  <url>",
    `    <loc>${abs(casePath(app))}</loc>`,
    `    <lastmod>${ctx.lastmod}</lastmod>`,
    "    <changefreq>monthly</changefreq>",
    "    <priority>0.8</priority>",
    image(abs(app.previewImage), app.title),
    "  </url>",
  ]);

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...home,
    ...cases,
    "</urlset>",
    "",
  ].join("\n");
}

/* ---------- standalone case-study pages ---------- */

export function buildCasePage(app: PortalApp, ctx: SeoContext): string {
  const cs = app.caseStudy;
  if (!cs) throw new Error(`${app.id} has no caseStudy`);
  const e = escapeHtml;
  const url = abs(casePath(app));
  const title = `${displayTitle(app)}｜${SITE.name} 實作案例`;
  const list = (items: string[]) =>
    `<ul>${items.map((x) => `<li>${e(x)}</li>`).join("")}</ul>`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description: app.summary,
        inLanguage: SITE.language,
        isPartOf: { "@id": id("website") },
        author: { "@id": id("person") },
        dateModified: ctx.lastmod,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: abs(app.previewImage),
        },
        about: softwareApplication(app),
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: SITE.name,
              item: SITE.url,
            },
            {
              "@type": "ListItem",
              position: 2,
              name: PAGE_COPY.casesTitle,
              item: id("cases"),
            },
            { "@type": "ListItem", position: 3, name: app.name, item: url },
          ],
        },
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="${SITE.language}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${e(title)}</title>
    <meta name="description" content="${e(app.summary)}" />
    <link rel="canonical" href="${url}" />
    <meta name="theme-color" content="#1a8fe3" />
    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="${e(SITE.name)}" />
    <meta property="og:title" content="${e(title)}" />
    <meta property="og:description" content="${e(app.summary)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${abs(app.previewImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="icon" href="${abs("favicon.ico")}" sizes="32x32" />
    <script type="application/ld+json">
${inlineJson(jsonLd)}
    </script>
    <style>
      :root { color-scheme: light; --accent: #1a8fe3; --ink: #10233a; --muted: #5b6b7d; }
      * { box-sizing: border-box; }
      body { margin: 0; font-family: Manrope, "Noto Sans TC", system-ui, sans-serif; color: var(--ink); line-height: 1.75; background: #f6faff; }
      main { max-width: 760px; margin: 0 auto; padding: 48px 24px 80px; }
      nav a, .cta { color: var(--accent); text-decoration: none; font-weight: 600; }
      h1 { font-size: clamp(28px, 5vw, 40px); line-height: 1.25; margin: 24px 0 12px; }
      h2 { font-size: 20px; margin: 40px 0 8px; }
      img { width: 100%; height: auto; border-radius: 14px; border: 1px solid #dbe6f3; margin: 24px 0; }
      .lead { color: var(--muted); font-size: 18px; }
      .cta-row { display: flex; gap: 20px; flex-wrap: wrap; margin-top: 48px; padding-top: 24px; border-top: 1px solid #dbe6f3; }
    </style>
  </head>
  <body>
    <main>
      <nav aria-label="麵包屑"><a href="${SITE.url}">${e(
    SITE.name
  )}</a> / <a href="${id("cases")}">${e(PAGE_COPY.casesTitle)}</a></nav>
      <article>
        <h1>${e(displayTitle(app))}</h1>
        <p class="lead">${e(app.summary)}</p>
        <img src="${abs(app.previewImage)}" alt="${e(
    app.title
  )}" width="1280" height="800" />
        <h2>想解決的問題</h2>
        <p>${e(cs.problem)}</p>
        <h2>做法</h2>
        ${list(cs.approach)}
        <h2>技術選擇</h2>
        ${list(cs.stack)}
        <h2>成果</h2>
        ${list(cs.outcome)}
        <p>技術標籤：${app.tags.map(e).join("、")}</p>
      </article>
      <div class="cta-row">
        ${
          app.url
            ? `<a class="cta" href="${e(app.url)}">開啟 ${e(app.name)} →</a>`
            : ""
        }
        <a class="cta" href="${id("pricing")}">也想做一個？查看方案與價格 →</a>
      </div>
    </main>
  </body>
</html>
`;
}
