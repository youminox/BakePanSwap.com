"use client";

import { useEffect, useState } from "react";
import { buildAmazonUrl, detectUserAmazonRegion, type AmazonStoreRegion } from "@/lib/amazon";
import type { ProductReviewEntry } from "@/lib/constants";

export default function AmazonComparisonTable({
  table,
  products,
}: {
  table?: { headers: string[]; rows: string[][] };
  products?: ProductReviewEntry[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  if (!table || table.rows.length === 0) return null;

  return (
    <div className="my-6 overflow-hidden rounded-2xl border border-[#e5d8ca] bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-[#e5d8ca] bg-[#fcf8f3] px-4 py-3">
        <span className="font-display text-xs font-bold uppercase tracking-wider text-[#9e3f1d]">
          Quick Comparison · Top Bakeware Picks
        </span>
        <span className="text-xs text-[#66584f]">
          Store: {region === "ES" ? "Amazon.es" : "Amazon.com"}
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#e5d8ca] bg-[#fcf8f3]/60 text-xs font-bold uppercase tracking-wider text-[#66584f]">
              {table.headers.map((h) => (
                <th key={h} className="px-4 py-3">
                  {h}
                </th>
              ))}
              <th className="px-4 py-3">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e5d8ca]/70">
            {table.rows.map((row, idx) => {
              const p = products?.[idx];
              const url = p
                ? buildAmazonUrl(p, region)
                : buildAmazonUrl({ queryUS: row[0], queryES: row[0] }, region);
              return (
                <tr key={idx} className="hover:bg-[#fcf8f3]/70">
                  {row.map((cell, cIdx) => (
                    <td
                      key={cIdx}
                      className={`px-4 py-3 ${cIdx === 0 ? "font-semibold text-[#1e1612]" : "text-[#66584f]"}`}
                    >
                      {cell}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <a
                      href={url}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="inline-flex rounded-full bg-[#c85a32] px-3.5 py-1.5 text-xs font-bold text-white no-underline hover:bg-[#9e3f1d]"
                    >
                      Check Price
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
