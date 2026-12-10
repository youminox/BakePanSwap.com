import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: `Privacy Policy — ${SITE_NAME}`,
  description: `Privacy Policy for ${SITE_NAME}, operated by ${LEGAL_OWNER}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-6 text-[#2c221d]">
        <h1 className="font-display text-3xl font-extrabold text-[#1e1612] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#66584f]">Last updated: December 9, 2026</p>
        <p>
          <strong>{SITE_NAME}</strong> (accessible at {SITE_URL}) is owned and operated by{" "}
          <strong>{LEGAL_OWNER}</strong>, domiciled in {LEGAL_LOCATION}. For privacy inquiries,
          contact{" "}
          <a href={`mailto:${LEGAL_EMAIL}`} className="font-semibold text-[#9e3f1d] underline">
            {LEGAL_EMAIL}
          </a>
          .
        </p>
        <h2 className="font-display text-xl font-bold text-[#1e1612]">1. Information We Collect</h2>
        <p>
          Our baking pan conversion calculator runs locally in your browser without requiring
          registration. When you use our online Baking Pan Assistant chat widget, we store an
          anonymous visitor identifier and your chat messages in our secure database so we can
          answer your pan-conversion questions and improve our guides.
        </p>
        <h2 className="font-display text-xl font-bold text-[#1e1612]">
          2. Cookies, Analytics &amp; Advertising
        </h2>
        <p>
          We may use essential functional storage (such as saving your chat session or preferred
          Amazon region) and third-party advertising services including Google AdSense, which uses
          cookies to serve relevant ads. You can manage or disable cookies in your browser settings
          at any time.
        </p>
        <h2 className="font-display text-xl font-bold text-[#1e1612]">3. Affiliate Links</h2>
        <p>
          Clicking product links to Amazon.com or Amazon.es may place an Amazon Associates tracking
          cookie so Amazon can attribute qualifying purchases. We do not receive your payment
          details or personal Amazon account data.
        </p>
        <h2 className="font-display text-xl font-bold text-[#1e1612]">4. Your Rights</h2>
        <p>
          You may request access, correction, or deletion of any chat or contact records by emailing{" "}
          <a href={`mailto:${LEGAL_EMAIL}`} className="font-semibold text-[#9e3f1d] underline">
            {LEGAL_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
