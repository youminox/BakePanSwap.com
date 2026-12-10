import type { Metadata } from "next";
import { LEGAL_EMAIL, LEGAL_LOCATION, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: `Legal Notice & Contact — ${SITE_NAME}`,
  description: `Legal ownership and contact information for ${SITE_NAME}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="wrap py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-6 text-[#2c221d]">
        <h1 className="font-display text-3xl font-extrabold text-[#1e1612] sm:text-4xl">
          Legal Notice &amp; Contact
        </h1>
        <div className="card card-static space-y-3 bg-[#fcf8f3] p-6">
          <p>
            <strong>Website:</strong> {SITE_NAME} ({SITE_URL})
          </p>
          <p>
            <strong>Owner / Publisher:</strong> {LEGAL_OWNER}
          </p>
          <p>
            <strong>Domicile:</strong> {LEGAL_LOCATION}
          </p>
          <p>
            <strong>Contact Email:</strong>{" "}
            <a href={`mailto:${LEGAL_EMAIL}`} className="font-semibold text-[#9e3f1d] underline">
              {LEGAL_EMAIL}
            </a>
          </p>
        </div>
        <p>
          For editorial corrections, pan dimension requests, partnership inquiries, or legal
          notices, please contact us at{" "}
          <a href={`mailto:${LEGAL_EMAIL}`} className="font-semibold text-[#9e3f1d] underline">
            {LEGAL_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
