import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_LOCATION, SITE_URL } from "@/lib/content";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: {
    absolute:
      "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of BakePanSwap.com",
  },
  description:
    "Official ownership, editorial responsibility, business background, and direct contact page for bakepanswap.com — owned and directed by CARLOS EDEN LINGAN BORJA (Charlie Lingan).",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: PAGE_URL,
    title:
      "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of BakePanSwap.com",
    description:
      "Transparent ownership, editorial standards, and official contact details for BakePanSwap.com.",
  },
};

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: PAGE_URL,
  name: "Carlos Eden Lingan Borja (Charlie Lingan) — Owner of BakePanSwap.com",
  inLanguage: "en",
  mainEntity: {
    "@type": "Person",
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Legal Owner & Editorial Director of BakePanSwap.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lima",
      addressCountry: "PE",
    },
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      {/* Compact warm-espresso editorial banner (Layout Variant 2) */}
      <section className="relative overflow-hidden border-b border-[#e5d8ca] bg-[#1e1612] py-12 text-white sm:py-16">
        <div className="pointer-events-none absolute -top-24 left-1/4 h-72 w-[32rem] -translate-x-1/2 rounded-full bg-[#c85a32]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 h-64 w-80 rounded-full bg-[#e29f46]/20 blur-3xl" />

        <div className="wrap relative">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-white/65"
          >
            <Link href="/" className="hover:text-[#f3be6d]">
              Home
            </Link>
            <span aria-hidden>/</span>
            <span className="font-semibold text-white">
              Carlos Eden Lingan Borja
            </span>
          </nav>

          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#f3be6d]">
                Official Ownership · Editorial Direction · E-E-A-T
              </span>
              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                CARLOS EDEN LINGAN BORJA
              </h1>
              <p className="mt-3 text-base leading-relaxed text-white/80 sm:text-lg">
                Better known as{" "}
                <strong className="text-white">Charlie Lingan</strong> —
                founder, legal owner, and editorial director responsible for{" "}
                <strong className="text-[#f3be6d]">bakepanswap.com</strong>.
              </p>
            </div>
            <div className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl border border-white/20 bg-gradient-to-br from-[#c85a32] to-[#e29f46] font-display text-2xl font-extrabold text-white shadow-xl">
              CL
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric two-column editorial layout (Variant 2) */}
      <section className="wrap py-12 sm:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1.35fr_0.85fr]">
          {/* Primary editorial column */}
          <div className="space-y-8">
            <article className="rounded-3xl border border-[#e5d8ca] bg-white p-7 shadow-xs sm:p-9">
              <span className="eyebrow text-[#9e3f1d]">
                Identity &amp; Accountability
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#1e1612] sm:text-3xl">
                Legal ownership and editorial oversight
              </h2>
              <div className="mt-4 space-y-4 text-[1.02rem] leading-relaxed text-[#2c221d]">
                <p>
                  <strong>bakepanswap.com</strong> is owned and published by{" "}
                  <strong>
                    CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
                  </strong>
                  . As the founder, legal owner, and editorial director, I am
                  directly accountable for the site&apos;s pan-conversion math,
                  bakeware guides, accuracy reviews, and commercial disclosures.
                </p>
                <p>
                  This ownership page provides clear public attribution for home
                  bakers, partners, and advertising networks. Every guide,
                  interactive calculator, and monetization disclosure on{" "}
                  <strong>BakePanSwap.com</strong> is structured to align with{" "}
                  <strong>Google AdSense</strong> program policies, the{" "}
                  <strong>Amazon Associates Operating Agreement</strong>, and
                  Google&apos;s <strong>E-E-A-T</strong> (Experience,
                  Expertise, Authoritativeness, and Trustworthiness) guidelines.
                </p>
              </div>
            </article>

            <article className="rounded-3xl border border-[#e5d8ca] bg-[#fcf8f3] p-7 sm:p-9">
              <span className="eyebrow text-[#9e3f1d]">
                Purpose Behind the Project
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#1e1612] sm:text-3xl">
                Why we built BakePanSwap.com
              </h2>
              <div className="mt-4 space-y-4 text-[1.02rem] leading-relaxed text-[#2c221d]">
                <p>
                  Every home baker runs into the same frustrating moment: a
                  recipe calls for two 9-inch round tins, a 9×13 rectangular
                  pan, or a 10-cup bundt pan, yet the pans sitting in your
                  cabinet are a completely different size or shape. Guessing the
                  conversion often leads to overflowing rims, dense underbaked
                  centers, or over-browned edges.
                </p>
                <p>
                  We built <strong>bakepanswap.com</strong> to replace kitchen
                  guesswork with dependable pan geometry. Our calculators and
                  step-by-step guides compare surface area, fill volume, batter
                  height, and heat-transfer behavior across aluminum, dark
                  nonstick, glass, ceramic, and silicone pans—giving you clear
                  scaling factors and realistic baking-time adjustments that
                  save ingredients, oven time, and money.
                </p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#e5d8ca] bg-white p-4">
                  <p className="font-display text-sm font-bold text-[#1e1612]">
                    Exact Pan Geometry
                  </p>
                  <p className="mt-1 text-xs text-[#66584f]">
                    Surface area, depth ratios, and fill limits across round,
                    square, sheet, bundt, and loaf pans.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#e5d8ca] bg-white p-4">
                  <p className="font-display text-sm font-bold text-[#1e1612]">
                    Batter Height &amp; Time
                  </p>
                  <p className="mt-1 text-xs text-[#66584f]">
                    Practical temperature and time adjustments when batter gets
                    deeper or shallower.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#e5d8ca] bg-white p-4">
                  <p className="font-display text-sm font-bold text-[#1e1612]">
                    Honest Bakeware Notes
                  </p>
                  <p className="mt-1 text-xs text-[#66584f]">
                    Material pros, trade-offs, and thermal differences explained
                    plainly before you buy.
                  </p>
                </div>
              </div>
            </article>

            <article className="rounded-3xl border border-[#c85a32]/30 bg-gradient-to-br from-[#f4ebe1]/80 via-white to-white p-7 sm:p-9">
              <span className="eyebrow text-[#9e3f1d]">Founder&apos;s Hub</span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#1e1612]">
                More about the publisher behind BakePanSwap
              </h2>
              <p className="mt-3 text-[1.02rem] leading-relaxed text-[#2c221d]">
                Beyond building practical baking calculators and utility-first
                consumer websites, I document my wider digital projects,
                editorial work, and entrepreneurial background on my personal
                portal—feel free to{" "}
                <a
                  href="https://charlielingan.com"
                  className="font-bold text-[#9e3f1d] underline decoration-[#c85a32]/45 underline-offset-4 hover:text-[#c85a32]"
                >
                  learn more about Charlie Lingan
                </a>{" "}
                for additional context on my publications and independent web
                ventures.
              </p>
            </article>
          </div>

          {/* Sticky sidebar column */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-3xl border border-[#e5d8ca] bg-white shadow-xs">
              <div className="bg-gradient-to-r from-[#1e1612] via-[#2b1e17] to-[#9e3f1d] px-6 py-5 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-[#f3be6d]">
                  Business Trajectory
                </p>
                <h2 className="mt-1 font-display text-xl font-extrabold text-white">
                  Digital entrepreneur &amp; brand builder
                </h2>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-[#66584f]">
                  Charlie Lingan is a digital entrepreneur focused on building
                  lasting consumer brands, specialized web tools, and
                  trustworthy editorial properties. Key brand references across
                  his business trajectory include:
                </p>
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li className="flex items-center justify-between rounded-xl border border-[#e5d8ca] bg-[#fcf8f3] px-4 py-2.5">
                    <span className="font-display font-bold text-[#1e1612]">
                      You Minox
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#9e3f1d]">
                      Established brand
                    </span>
                  </li>
                  <li className="flex items-center justify-between rounded-xl border border-[#e5d8ca] bg-[#fcf8f3] px-4 py-2.5">
                    <span className="font-display font-bold text-[#1e1612]">
                      Venzzio
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#9e3f1d]">
                      Established brand
                    </span>
                  </li>
                  <li className="flex items-center justify-between rounded-xl border border-[#e5d8ca] bg-[#fcf8f3] px-4 py-2.5">
                    <span className="font-display font-bold text-[#1e1612]">
                      Proflimsa
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#9e3f1d]">
                      Business reference
                    </span>
                  </li>
                </ul>
                <p className="mt-4 text-xs text-[#66584f]">
                  Publisher domicile:{" "}
                  <strong className="text-[#1e1612]">{LEGAL_LOCATION}</strong>.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-[#e5d8ca] bg-white p-6 shadow-xs">
              <p className="text-xs font-bold uppercase tracking-wider text-[#9e3f1d]">
                Direct Official Contact
              </p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-[#1e1612]">
                Get in touch directly
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#66584f]">
                Have a question about a pan conversion, a bakeware specification
                to verify, an editorial correction, or a business inquiry? Reach
                out directly via email:
              </p>
              <a
                href="mailto:info@charlielingan.com"
                className="btn btn-primary mt-4 w-full text-sm"
              >
                info@charlielingan.com
              </a>
              <p className="mt-3 text-xs text-[#66584f]">
                All reader questions, feedback, and legal or partnership notices
                are reviewed directly by the site owner.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e5d8ca] bg-[#fcf8f3] p-5 text-xs text-[#66584f]">
              <p className="font-display font-bold text-[#1e1612]">
                Site Transparency &amp; Policies
              </p>
              <ul className="mt-2.5 space-y-1.5">
                <li>
                  <Link
                    href="/legal-notice/"
                    className="font-semibold text-[#9e3f1d] hover:underline"
                  >
                    Legal Notice &amp; Contact →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/affiliate-disclosure/"
                    className="font-semibold text-[#9e3f1d] hover:underline"
                  >
                    Amazon Affiliate Disclosure →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy-policy/"
                    className="font-semibold text-[#9e3f1d] hover:underline"
                  >
                    Privacy Policy →
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms-of-service/"
                    className="font-semibold text-[#9e3f1d] hover:underline"
                  >
                    Terms of Service →
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
