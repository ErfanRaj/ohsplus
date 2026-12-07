import { Link, useNavigate } from "@tanstack/react-router";
import { Search, SlidersHorizontal } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";

const QUICK_TERMS = ["ارزیابی ریسک", "چک‌لیست بازرسی", "ارگونومی", "پرمیت کار", "صدا سنجی"];

/**
 * OHS Search Console — a blueprint-styled glass search panel with CAD corner ticks.
 */
export function SearchConsole() {
  const navigate = useNavigate();
  const [term, setTerm] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    navigate({
      to: "/products",
      search: { q: term.trim(), category: "", sort: "newest" },
    });
  };

  return (
    <div className="search-console relative mt-6 w-full max-w-3xl rounded-lg border border-primary/30 bg-ink/55 p-2.5 shadow-soft backdrop-blur-md sm:mt-10 sm:rounded-xl sm:p-5">
      {/* CAD corner accents */}
      <span className="pointer-events-none absolute -top-px -start-px size-4 border-s-2 border-t-2 border-primary" aria-hidden="true" />
      <span className="pointer-events-none absolute -top-px -end-px size-4 border-e-2 border-t-2 border-primary" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-px -start-px size-4 border-b-2 border-s-2 border-primary" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-px -end-px size-4 border-b-2 border-e-2 border-primary" aria-hidden="true" />

      <div className="hidden items-center gap-2 text-[11px] font-bold tracking-widest text-primary/90 uppercase sm:flex" dir="ltr">
        <SlidersHorizontal className="size-3.5" aria-hidden="true" />
        <span>OHS SEARCH CONSOLE</span>
        <span className="h-px flex-1 bg-primary/25" aria-hidden="true" />
        <span className="text-ink-muted">v1.4</span>
      </div>

      <form onSubmit={submit} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 sm:mt-3 sm:flex">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute inset-y-0 start-2.5 my-auto size-4 text-primary sm:start-4 sm:size-5"
            aria-hidden="true"
          />
          <input
            type="search"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            aria-label="جستجوی منابع تخصصی ایمنی و بهداشت حرفه‌ای"
            placeholder="جستجوی چک‌لیست، فرم ارزیابی ریسک، فایل اکسل…"
            className="h-10 w-full rounded-md border border-ink-muted/25 bg-ink/60 ps-8 pe-2 text-xs sm:h-14 sm:rounded-lg sm:ps-11 sm:pe-3 sm:text-base text-ink-foreground placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
        </div>
        <Button type="submit" size="lg" className="h-10 shrink-0 gap-2 px-3 text-xs font-bold sm:h-14 sm:px-8 sm:text-sm">
          <Search className="hidden size-4 sm:block" aria-hidden="true" />
          جستجو
        </Button>
      </form>

      <ul className="mt-2 flex items-center gap-1.5 overflow-x-auto py-1 text-[10px] sm:mt-3 sm:flex-wrap sm:gap-2 sm:overflow-visible sm:text-xs [&>li]:shrink-0">
        <li className="text-ink-muted">جستجوهای پرتکرار:</li>
        {QUICK_TERMS.map((quick) => (
          <li key={quick}>
            <Link
              to="/products"
              search={{ q: quick, category: "", sort: "newest" }}
              className="rounded-full border border-ink-muted/25 px-2.5 py-1 text-ink-muted transition-colors hover:border-primary hover:text-primary"
            >
              {quick}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
