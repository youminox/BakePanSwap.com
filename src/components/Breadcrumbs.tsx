import Link from "next/link";

export interface Crumb {
  label: string;
  href?: string;
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-[#66584f]">
      {items.map((item, idx) => (
        <span key={item.label} className="inline-flex items-center gap-2">
          {idx > 0 && <span aria-hidden>/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:text-[#9e3f1d] hover:underline">
              {item.label}
            </Link>
          ) : (
            <span className="font-semibold text-[#1e1612]">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
