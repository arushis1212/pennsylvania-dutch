"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/lib/site";

export function SiteNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className="mx-auto max-w-3xl overflow-x-auto px-2 sm:px-3">
      <ul className="flex min-w-max gap-1 pb-1.5">
        {NAV_LINKS.map(({ href, label }) => {
          const current = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className={`block rounded-full px-3 py-1.5 font-body text-sm font-bold transition ${
                  current ? "bg-barn-500 text-white" : "text-wood-700 hover:bg-wood-100"
                }`}
              >
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
