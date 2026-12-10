"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonUrl,
  detectUserAmazonRegion,
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
} from "@/lib/amazon";

export default function AmazonProductCard({
  product,
  compact = false,
}: {
  product: AmazonProductRecommendation;
  compact?: boolean;
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonUrl(product, region);
  const storeDomain = region === "ES" ? "amazon.es" : "amazon.com";

  return (
    <aside className="card card-static spot my-6 border-[#d6c3b0] bg-gradient-to-br from-[#fcf8f3] to-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-[#f3be6d]/35 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9e3f1d]">
            {product.badge}
          </span>
          <h3 className="mt-2 font-display text-lg font-extrabold text-[#1e1612] sm:text-xl">
            {product.title}
          </h3>
          <p className="mt-1 text-sm text-[#66584f]">{product.subtitle}</p>
        </div>
        <a
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="btn btn-primary shine shrink-0 !px-5 !py-2.5 text-sm"
          data-magnetic
        >
          {product.ctaLabel} ({storeDomain})
        </a>
      </div>

      {!compact && product.features.length > 0 && (
        <ul className="mt-4 grid gap-1.5 border-t border-[#e5d8ca] pt-3.5 text-sm text-[#1e1612] sm:grid-cols-2">
          {product.features.map((feat) => (
            <li key={feat} className="flex items-start gap-2">
              <span className="mt-1 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#c85a32]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
}
