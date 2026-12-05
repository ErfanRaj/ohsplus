import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

import { PageBreadcrumb } from "@/components/layout/page-breadcrumb";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Card, CardContent } from "@/components/ui/card";
import { categoriesQuery } from "@/lib/catalog";
import { resolveImageUrl } from "@/lib/uploads";

export const Route = createFileRoute("/categories/")({
  staticData: { sitemap: true },
  loader: ({ context }) => {
    context.queryClient.ensureQueryData(categoriesQuery());
  },
  head: () => ({
    meta: [
      { title: "دسته‌بندی منابع HSE | OHS Plus" },
      {
        name: "description",
        content:
          "همه دسته‌بندی‌های منابع ایمنی و بهداشت حرفه‌ای: ارزیابی ریسک، ارگونومی، تهویه صنعتی و آموزش.",
      },
      { property: "og:title", content: "دسته‌بندی منابع HSE | OHS Plus" },
      { property: "og:description", content: "مرور دسته‌بندی‌های تخصصی منابع HSE." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  errorComponent: ({ error }: { error: unknown }) => (
    <div role="alert" className="container-page py-24 text-center text-destructive">
      خطا در بارگذاری دسته‌بندی‌ها: {error instanceof Error ? error.message : ""}
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-page py-24 text-center">دسته‌بندی‌ای یافت نشد.</div>
  ),
  component: CategoriesPage,
});

function CategoriesPage() {
  const { data: categories } = useSuspenseQuery(categoriesQuery());

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />
      <main id="main" className="flex-1">
        <div className="border-b border-border/70 bg-muted/40">
          <div className="container-page py-8">
            <PageBreadcrumb items={[{ label: "دسته‌بندی‌ها" }]} />
            <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">دسته‌بندی منابع</h1>
          </div>
        </div>

        <ul className="container-page grid grid-cols-3 gap-2 py-6 sm:gap-4 sm:py-10">
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                to="/products"
                search={{ q: "", category: cat.slug, sort: "newest" }}
                className="block h-full"
              >
                <Card className="h-full border-border/70 shadow-none transition-all hover:-translate-y-0.5 hover:border-primary/60">
                  <CardContent className="space-y-2 p-2 sm:p-5">
                    {cat.icon_url ? (
                      <img
                        src={resolveImageUrl(cat.icon_url as string)!}
                        alt=""
                        loading="lazy"
                        className="size-12 rounded-full border border-border/70 object-cover"
                      />
                    ) : null}
                    <h2 className="text-xs font-bold sm:text-base">{cat.name}</h2>

                    <p className="hidden text-sm leading-7 text-muted-foreground sm:block">{cat.description}</p>
                    <span className="inline-flex flex-wrap items-center gap-1 pt-2 text-[10px] sm:text-xs font-semibold text-accent">
                      مشاهده منابع
                      <ArrowLeft className="size-3.5" aria-hidden="true" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <SiteFooter />
    </div>
  );
}
