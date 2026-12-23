import fs from "node:fs";
import path from "node:path";

export const SITE_URL = "https://bakepanswap.com";
export const SITE_NAME = "BakePanSwap.com";
export const LEGAL_OWNER = "CARLOS EDEN LINGAN BORJA";
export const LEGAL_LOCATION = "Lima, Peru";
export const LEGAL_EMAIL = "info@charlielingan.com";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export interface SeoPlanItem {
  id: string;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  searchIntentSummary: string;
  title: string;
  targetTransactionalSlug: string;
  amazonProductFocus: string;
  targetWords: string;
  minWords: number;
  requiresImage: boolean;
  uniqueVisualBrief: string | null;
  status: "pending" | "completed";
}

export interface ProductReviewEntry {
  name: string;
  badge: string;
  bestFor: string;
  specs: string[];
  summary: string;
  pros: string[];
  cons: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface ArticleFAQ {
  q: string;
  a: string;
}

export interface GeneratedArticle {
  id: string;
  type: "transactional" | "informational";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  title: string;
  metaDescription: string;
  directAnswer?: string;
  publishedAt: string;
  updatedAt: string;
  wordCount: number;
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  } | null;
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  products?: ProductReviewEntry[];
  buyingGuide?: {
    heading: string;
    paragraphs: string[];
  };
  sections: ArticleSection[];
  faqs: ArticleFAQ[];
  targetTransactionalSlug: string;
  relatedSlugs: string[];
  amazonProductFocus: string;
}

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

let _planCache: SeoPlanItem[] | null = null;

export function getSeoPlan(): SeoPlanItem[] {
  if (_planCache && process.env.NODE_ENV === "production") return _planCache;
  if (!fs.existsSync(PLAN_PATH)) return [];
  const raw = fs.readFileSync(PLAN_PATH, "utf8");
  const parsed = JSON.parse(raw) as SeoPlanItem[];
  if (process.env.NODE_ENV === "production") _planCache = parsed;
  return parsed;
}

export function getCompletedPlanItems(): SeoPlanItem[] {
  return getSeoPlan().filter((item) => item.status === "completed");
}

export function getArticleBySlug(cluster: string, slug: string): GeneratedArticle | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const article = JSON.parse(fs.readFileSync(filePath, "utf8")) as GeneratedArticle;
  if (article.cluster !== cluster) return null;
  return article;
}

export function getAllCompletedArticles(): GeneratedArticle[] {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  const out: GeneratedArticle[] = [];
  for (const file of files) {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8")) as GeneratedArticle;
      out.push(data);
    } catch {
      // skip invalid json
    }
  }
  return out;
}

export function getArticlesInCluster(cluster: string, limit?: number): SeoPlanItem[] {
  const items = getCompletedPlanItems().filter((i) => i.cluster === cluster);
  return typeof limit === "number" ? items.slice(0, limit) : items;
}

export function getFeaturedTransactionalWithImages(limit = 6): GeneratedArticle[] {
  const completed = getCompletedPlanItems().filter((i) => i.type === "transactional");
  const results: GeneratedArticle[] = [];
  for (const item of completed) {
    const art = getArticleBySlug(item.cluster, item.slug);
    if (art && art.image?.src) {
      results.push(art);
      if (results.length >= limit) break;
    }
  }
  return results;
}

export function getFeaturedInformational(limit = 6): GeneratedArticle[] {
  const completed = getCompletedPlanItems().filter((i) => i.type === "informational");
  const results: GeneratedArticle[] = [];
  for (const item of completed) {
    const art = getArticleBySlug(item.cluster, item.slug);
    if (art) {
      results.push(art);
      if (results.length >= limit) break;
    }
  }
  return results;
}

export function articleUrl(cluster: string, slug: string): string {
  return `/${cluster}/${slug}/`;
}
