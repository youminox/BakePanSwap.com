import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/content";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";

export const metadata: Metadata = {
  title: `Amazon Affiliate Disclosure — ${SITE_NAME}`,
  description: `Official Amazon Associates disclosure for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-6 text-[#2c221d]">
        <h1 className="font-display text-3xl font-extrabold text-[#1e1612] sm:text-4xl">
          Amazon Affiliate Disclosure
        </h1>
        <p className="rounded-2xl border border-[#d6c3b0] bg-[#fcf8f3] p-5 font-semibold text-[#1e1612]">
          As an Amazon Associate, {SITE_NAME} earns from qualifying purchases.
        </p>
        <p>
          {SITE_NAME} (owned and operated by <strong>{LEGAL_OWNER}</strong>) participates in the
          Amazon Services LLC Associates Program and the Amazon EU Associates Programme, affiliate
          advertising programs designed to provide a means for sites to earn advertising fees by
          advertising and linking to Amazon.com (tracking ID: <code>{AMAZON_TAG_US}</code>) and
          Amazon.es (tracking ID: <code>{AMAZON_TAG_ES}</code>).
        </p>
        <p>
          When you click a bakeware recommendation link on {SITE_NAME} and make a purchase on Amazon,
          we may receive a small commission at no additional cost to you. Our editorial pan
          comparisons and conversion math are independent and based on surface area, pan depth, and
          material heat-transfer behavior.
        </p>
        <p>
          For any questions about our affiliate partnerships, email{" "}
          <a href={`mailto:${LEGAL_EMAIL}`} className="font-semibold text-[#9e3f1d] underline">
            {LEGAL_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
