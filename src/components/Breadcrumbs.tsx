import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#626A70]">
        <li>
          <Link href="/" className="hover:text-[#111418] hover:underline">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <React.Fragment key={`${item.label}-${idx}`}>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-[#626A70]" />
            </li>
            <li>
              {item.href ? (
                <Link href={item.href} className="hover:text-[#111418] hover:underline">
                  {item.label}
                </Link>
              ) : (
                <span className="font-semibold text-[#111418]" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          </React.Fragment>
        ))}
      </ol>
    </nav>
  );
}
