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

export function articleUrl(cluster: string, slug: string): string {
  return `/${cluster}/${slug}/`;
}
