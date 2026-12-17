import { execSync } from "child_process";
import type { Plugin } from "vite";
import {
  appsWithCaseStudy,
  buildCasePage,
  buildHeadMeta,
  buildJsonLdScript,
  buildLlmsFullTxt,
  buildLlmsTxt,
  buildPrerenderHtml,
  buildRobotsTxt,
  buildSitemapXml,
  casePath,
} from "./generate";
import type { SeoContext } from "./generate";

/** Date of the last commit (content change), falling back to today. */
function lastCommitDate(): string {
  try {
    const out = execSync("git log -1 --format=%cs", {
      stdio: ["ignore", "pipe", "ignore"],
    })
      .toString()
      .trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(out)) return out;
  } catch {
    /* not a git checkout */
  }
  return new Date().toISOString().slice(0, 10);
}

const MARKERS = {
  head: "<!-- seo:head -->",
  jsonld: "<!-- seo:jsonld -->",
  prerender: "<!-- seo:prerender -->",
};

/** Files emitted next to index.html, keyed by path relative to the site root. */
function siteFiles(ctx: SeoContext): Record<string, string> {
  const files: Record<string, string> = {
    "llms.txt": buildLlmsTxt(),
    "llms-full.txt": buildLlmsFullTxt(),
    "robots.txt": buildRobotsTxt(),
    "sitemap.xml": buildSitemapXml(ctx),
  };
  for (const app of appsWithCaseStudy()) {
    files[`${casePath(app)}index.html`] = buildCasePage(app, ctx);
  }
  return files;
}

const CONTENT_TYPES: Record<string, string> = {
  txt: "text/plain; charset=utf-8",
  xml: "application/xml; charset=utf-8",
  html: "text/html; charset=utf-8",
};

export default function seoPlugin(): Plugin {
  const ctx: SeoContext = { lastmod: lastCommitDate() };

  return {
    name: "whoami-seo",

    transformIndexHtml(html) {
      for (const [key, marker] of Object.entries(MARKERS)) {
        if (!html.includes(marker)) {
          throw new Error(
            `[whoami-seo] index.html is missing ${marker} (${key})`
          );
        }
      }
      return html
        .replace(MARKERS.head, buildHeadMeta())
        .replace(MARKERS.jsonld, buildJsonLdScript(ctx))
        .replace(MARKERS.prerender, buildPrerenderHtml());
    },

    generateBundle() {
      for (const [fileName, source] of Object.entries(siteFiles(ctx))) {
        this.emitFile({ type: "asset", fileName, source });
      }
    },

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url || "").split("?")[0].replace(/^\/+/, "");
        const files = siteFiles(ctx);
        const key = files[path] !== undefined ? path : `${path}index.html`;
        const body = files[key];
        if (body === undefined || key === "index.html") return next();
        res.setHeader(
          "Content-Type",
          CONTENT_TYPES[key.split(".").pop() || "txt"]
        );
        res.end(body);
      });
    },
  };
}
