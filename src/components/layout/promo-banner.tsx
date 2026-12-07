import { queryOptions, useQuery } from "@tanstack/react-query";
import { ArrowUpLeft } from "lucide-react";

import fallbackImage from "@/assets/promo-osha.jpg";
import { supabase } from "@/integrations/supabase/client";
import { resolveImageUrl } from "@/lib/uploads";

export const promoBannersQuery = (placement = "home_mid") =>
  queryOptions({
    queryKey: ["site_banners", placement],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_banners")
        .select("*")
        .eq("placement", placement)
        .eq("is_active", true)
        .order("sort_order");
      if (error) throw error;
      return data ?? [];
    },
  });

export function PromoBanner() {
  const { data: banners } = useQuery(promoBannersQuery());
  const active = (banners ?? []).filter((b) => Boolean(b.link_url));
  if (active.length === 0) return null;

  const gridClass =
    active.length === 1
      ? "grid-cols-1"
      : active.length === 2
        ? "grid-cols-2"
        : "grid-cols-2 lg:grid-cols-3";

  return (
    <section className="container-page py-10 md:py-14" aria-label="بنرهای تبلیغاتی">
      <div className={`grid items-stretch gap-3 sm:gap-6 ${gridClass}`}>
        {active.map((banner) => {
          const img = banner.image_url ? resolveImageUrl(banner.image_url) : fallbackImage;
          const external = banner.is_external;
          const single = active.length === 1;
          return (
            <a
              key={banner.id}
              href={banner.link_url}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer sponsored" : undefined}
              className="group relative flex min-w-0 flex-col overflow-hidden rounded-lg border border-border bg-ink shadow-soft sm:rounded-3xl sm:shadow-lift transition-all duration-500 hover:-translate-y-1 hover:shadow-lift active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <div
                className={`relative aspect-square w-full ${single ? "sm:aspect-[3/1] md:max-h-[300px]" : "sm:aspect-[16/9] sm:min-h-[220px]"}`}
              >
                <img
                  src={img ?? fallbackImage}
                  alt={banner.title}
                  loading="lazy"
                  width={1920}
                  height={640}
                  className="absolute inset-0 h-full w-full object-cover object-left transition-transform duration-700 motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent sm:bg-gradient-to-l sm:via-ink/50" />
                <div className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-ink-foreground/15 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[120%] group-hover:opacity-100" />

                <div
                  className={`absolute inset-0 flex min-w-0 w-full flex-col justify-end gap-1.5 p-2 text-ink-foreground sm:inset-y-0 sm:right-0 sm:left-auto sm:justify-center ${single ? "sm:w-3/5 sm:gap-3 sm:p-8 md:p-10" : "sm:w-4/5 sm:gap-2 sm:p-6"}`}
                >
                  {banner.badge_text && (
                    <span className="hidden w-fit max-w-full break-words rounded-full bg-primary sm:block px-2 py-0.5 text-[10px] font-bold text-primary-foreground sm:px-3 sm:py-1 sm:text-xs">
                      {banner.badge_text}
                    </span>
                  )}
                  <h2
                    className={`line-clamp-2 break-words font-extrabold leading-snug ${single ? "text-base sm:text-2xl md:text-3xl" : "text-xs sm:text-xl"}`}
                  >
                    {banner.title}
                  </h2>
                  {banner.subtitle && (
                    <p className="hidden line-clamp-2 text-xs text-ink-foreground/85 sm:block sm:text-sm">
                      {banner.subtitle}
                    </p>
                  )}
                  <span className="mt-1 inline-flex w-fit max-w-full items-center gap-1 rounded-md bg-ink-foreground sm:rounded-xl px-2 py-1 text-[10px] font-bold text-ink transition-all group-hover:bg-primary group-hover:text-primary-foreground sm:gap-2 sm:px-4 sm:py-2 sm:text-sm">
                    {banner.cta_label || "مشاهده"}
                    <ArrowUpLeft className="size-3 shrink-0 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 sm:size-4" />
                  </span>
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
