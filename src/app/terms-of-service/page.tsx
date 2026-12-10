import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: `Terms of Service — ${SITE_NAME}`,
  description: `Terms of Service for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-6 text-[#2c221d]">
        <h1 className="font-display text-3xl font-extrabold text-[#1e1612] sm:text-4xl">
          Terms of Service
        </h1>
        <p className="text-sm text-[#66584f]">Last updated: December 9, 2026</p>
        <p>
          By accessing <strong>{SITE_NAME}</strong>, operated by <strong>{LEGAL_OWNER}</strong> (
          {LEGAL_LOCATION}), you agree to the terms outlined below.
        </p>
        <h2 className="font-display text-xl font-bold text-[#1e1612]">1. Informational Use</h2>
        <p>
          All pan conversion calculations, batter height estimates, oven temperature rules, and
          bakeware comparisons on {SITE_NAME} are provided for educational and home-baking
          guidance. Actual oven calibration, pan wall thickness, and recipe formulas vary; always
          monitor your bake visually and use a food thermometer or toothpick test for doneness.
        </p>
        <h2 className="font-display text-xl font-bold text-[#1e1612]">2. Intellectual Property</h2>
        <p>
          Original calculators, editorial guides, tables, and visual assets published on{" "}
          {SITE_NAME} belong to {LEGAL_OWNER} and may not be scraped, republished, or mirrored
          without written permission.
        </p>
        <h2 className="font-display text-xl font-bold text-[#1e1612]">3. Contact</h2>
        <p>
          Questions regarding these terms may be sent to{" "}
          <a href={`mailto:${LEGAL_EMAIL}`} className="font-semibold text-[#9e3f1d] underline">
            {LEGAL_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
