import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InformationalArticleView from "@/components/InformationalArticleView";
import TransactionalArticleView from "@/components/TransactionalArticleView";
import {
  SITE_URL,
  articleUrl,
  getArticleBySlug,
  getArticlesInCluster,
  getCompletedPlanItems,
} from "@/lib/content";

export const dynamicParams = true;

export async function generateStaticParams() {
  const completed = getCompletedPlanItems();
  // Pre-render up to 200 priority pages at build time; remaining completed pages render dynamically via ISR/SSR for fast builds
  return completed.slice(0, 200).map((item) => ({
    cluster: item.cluster,
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}): Promise<Metadata> {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(cluster, slug);
  if (!article) return {};

  const canonical = `${SITE_URL}${articleUrl(article.cluster, article.slug)}`;
  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: article.title,
      description: article.metaDescription,
      images: article.image
        ? [{ url: `${SITE_URL}${article.image.src}`, width: article.image.width, height: article.image.height, alt: article.image.alt }]
        : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ cluster: string; slug: string }>;
}) {
  const { cluster, slug } = await params;
  const article = getArticleBySlug(cluster, slug);
  if (!article) notFound();

  const clusterItems = getArticlesInCluster(cluster);
  const relatedItems = clusterItems
    .filter((i) => i.slug !== slug)
    .slice(0, 4);
  const targetTransactional =
    clusterItems.find((i) => i.slug === article.targetTransactionalSlug) || null;

  if (article.type === "transactional") {
    return <TransactionalArticleView article={article} relatedItems={relatedItems} />;
  }

  return (
    <InformationalArticleView
      article={article}
      relatedItems={relatedItems}
      targetTransactional={targetTransactional}
    />
  );
}
