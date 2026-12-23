import Link from "next/link";
import { CLUSTERS } from "@/lib/clusters";
import { LEGAL_OWNER, LEGAL_LOCATION, LEGAL_EMAIL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#e5d8ca] bg-[#1e1612] text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5 text-white no-underline">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#c85a32] to-[#e29f46] font-display text-base font-extrabold text-white">
              BP
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight">
              BakePan<span className="text-[#f3be6d]">Swap</span>.com
            </span>
          </Link>
          <p className="mt-4 max-w-sm text-sm text-white/75">
            Precision baking pan conversion calculator, batter-depth scaling guides, and independent
            comparisons of aluminum, glass, and silicone bakeware.
          </p>
          <p className="mt-4 text-xs text-white/60">
            Operated by {LEGAL_OWNER} ({LEGAL_LOCATION}) ·{" "}
            <a href={`mailto:${LEGAL_EMAIL}`} className="text-[#f3be6d] underline">
              {LEGAL_EMAIL}
            </a>
          </p>
        </div>

        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#f3be6d]">
            Bakeware Clusters
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-white/80">
            {CLUSTERS.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}/`} className="hover:text-[#f3be6d]">
                  {c.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#f3be6d]">
            Legal &amp; Policies
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <Link href="/privacy-policy/" className="hover:text-[#f3be6d]">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service/" className="hover:text-[#f3be6d]">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/affiliate-disclosure/" className="hover:text-[#f3be6d]">
                Amazon Affiliate Disclosure
              </Link>
            </li>
            <li>
              <Link href="/legal-notice/" className="hover:text-[#f3be6d]">
                Legal Notice &amp; Contact
              </Link>
            </li>
          </ul>
          <p className="mt-5 text-[11px] leading-relaxed text-white/55">
            As an Amazon Associate, BakePanSwap.com earns from qualifying purchases via
            amazon.com (bakepanswap-20) and amazon.es (bakepanswap-21).
          </p>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-xs text-white/65">
        © {new Date().getFullYear()} BakePanSwap.com · This website is owned by{" "}
        <Link
          href="/carlos-eden-lingan-borja/"
          className="font-semibold text-[#f3be6d] hover:underline"
        >
          CARLOS EDEN LINGAN BORJA
        </Link>
        .
      </div>
    </footer>
  );
}
