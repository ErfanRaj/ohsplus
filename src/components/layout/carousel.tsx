import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";

type CarouselProps = {
  title: string;
  titleId: string;
  description?: string;
  action?: ReactNode;
  items: ReactNode[];
  itemClassName?: string;
};

export function Carousel({
  title,
  titleId,
  description,
  action,
  items,
  itemClassName = "min-w-0 w-[calc((100%-1rem)/3)] sm:w-[calc((100%-2.5rem)/3)]",
}: CarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: true });
  const [progress, setProgress] = useState(0);

  const measure = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    // RTL scrollLeft starts at zero and becomes negative towards later items.
    const atStart = el.scrollLeft > -4;
    const atEnd = el.scrollLeft < -(max - 4);
    setEdges({ start: atStart, end: atEnd || max <= 0 });
    setProgress(max > 0 ? Math.min(1, Math.max(0, -el.scrollLeft / max)) : 1);
  }, []);

  useEffect(() => {
    measure();
    const el = scrollerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure, items.length]);

  const scrollByStep = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 sm:flex sm:items-end sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <h2 id={titleId} className="text-xl font-extrabold sm:text-3xl">
            {title}
          </h2>
          {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        <div className="shrink-0 pt-1 text-xs sm:text-sm">{action}</div>
      </div>

      <div className="relative mt-5 grid grid-cols-[1.5rem_minmax(0,1fr)_1.5rem] items-center gap-1 sm:mt-8 sm:grid-cols-[2.75rem_minmax(0,1fr)_2.75rem] sm:gap-3">
        <Button
          variant="outline"
          size="icon"
          className="carousel-rail z-10 h-12 w-6 rounded-full border-primary/30 text-accent transition hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:opacity-25 sm:size-11"
          onClick={() => scrollByStep(1)}
          disabled={edges.start}
          aria-label={`نمایش ${title} قبلی`}
          title="موارد قبلی"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
        <div
          ref={scrollerRef}
          onScroll={measure}
          dir="rtl"
          className="no-scrollbar flex min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain pb-2 sm:gap-5 motion-safe:scroll-smooth"
        >
          {items.map((item, index) => (
            <div key={index} className={`flex shrink-0 snap-start [&>*]:h-auto [&>*]:flex-1 ${itemClassName}`}>
              {item}
            </div>
          ))}
        </div>
        <Button
          variant="outline"
          size="icon"
          className="carousel-rail z-10 h-12 w-6 rounded-full border-primary/30 text-accent transition hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:opacity-25 sm:size-11"
          onClick={() => scrollByStep(-1)}
          disabled={edges.end}
          aria-label={`نمایش ${title} بعدی`}
          title="موارد بعدی"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </Button>
      </div>
      <div
        className="mx-auto mt-3 h-1 w-20 overflow-hidden rounded-full bg-border"
        aria-hidden="true"
      >
        <div
          className="carousel-progress h-full origin-right rounded-full transition-transform duration-300"
          style={{ transform: `scaleX(${0.2 + progress * 0.8})` }}
        />
      </div>
    </div>
  );
}
