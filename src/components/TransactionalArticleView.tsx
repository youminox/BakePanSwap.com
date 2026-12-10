"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import AmazonComparisonTable from "./AmazonComparisonTable";
import AmazonProductCard from "./AmazonProductCard";
import { buildAmazonUrl, detectUserAmazonRegion, getAmazonRecommendationsForArticle, type AmazonStoreRegion } from "@/lib/amazon";
import { getClusterMeta } from "@/lib/clusters";
import { SITE_URL, articleUrl, type GeneratedArticle, type SeoPlanItem } from "@/lib/constants";

export default function TransactionalArticleView({
  article,
  relatedItems,
}: {
  article: GeneratedArticle;
  relatedItems: SeoPlanItem[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const clusterMeta = getClusterMeta(article.cluster);
  const canonicalUrl = `${SITE_URL}${articleUrl(article.cluster, article.slug)}`;
  const fallbackCards = getAmazonRecommendationsForArticle(
    article.cluster,
    article.amazonProductFocus,
    article.title
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    image: article.image ? `${SITE_URL}${article.image.src}` : undefined,
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Organization", name: "BakePanSwap.com Testing Kitchen" },
    publisher: { "@type": "Organization", name: "BakePanSwap.com" },
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: (article.products || []).map((p, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: p.name,
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <article className="wrap py-10 sm:py-14">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={itemListJsonLd} />
      <JsonLd data={faqJsonLd} />

      <div className="mx-auto max-w-4xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: clusterMeta?.shortName || article.cluster, href: `/${article.cluster}/` },
            { label: article.title },
          ]}
        />

        <header className="grid gap-8 rounded-3xl border border-[#e5d8ca] bg-gradient-to-br from-[#fcf8f3] to-white p-6 sm:p-9 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <span className="eyebrow">{clusterMeta?.eyebrow || "Tested Bakeware Picks"}</span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1e1612] sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-3 text-base text-[#66584f]">{article.metaDescription}</p>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-[#66584f]">
              <span>Updated {article.updatedAt}</span>
              <span>·</span>
              <span>{article.wordCount} words</span>
              <span>·</span>
              <span>Affiliate-Supported Review</span>
            </div>
          </div>

          {article.image && (
            <div className="overflow-hidden rounded-2xl border border-[#e5d8ca] bg-[#f4ebe1] shadow-md">
              <Image
                src={article.image.src}
                alt={article.image.alt}
                width={article.image.width}
                height={article.image.height}
                priority
                className="h-auto w-full object-cover"
              />
            </div>
          )}
        </header>

        <AmazonComparisonTable table={article.comparisonTable} products={article.products} />

        {article.sections.map((sec, idx) => (
          <section key={sec.heading} className="my-8 space-y-4 text-[16.5px] leading-relaxed text-[#2c221d]">
            <h2 className="font-display text-2xl font-extrabold text-[#1e1612]">{sec.heading}</h2>
            {sec.paragraphs.map((p, pIdx) => (
              <p key={pIdx}>{p}</p>
            ))}
            {idx === 0 && fallbackCards[0] && <AmazonProductCard product={fallbackCards[0]} compact />}
          </section>
        ))}

        {article.products && article.products.length > 0 && (
          <section className="my-10 space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#1e1612] sm:text-3xl">
              In-Depth Product Reviews
            </h2>
            {article.products.map((prod, idx) => {
              const url = buildAmazonUrl(prod, region);
              return (
                <div
                  key={prod.name}
                  className="card card-static border-[#d6c3b0] bg-white p-6 sm:p-7"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#e5d8ca] pb-4">
                    <div>
                      <span className="inline-block rounded-full bg-[#f3be6d]/35 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9e3f1d]">
                        #{idx + 1} · {prod.badge}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-extrabold text-[#1e1612] sm:text-2xl">
                        {prod.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#66584f]">
                        Best for: {prod.bestFor}
                      </p>
                    </div>
                    <a
                      href={url}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="btn btn-primary shine !px-5 !py-2.5 text-sm"
                    >
                      Check Price on {region === "ES" ? "Amazon.es" : "Amazon.com"}
                    </a>
                  </div>

                  <p className="mt-4 text-[15.5px] leading-relaxed text-[#2c221d]">{prod.summary}</p>

                  {prod.specs.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {prod.specs.map((sp) => (
                        <span
                          key={sp}
                          className="rounded-lg border border-[#e5d8ca] bg-[#fcf8f3] px-3 py-1 text-xs font-semibold text-[#1e1612]"
                        >
                          {sp}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl bg-[#f1f8f4] p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#265c3f]">
                        Pros
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm text-[#1e1612]">
                        {prod.pros.map((pro) => (
                          <li key={pro}>+ {pro}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl bg-[#fdf3f0] p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#9e3f1d]">
                        Cons
                      </p>
                      <ul className="mt-2 space-y-1.5 text-sm text-[#1e1612]">
                        {prod.cons.map((con) => (
                          <li key={con}>− {con}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {article.buyingGuide && (
          <section className="my-10 rounded-3xl border border-[#e5d8ca] bg-[#fcf8f3] p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-[#1e1612]">
              {article.buyingGuide.heading}
            </h2>
            <div className="mt-4 space-y-4 text-[15.5px] leading-relaxed text-[#2c221d]">
              {article.buyingGuide.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        )}

        <section className="my-10">
          <h2 className="font-display text-2xl font-extrabold text-[#1e1612]">
            Buyer&apos;s Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {article.faqs.map((faq) => (
              <details key={faq.q} className="card card-static group p-5 open:border-[#c85a32]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#1e1612]">
                  {faq.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#fcf8f3] text-[#9e3f1d] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#66584f]">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {relatedItems.length > 0 && (
          <section className="mt-12 border-t border-[#e5d8ca] pt-8">
            <h2 className="font-display text-xl font-extrabold text-[#1e1612]">
              More in {clusterMeta?.shortName || article.cluster}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {relatedItems.map((rel) => (
                <Link
                  key={rel.slug}
                  href={articleUrl(rel.cluster, rel.slug)}
                  className="card p-4 no-underline"
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9e3f1d]">
                    {rel.type === "transactional" ? "Buying Guide" : "How-To Guide"}
                  </span>
                  <p className="mt-1 font-display text-base font-bold text-[#1e1612]">
                    {rel.title}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
