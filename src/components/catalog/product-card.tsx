import { Link } from "@tanstack/react-router";
import { Download, FileSpreadsheet, Star } from "lucide-react";

import { FavoriteButton } from "@/components/catalog/favorite-button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { formatToman, toFa, type ProductRow } from "@/lib/catalog";
import { resolveImageUrl } from "@/lib/uploads";

type CardSize = "compact" | "cover" | "large";

/** compact = small thumbnail in the header row (homepage), cover = medium banner above the text, large = tall cover. */
export function ProductCard({
  product,
  size = "compact",
  large = false,
}: {
  product: ProductRow;
  size?: CardSize;
  large?: boolean;
}) {
  const resolved: CardSize = large ? "large" : size;
  const showCover = resolved !== "compact";
  const ratio = resolved === "large" ? "aspect-[4/3]" : "aspect-[16/10]";

  return (
    <Card className="group relative h-full min-w-0 gap-2 overflow-hidden py-2 sm:gap-6 sm:py-6 border-border/70 shadow-none transition-all focus-within:border-primary/60 hover:-translate-y-0.5 hover:border-primary/60">
      {showCover ? (
        product.cover_image_url ? (
          <img
            src={resolveImageUrl(product.cover_image_url) ?? undefined}
            alt=""
            loading="lazy"
            className={`${ratio} w-full object-contain transition-transform duration-500 group-hover:scale-105`}
          />
        ) : (
          <div
            className={`flex ${ratio} w-full items-center justify-center bg-iso-navy text-iso-green`}
          >
            <FileSpreadsheet className="size-10" aria-hidden="true" />
          </div>
        )
      ) : null}
      <CardContent className="flex flex-1 flex-col gap-2 p-2 sm:gap-4 sm:p-5">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:gap-3">
          <span
            className={`${showCover ? "hidden" : "flex"} size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-primary/10 text-primary`}
          >
            {product.cover_image_url ? (
              <img
                src={resolveImageUrl(product.cover_image_url) ?? undefined}
                alt=""
                loading="lazy"
                className="size-full object-cover"
              />
            ) : (
              <FileSpreadsheet className="size-5" aria-hidden="true" />
            )}
          </span>
          <div className="relative z-20 hidden shrink-0 items-center gap-2 sm:flex">
            {product.badge ? <Badge variant="secondary">{product.badge}</Badge> : null}
            <FavoriteButton productId={product.id} />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="line-clamp-3 text-xs leading-5 font-bold sm:text-base sm:leading-7">
            {/* Stretched link: the whole card is clickable while nested controls stay usable. */}
            <Link
              to="/products/$slug"
              params={{ slug: product.slug }}
              className="rounded-sm outline-none after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:ring-2 focus-visible:ring-ring"
            >
              {product.title}
            </Link>
          </h3>
          <p className="hidden text-xs text-muted-foreground sm:block">
            {product.file_format ?? product.categories?.name ?? "فایل دیجیتال"}
          </p>
        </div>

        <div className="mt-auto flex flex-col items-start justify-between gap-2 border-t border-border/70 pt-2 sm:flex-row sm:items-center sm:gap-3 sm:pt-4">
          <span className="max-w-full break-words font-display text-[11px] font-extrabold text-primary sm:text-base">
            {formatToman(product.price_toman, product.is_free)}
          </span>
          <span className="hidden items-center gap-3 text-xs text-muted-foreground sm:flex">
            <span className="flex items-center gap-1">
              <Star className="size-3.5 fill-primary text-primary" aria-hidden="true" />
              {toFa(product.rating_avg.toFixed(1).replace(".", "٫"))}
            </span>
            <span className="flex items-center gap-1">
              <Download className="size-3.5" aria-hidden="true" />
              {toFa(product.download_count)}
            </span>
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
