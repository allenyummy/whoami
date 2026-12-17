import { describe, it, expect } from "vitest";
import {
  ALLOWED_BOTS,
  buildCasePage,
  buildHeadMeta,
  buildJsonLd,
  buildJsonLdScript,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildPrerenderHtml,
  buildRobotsTxt,
  buildSitemapXml,
  escapeHtml,
} from "../generate";
import {
  FAQ_ITEMS,
  PORTAL_APPS,
  PRICING_PLANS,
  WORKFLOW_STEPS,
} from "../../src/data/apps";
import type { PortalApp } from "../../src/data/apps";
import { SITE } from "../../src/data/site";

const ctx = { lastmod: "2026-12-17" };

// JSON-LD is loosely shaped; tests index into it freely.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Node = Record<string, any>;
const graph = (): Node[] => buildJsonLd(ctx)["@graph"] as Node[];
const node = (type: string): Node => {
  const found = graph().find((n) => n["@type"] === type);
  if (!found) throw new Error(`no ${type} node`);
  return found;
};

describe("JSON-LD", () => {
  it("links website, page, person and service through @id", () => {
    const ids = new Set(graph().map((n) => n["@id"]));
    expect(ids).toEqual(
      new Set(
        ["website", "webpage", "person", "service", "portfolio", "faq"].map(
          (f) => `${SITE.url}#${f}`
        )
      )
    );
    expect(node("Person").worksFor["@id"]).toBe(`${SITE.url}#service`);
    expect(node("WebPage").about["@id"]).toBe(`${SITE.url}#service`);
    expect(node("WebPage").dateModified).toBe("2026-12-17");
  });

  it("contains every FAQ item, matching the visible page", () => {
    const questions = node("FAQPage").mainEntity.map((q: Node) => q.name);
    expect(questions).toEqual(FAQ_ITEMS.map((f) => f.question));
  });

  it("marks the monthly plan with a per-month unit price", () => {
    const offers = node("ProfessionalService").hasOfferCatalog.itemListElement;
    expect(offers).toHaveLength(PRICING_PLANS.length);
    const monthly = offers.find(
      (o: Node) => o.priceSpecification["@type"] === "UnitPriceSpecification"
    );
    expect(monthly.priceSpecification).toMatchObject({
      unitCode: "MON",
      price: "38000",
      priceCurrency: "TWD",
    });
  });

  it("credits each app to the person and only gives live apps a url and offer", () => {
    const items = node("ItemList").itemListElement.map((li: Node) => li.item);
    expect(items).toHaveLength(PORTAL_APPS.length);
    for (const [i, item] of items.entries()) {
      const app = PORTAL_APPS[i];
      expect(item.creator["@id"]).toBe(`${SITE.url}#person`);
      expect(item.image).toBe(new URL(app.previewImage, SITE.url).href);
      if (app.status === "coming-soon") {
        expect(item.url).toBeUndefined();
        expect(item.offers).toBeUndefined();
      } else {
        expect(item.url).toBe(app.url);
        expect(item.offers.price).toBe("0");
      }
    }
  });

  it("cannot be broken out of its <script> tag", () => {
    expect(buildJsonLdScript(ctx).match(/<\/script/g)).toHaveLength(1);
    expect(buildJsonLdScript(ctx)).not.toMatch(/<(?!\/?script)/);
  });
});

describe("prerendered HTML", () => {
  const html = buildPrerenderHtml();

  it("includes every FAQ, workflow step, plan and app", () => {
    for (const f of FAQ_ITEMS) expect(html).toContain(escapeHtml(f.question));
    for (const s of WORKFLOW_STEPS) expect(html).toContain(escapeHtml(s.title));
    for (const p of PRICING_PLANS) expect(html).toContain(p.price);
    for (const a of PORTAL_APPS) expect(html).toContain(escapeHtml(a.title));
  });

  it("leads with the quotable definition and states the monthly slot cap", () => {
    expect(html).toContain(escapeHtml(SITE.definition));
    expect(html).toContain(`每月限收 ${SITE.monthlySlots} 組`);
  });
});

describe("head meta", () => {
  it("uses the single canonical URL everywhere", () => {
    const head = buildHeadMeta();
    expect(head).toContain(`<link rel="canonical" href="${SITE.url}" />`);
    expect(head).toContain(`content="${SITE.url}"`);
    expect(head).toContain(`${SITE.url}llms-full.txt`);
  });
});

describe("llms.txt", () => {
  it("has the title, definition, every app, all FAQ and an English section", () => {
    const txt = buildLlmsTxt();
    expect(txt.startsWith(`# ${SITE.name}`)).toBe(true);
    expect(txt).toContain(`> ${SITE.definition}`);
    for (const a of PORTAL_APPS) {
      expect(txt).toContain(a.name);
      expect(txt).toContain(a.summaryEn);
    }
    for (const f of FAQ_ITEMS) expect(txt).toContain(f.question);
    expect(txt).toContain("## In English");
    expect(txt).toContain("NT$38,000 per month");
  });

  it("full version adds the workflow and highlights", () => {
    const full = buildLlmsFullTxt();
    for (const s of WORKFLOW_STEPS) expect(full).toContain(s.title);
    for (const a of PORTAL_APPS)
      for (const h of a.highlights) expect(full).toContain(h.lead);
  });
});

describe("robots.txt and sitemap.xml", () => {
  it("welcomes every listed crawler and points to the sitemap", () => {
    const robots = buildRobotsTxt();
    for (const bot of ALLOWED_BOTS)
      expect(robots).toContain(`User-agent: ${bot}`);
    expect(robots).toContain(`Sitemap: ${SITE.url}sitemap.xml`);
  });

  it("stamps lastmod and lists preview images", () => {
    const xml = buildSitemapXml(ctx);
    expect(xml).toContain("<lastmod>2026-12-17</lastmod>");
    for (const a of PORTAL_APPS)
      expect(xml).toContain(new URL(a.previewImage, SITE.url).href);
  });
});

describe("case-study pages", () => {
  const app: PortalApp = {
    ...PORTAL_APPS[0],
    caseStudy: {
      problem: "問題 <b>",
      approach: ["做法一"],
      stack: ["Vue"],
      outcome: ["成果一"],
    },
  };

  it("renders a canonical, escaped page with breadcrumb structured data", () => {
    const page = buildCasePage(app, ctx);
    const url = `${SITE.url}cases/${app.id}/`;
    expect(page).toContain(`<link rel="canonical" href="${url}" />`);
    expect(page).toContain("問題 &lt;b&gt;");
    expect(page).toContain('"BreadcrumbList"');
    expect(page).toContain("做法一");
  });

  it("refuses an app without a case study", () => {
    expect(() => buildCasePage(PORTAL_APPS[0], ctx)).toThrow();
  });
});
