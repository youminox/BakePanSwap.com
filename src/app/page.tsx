import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PanSwapCalculator from "@/components/PanSwapCalculator";
import SplitHeading from "@/components/SplitHeading";
import { JsonLd } from "@/components/Breadcrumbs";
import { CLUSTERS } from "@/lib/clusters";
import {
  SITE_URL,
  articleUrl,
  getFeaturedInformational,
  getFeaturedTransactionalWithImages,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "BakePanSwap.com — Baking Pan Conversion Calculator & Bakeware Guides",
  description:
    "Convert any baking recipe from a 9-inch round pan to a 9x13 rectangular pan or two smaller portion pans. Compare pan surface area, batter depth, and aluminum vs. glass vs. silicone bakeware.",
  alternates: { canonical: `${SITE_URL}/` },
};

const HOME_FAQS = [
  {
    q: "How do I convert a 9-inch round cake recipe to a 9x13 rectangular pan?",
    a: "A 9-inch round pan has 63.6 sq in of surface area, while a 9x13-inch rectangular pan has 117 sq in. To keep the exact same batter height, multiply your recipe ingredients by 1.84x (or double the recipe and bake 4–6 minutes longer). If you use a single 1x batch without scaling, the cake will be roughly half as thick and finish 8–12 minutes sooner.",
  },
  {
    q: "Can I split one 9-inch round recipe into two smaller 6-inch round pans?",
    a: "Yes. Two 6-inch round pans total 56.5 sq in (89% of a single 9-inch round's 63.6 sq in). Divide the original 1x batter evenly between the two 6-inch pans for slightly taller mini cakes, and start checking for doneness 4–6 minutes earlier than the 9-inch recipe states.",
  },
  {
    q: "How do aluminum, glass, and silicone pans change baking temperature and time?",
    a: "Light anodized aluminum conducts heat rapidly and evenly, serving as the standard baseline. Borosilicate glass retains radiant heat longer, so lower your oven by 25°F (15°C) to prevent over-browned edges. Food-grade silicone insulates edges and slows browning, often needing 3–5 extra minutes on a preheated metal sheet pan.",
  },
  {
    q: "Why does batter depth matter more than pan volume alone?",
    a: "Two pans can hold the same total cups of batter, yet bake completely differently if one is wide and shallow and the other is narrow and deep. Matching surface area preserves original batter height, keeping crumb tenderness, rise, and bake time predictable.",
  },
];

export default function HomePage() {
  const featuredTransactional = getFeaturedTransactionalWithImages(6);
  const featuredInformational = getFeaturedInformational(6);

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "BakePanSwap Pan Conversion Calculator",
    url: `${SITE_URL}/`,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "All",
    description:
      "Calculate baking pan surface area, batter depth, and ingredient scaling multipliers when swapping round, square, rectangular, bundt, and portion pans.",
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <JsonLd data={webAppJsonLd} />
      <JsonLd data={faqJsonLd} />

      {/* 1. HERO + INTERACTIVE CALCULATOR */}
      <section id="calculator" className="hero py-14 sm:py-20">
        <div className="hero-aurora" />
        <div className="hero-grid" />
        <div className="wrap relative space-y-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#f3be6d]">
              Precision Bakeware Geometry · 100% Free Tool
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
              Swap Any Baking Pan{" "}
              <span className="text-[#f3be6d]">Without Guessing Batter Height.</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base text-white/80 sm:text-lg">
              Have a recipe for a 9-inch round pan but want to bake in a 9x13 rectangular dish or
              split into two smaller portions? Compare surface area, pan depth, and material heat
              transfer in seconds.
            </p>
          </div>

          <PanSwapCalculator />
        </div>
      </section>

      {/* 2. SCROLL STORY: HOW PAN GEOMETRY WORKS */}
      <section className="wrap py-16 sm:py-20">
        <div className="max-w-2xl">
          <span className="eyebrow" data-reveal>
            The Physics of Pan Swaps
          </span>
          <SplitHeading
            text="Why Surface Area & Depth Control Every Bake"
            className="section-title mt-3"
          />
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Measure Footprint Area",
              body: "A 9-inch round pan covers 63.6 sq in. Swapping to an 8x8 square (64 sq in) keeps batter height identical, while a 9x13 (117 sq in) spreads the same batter 46% thinner.",
            },
            {
              step: "02",
              title: "Preserve Batter Height",
              body: "Keeping batter depth within ±10% of the original recipe prevents sunken centers, dry edges, or overflow over 2-inch cake pan rims.",
            },
            {
              step: "03",
              title: "Adjust for Pan Material",
              body: "Anodized aluminum heats fast and evenly; borosilicate glass holds radiant heat (-25°F rule); food-grade silicone insulates outer crusts (+3 to 5 minutes).",
            },
          ].map((item) => (
            <div key={item.step} className="card spot p-6" data-reveal>
              <span className="font-display text-3xl font-extrabold text-[#c85a32]">
                {item.step}
              </span>
              <h3 className="mt-3 font-display text-xl font-extrabold text-[#1e1612]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#66584f]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. MATERIAL COMPARISON: ALUMINUM VS GLASS VS SILICONE */}
      <section className="border-y border-[#e5d8ca] bg-[#fcf8f3] py-16 sm:py-20">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow" data-reveal>
                Material Science
              </span>
              <SplitHeading
                text="Aluminum vs. Glass vs. Silicone"
                className="section-title mt-2"
              />
            </div>
            <Link href="/material-comparisons/" className="btn btn-ghost text-sm">
              Explore Material Guides →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                tag: "Fastest Heat Transfer",
                name: "Anodized Aluminum",
                temp: "0°F (Recipe Baseline)",
                points: [
                  "Crisp, straight cake walls for clean layer stacking",
                  "Heats and cools rapidly to stop carryover baking",
                  "Best for sponge cakes, chiffons, and birthday layers",
                ],
              },
              {
                tag: "High Heat Retention",
                name: "Borosilicate Glass",
                temp: "-25°F (-15°C) Adjustment",
                points: [
                  "Clear walls let you inspect bottom browning visually",
                  "Stays hot out of the oven for warm fruit cobblers",
                  "Best for brownies, bar cookies, and savory bakes",
                ],
              },
              {
                tag: "Zero-Stick Flexibility",
                name: "Platinum Silicone",
                temp: "+3 to +5 Min Bake Time",
                points: [
                  "Peels away cleanly from delicate mousses & cheesecakes",
                  "Insulates edges for softer, lighter-colored crusts",
                  "Always support on a rigid metal sheet pan before filling",
                ],
              },
            ].map((mat) => (
              <div key={mat.name} className="card spot p-6" data-reveal>
                <span className="inline-block rounded-full bg-[#f3be6d]/35 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9e3f1d]">
                  {mat.tag}
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-[#1e1612]">
                  {mat.name}
                </h3>
                <p className="mt-1 text-sm font-bold text-[#3b7a57]">{mat.temp}</p>
                <ul className="mt-4 space-y-2 text-sm text-[#66584f]">
                  {mat.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c85a32]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED TRANSACTIONAL GUIDES WITH PHOTOS */}
      {featuredTransactional.length > 0 && (
        <section className="wrap py-16 sm:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow" data-reveal>
                Tested Bakeware Reviews
              </span>
              <SplitHeading
                text="Top-Rated Pans for Exact Conversions"
                className="section-title mt-2"
              />
            </div>
            <Link href="/round-cake-pans/" className="btn btn-ghost text-sm">
              Browse All Reviews →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTransactional.map((art) => (
              <Link
                key={art.slug}
                href={articleUrl(art.cluster, art.slug)}
                className="card spot group overflow-hidden no-underline"
                data-reveal
              >
                {art.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[#f4ebe1]">
                    <Image
                      src={art.image.src}
                      alt={art.image.alt}
                      width={art.image.width}
                      height={art.image.height}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9e3f1d]">
                    Buying Guide · {art.wordCount} words
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#1e1612] group-hover:text-[#c85a32]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#66584f]">{art.metaDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 5. FEATURED INFORMATIONAL GUIDES (TEXT-ONLY EDITORIAL CARDS) */}
      {featuredInformational.length > 0 && (
        <section className="border-t border-[#e5d8ca] bg-[#fcf8f3] py-16 sm:py-20">
          <div className="wrap">
            <span className="eyebrow" data-reveal>
              Conversion Math &amp; Troubleshooting
            </span>
            <SplitHeading
              text="Step-by-Step Pan Conversion Guides"
              className="section-title mt-2"
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {featuredInformational.map((art) => (
                <Link
                  key={art.slug}
                  href={articleUrl(art.cluster, art.slug)}
                  className="card p-5 no-underline"
                  data-reveal
                >
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#3b7a57]">
                    Technical Guide · {art.wordCount} words
                  </span>
                  <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#1e1612]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-[#66584f]">{art.metaDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. 10 SEO CLUSTERS DIRECTORY */}
      <section id="clusters" className="wrap py-16 sm:py-20">
        <span className="eyebrow" data-reveal>
          Explore by Pan Category
        </span>
        <SplitHeading text="10 Complete Bakeware Clusters" className="section-title mt-2" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              className="card spot p-5 no-underline"
              data-reveal
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#9e3f1d]">
                {c.eyebrow}
              </span>
              <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#1e1612]">
                {c.name}
              </h3>
              <p className="mt-2 text-sm text-[#66584f]">{c.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="wrap pb-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <span className="eyebrow" data-reveal>
              Quick Answers
            </span>
            <SplitHeading text="Pan Swap FAQs" className="section-title mt-2" />
            <p className="mt-3 text-sm text-[#66584f]">
              Need a custom conversion? Ask our online Baking Pan Assistant in the bottom-right
              corner anytime.
            </p>
          </div>
          <div className="space-y-3">
            {HOME_FAQS.map((f) => (
              <details key={f.q} className="card card-static group p-5 open:border-[#c85a32]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-bold text-[#1e1612]">
                  {f.q}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#fcf8f3] text-[#9e3f1d] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-[#66584f]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
