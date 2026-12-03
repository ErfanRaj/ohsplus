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
  itemClassName = "h-full w-[85%] min-[480px]:w-[60%] sm:w-[46%] lg:w-[31.5%]",
}: CarouselProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: true });

  const measure = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    // In RTL browsers, scrollLeft is negative at the visual start and 0 at the visual end.
    const atStart = el.scrollLeft > -4;
    const atEnd = el.scrollLeft < -(max - 4);
    setEdges({ start: atStart, end: atEnd || max <= 0 });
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
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id={titleId} className="text-2xl font-extrabold sm:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="mt-2 text-sm text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          {action}
          <div className="flex gap-1.5">
            <Button
              variant="outline"
              size="icon"
              className="size-9 rounded-full"
              onClick={() => scrollByStep(1)}
              disabled={edges.start}
              aria-label={`نمایش ${title} قبلی`}
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-9 rounded-full"
              onClick={() => scrollByStep(-1)}
              disabled={edges.end}
              aria-label={`نمایش ${title} بعدی`}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={measure}
        dir="rtl"
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2"
      >
        {items.map((item, index) => (
          <div
            key={index}
            className={`shrink-0 snap-start ${itemClassName}`}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
