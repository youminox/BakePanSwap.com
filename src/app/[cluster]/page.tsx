import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Breadcrumbs, { JsonLd } from "@/components/Breadcrumbs";
import PanSwapCalculator from "@/components/PanSwapCalculator";
import { CLUSTERS, getClusterMeta } from "@/lib/clusters";
import {
  SITE_URL,
  articleUrl,
  getArticleBySlug,
  getArticlesInCluster,
} from "@/lib/content";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterMeta(cluster);
  if (!meta) return {};
  return {
    title: `${meta.name} — BakePanSwap.com`,
    description: meta.description,
    alternates: { canonical: `${SITE_URL}/${meta.slug}/` },
  };
}

export default async function ClusterPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = getClusterMeta(cluster);
  if (!meta) notFound();

  const items = getArticlesInCluster(cluster);
  const informational = items.filter((i) => i.type === "informational");
  const transactional = items.filter((i) => i.type === "transactional");

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: meta.name, item: `${SITE_URL}/${meta.slug}/` },
    ],
  };

  return (
    <div className="wrap py-10 sm:py-14">
      <JsonLd data={breadcrumbJsonLd} />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: meta.name }]} />

      <header className="rounded-3xl border border-[#e5d8ca] bg-[#fcf8f3] p-7 sm:p-10">
        <span className="eyebrow">{meta.eyebrow}</span>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#1e1612] sm:text-5xl">
          {meta.name}
        </h1>
        <p className="mt-3 max-w-3xl text-base text-[#66584f] sm:text-lg">{meta.description}</p>
      </header>

      <section className="my-10">
        <PanSwapCalculator compact />
      </section>

      {informational.length > 0 && (
        <section className="my-12">
          <h2 className="font-display text-2xl font-extrabold text-[#1e1612]">
            Conversion &amp; Technique Guides ({informational.length})
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {informational.map((item) => (
              <Link
                key={item.slug}
                href={articleUrl(item.cluster, item.slug)}
                className="card p-5 no-underline"
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#3b7a57]">
                  How-To Guide
                </span>
                <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#1e1612]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs text-[#66584f]">{item.searchIntentSummary}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {transactional.length > 0 && (
        <section className="my-12">
          <h2 className="font-display text-2xl font-extrabold text-[#1e1612]">
            Tested Bakeware Buying Guides ({transactional.length})
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((item) => {
              const full = getArticleBySlug(item.cluster, item.slug);
              return (
                <Link
                  key={item.slug}
                  href={articleUrl(item.cluster, item.slug)}
                  className="card group overflow-hidden no-underline"
                >
                  {full?.image && (
                    <div className="aspect-[3/2] w-full overflow-hidden bg-[#f4ebe1]">
                      <Image
                        src={full.image.src}
                        alt={full.image.alt}
                        width={full.image.width}
                        height={full.image.height}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#9e3f1d]">
                      Product Review
                    </span>
                    <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#1e1612] group-hover:text-[#c85a32]">
                      {item.title}
                    </h3>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
