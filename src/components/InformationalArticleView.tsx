import Link from "next/link";
import Breadcrumbs, { JsonLd } from "./Breadcrumbs";
import AmazonProductCard from "./AmazonProductCard";
import { getAmazonRecommendationsForArticle } from "@/lib/amazon";
import { getClusterMeta } from "@/lib/clusters";
import { SITE_URL, articleUrl, type GeneratedArticle, type SeoPlanItem } from "@/lib/content";

export default function InformationalArticleView({
  article,
  relatedItems,
  targetTransactional,
}: {
  article: GeneratedArticle;
  relatedItems: SeoPlanItem[];
  targetTransactional: SeoPlanItem | null;
}) {
  const clusterMeta = getClusterMeta(article.cluster);
  const canonicalUrl = `${SITE_URL}${articleUrl(article.cluster, article.slug)}`;
  const amazonPicks = getAmazonRecommendationsForArticle(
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
    mainEntityOfPage: canonicalUrl,
    author: { "@type": "Organization", name: "BakePanSwap.com Editorial Lab" },
    publisher: { "@type": "Organization", name: "BakePanSwap.com" },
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

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterMeta?.shortName || article.cluster,
        item: `${SITE_URL}/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  return (
    <article className="wrap py-10 sm:py-14">
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <div className="mx-auto max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: clusterMeta?.shortName || article.cluster, href: `/${article.cluster}/` },
            { label: article.title },
          ]}
        />

        <header className="rounded-3xl border border-[#e5d8ca] bg-gradient-to-br from-[#fcf8f3] to-white p-6 sm:p-9">
          <span className="eyebrow">{clusterMeta?.eyebrow || "Baking Conversion Guide"}</span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1e1612] sm:text-4xl">
            {article.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs font-medium text-[#66584f]">
            <span>Updated {article.updatedAt}</span>
            <span>·</span>
            <span>{article.wordCount} words</span>
            <span>·</span>
            <span>Technical Pan Guide</span>
          </div>

          {article.directAnswer && (
            <div className="mt-6 rounded-2xl border-l-4 border-[#c85a32] bg-white p-4 shadow-sm sm:p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#9e3f1d]">
                Quick Answer
              </p>
              <p className="mt-1.5 text-base font-medium leading-relaxed text-[#1e1612]">
                {article.directAnswer}
              </p>
            </div>
          )}
        </header>

        <div className="mt-8 space-y-8 text-[16.5px] leading-relaxed text-[#1e1612]">
          {article.sections.map((sec, idx) => (
            <section key={sec.heading} className="space-y-4">
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-[#1e1612]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[#2c221d]">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2 rounded-2xl border border-[#e5d8ca] bg-[#fcf8f3] p-5 text-[15px]">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c85a32]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.table && sec.table.rows.length > 0 && (
                <div className="overflow-x-auto rounded-2xl border border-[#e5d8ca] bg-white">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-[#e5d8ca] bg-[#fcf8f3] text-xs font-bold uppercase tracking-wider text-[#66584f]">
                        {sec.table.headers.map((h) => (
                          <th key={h} className="px-4 py-3">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e5d8ca]/70">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-[#1e1612]" : "text-[#66584f]"}`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {idx === 1 && amazonPicks[0] && <AmazonProductCard product={amazonPicks[0]} />}
            </section>
          ))}
        </div>

        {targetTransactional && (
          <section className="mt-10 rounded-3xl border border-[#d6c3b0] bg-[#1e1612] p-6 text-white sm:p-7">
            <p className="text-xs font-bold uppercase tracking-wider text-[#f3be6d]">
              Recommended Equipment Buying Guide
            </p>
            <h2 className="mt-1.5 font-display text-xl font-extrabold sm:text-2xl">
              {targetTransactional.title}
            </h2>
            <p className="mt-2 text-sm text-white/80">
              Ready to upgrade your bakeware for this exact conversion? Compare our top-tested pans
              with side-by-side depth, heat conductivity, and Amazon pricing.
            </p>
            <Link
              href={articleUrl(targetTransactional.cluster, targetTransactional.slug)}
              className="btn btn-amber mt-4 text-sm"
            >
              Read Full Pan Buying Guide →
            </Link>
          </section>
        )}

        <section className="mt-12">
          <h2 className="font-display text-2xl font-extrabold text-[#1e1612]">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {article.faqs.map((faq) => (
              <details
                key={faq.q}
                className="card card-static group p-5 open:border-[#c85a32]"
              >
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
              Related Guides in {clusterMeta?.shortName || article.cluster}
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
