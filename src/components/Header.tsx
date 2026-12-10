import Link from "next/link";
import { CLUSTERS } from "@/lib/clusters";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#e5d8ca]/80 bg-[#fffdfb]/90 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-[#1e1612] no-underline">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#c85a32] to-[#9e3f1d] font-display text-base font-extrabold text-white shadow-sm">
            BP
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight">
            BakePan<span className="text-[#c85a32]">Swap</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-[#66584f] lg:flex">
          <Link href="/#calculator" className="hover:text-[#1e1612]">
            Pan Calculator
          </Link>
          <Link href={`/${CLUSTERS[0].slug}/`} className="hover:text-[#1e1612]">
            Round Pans
          </Link>
          <Link href={`/${CLUSTERS[1].slug}/`} className="hover:text-[#1e1612]">
            9x13 &amp; Square
          </Link>
          <Link href={`/${CLUSTERS[7].slug}/`} className="hover:text-[#1e1612]">
            Aluminum vs Glass vs Silicone
          </Link>
          <Link href="/#clusters" className="hover:text-[#1e1612]">
            All Guides
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#calculator"
            className="btn btn-primary !px-4 !py-2 text-xs sm:text-sm"
            data-magnetic
          >
            Convert a Pan
          </Link>
        </div>
      </div>
    </header>
  );
}
