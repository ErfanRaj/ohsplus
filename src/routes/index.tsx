import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  Download,
  FileSpreadsheet,
  HardHat,
  Activity,
  Star,
  Wind,
  Users,
} from "lucide-react";

import { useQuery } from "@tanstack/react-query";

import { FavoriteButton } from "@/components/catalog/favorite-button";
import { HeroSlideshow } from "@/components/layout/hero-slideshow";
import { IsoBanner } from "@/components/layout/iso-banner";
import { VentBanner } from "@/components/layout/vent-banner";
import { HazardBanner } from "@/components/layout/hazard-banner";
import { ErgoBanner } from "@/components/layout/ergo-banner";
import { PromoBanner } from "@/components/layout/promo-banner";
import { SearchConsole } from "@/components/layout/search-console";
import { SiteFooter } from "@/components/layout/site-footer";

import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { articlesQuery, formatToman, productsQuery, toFa } from "@/lib/catalog";
import { siteStatsQuery } from "@/lib/site-stats";
import { resolveImageUrl } from "@/lib/uploads";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "OHS Plus | مرجع منابع تخصصی HSE و بهداشت حرفه‌ای" },
      {
        name: "description",
        content:
          "دانلود چک‌لیست، فرم ارزیابی ریسک، فایل‌های اکسل و مستندات تخصصی بهداشت حرفه‌ای، ایمنی و ارگونومی؛ آماده استفاده در صنعت.",
      },
      { property: "og:title", content: "OHS Plus | Where OHS Professionals Connect" },
      {
        property: "og:description",
        content:
          "منابع دیجیتال حرفه‌ای برای کارشناسان HSE: ارزیابی ریسک، بهداشت حرفه‌ای، ارگونومی و آموزش ایمنی.",
      },
      { property: "og:url", content: "/" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const CATEGORIES = [
  {
    title: "ارزیابی ریسک",
    desc: "JSA، FMEA، HAZOP و William Fine",
    icon: ClipboardCheck,
    slug: "risk-assessment",
  },
  {
    title: "بهداشت حرفه‌ای",
    desc: "اندازه‌گیری عوامل زیان‌آور محیط کار",
    icon: Activity,
    slug: "occupational-health",
  },
  {
    title: "ایمنی صنعتی",
    desc: "چک‌لیست بازرسی و پرمیت کار",
    icon: HardHat,
    slug: "industrial-safety",
  },
  { title: "ارگونومی", desc: "REBA، RULA، NIOSH و QEC", icon: Users, slug: "ergonomics" },
  {
    title: "تهویه صنعتی",
    desc: "طراحی هود و محاسبات جریان هوا",
    icon: Wind,
    slug: "ventilation",
  },
  {
    title: "آموزش و مستندات",
    desc: "پاورپوینت، دستورالعمل و رویه‌ها",
    icon: BookOpen,
    slug: "training",
  },
];

function faCount(value: number) {
  return `${toFa(value.toLocaleString("en-US").replace(/,/g, "٬"))}+`;
}

function HomePage() {
  const { data: stats } = useQuery(siteStatsQuery());
  const { data: products } = useQuery(
    productsQuery({ q: "", category: "", sort: "popular" }),
  );
  const { data: articles } = useQuery(articlesQuery({ q: "", category: "" }));

  const featuredProducts = (products ?? []).slice(0, 3);
  const featuredArticles = (articles ?? []).slice(0, 3);


  const statItems = [
    { value: stats ? faCount(stats.resources) : "—", label: "منبع تخصصی" },
    { value: stats ? faCount(stats.downloads) : "—", label: "دانلود موفق" },
    { value: stats ? faCount(stats.articles) : "—", label: "مقاله تخصصی" },
    { value: "۲۴/۷", label: "دسترسی آنی" },
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:m-3 focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        رفتن به محتوای اصلی
      </a>

      <div className="bg-ink text-ink-foreground">
        <div className="container-page flex h-10 items-center justify-center gap-2 text-xs sm:text-sm">
          <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
          به‌روزرسانی مستندات مطابق آخرین الزامات وزارت بهداشت — دانلود رایگان نسخه‌های جدید
        </div>
      </div>

      <SiteHeader />

      <main id="main" className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-ink text-ink-foreground">
          <HeroSlideshow />
          <div className="container-page relative py-20 md:py-32">
            <div className="max-w-2xl">
              <h1 className="rise-in text-3xl leading-[1.5] font-extrabold sm:text-4xl md:text-5xl md:leading-[1.45]">
                همه چیز برای یک <span className="glow-text">کار ایمن</span>
              </h1>
              <p
                dir="ltr"
                className="shimmer-text mt-4 text-start font-display text-xl font-extrabold tracking-tight sm:text-2xl md:text-3xl"
              >
                Where OHS Professionals Connect
              </p>
              <p className="mt-5 max-w-xl text-base leading-8 text-ink-muted sm:text-lg">
                مستندات، چک‌لیست‌ها و ابزارهای محاسباتی آماده برای کارشناسان بهداشت حرفه‌ای، ایمنی و
                ارگونومی. دانلود فوری، به‌روزرسانی دائمی، قابل استفاده در ممیزی و بازرسی.
              </p>
              <SearchConsole />

              <div className="mt-8 flex flex-wrap gap-3">
                <Button size="lg" className="gap-2 font-bold" asChild>
                  <Link to="/products" search={{ q: "", category: "", sort: "newest" }}>
                    مشاهده منابع
                    <ArrowLeft className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>

              <dl className="mt-12 grid max-w-lg grid-cols-2 gap-6 sm:grid-cols-4">
                {statItems.map((stat) => (
                  <div key={stat.label} className="flex flex-col">
                    <dd className="font-display text-2xl font-extrabold text-primary">
                      {stat.value}
                    </dd>
                    <dt className="mt-1 text-xs text-ink-muted">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Categories */}
        <IsoBanner />
        <VentBanner />
        <section className="container-page grid grid-cols-2 gap-3 pt-8 sm:gap-6" aria-label="Hazard+ و Ergo+">
          <HazardBanner />
          <ErgoBanner />
        </section>

        <section className="container-page py-16 md:py-24" aria-labelledby="categories-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="categories-heading" className="text-2xl font-extrabold sm:text-3xl">
                دسته‌بندی منابع
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                هر آنچه برای مستندسازی و اجرای برنامه‌های HSE نیاز دارید.
              </p>
            </div>
            <Link
              to="/categories"
              className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              مشاهده همه دسته‌ها
            </Link>
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat) => (
              <li key={cat.title}>
                <Link
                  to="/products"
                  search={{ q: "", category: cat.slug, sort: "newest" }}
                  className="block h-full"
                >
                  <Card className="h-full border-border/70 shadow-none transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-soft">
                    <CardContent className="flex h-full items-center gap-4 py-6">
                      <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-secondary text-accent">
                        <cat.icon className="size-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold">{cat.title}</h3>
                        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{cat.desc}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Products */}
        <section className="bg-secondary/60 py-16 md:py-24" aria-labelledby="products-heading">
          <div className="container-page">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 id="products-heading" className="text-2xl font-extrabold sm:text-3xl">
                  محصولات منتخب
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  پرکاربردترین فایل‌های تخصصی میان کارشناسان ایمنی.
                </p>
              </div>
              <Link
                to="/products"
                search={{ q: "", category: "", sort: "newest" }}
                className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                فروشگاه کامل
              </Link>
            </div>

            <ul className="mt-10 grid gap-6 md:grid-cols-3">
              {featuredProducts.map((product) => {
                const cover = resolveImageUrl(product.cover_image_url);
                return (
                  <li key={product.id}>
                    <Card className="group relative h-full cursor-pointer overflow-hidden border-border/70 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary active:scale-[0.99]">
                      <div className="mx-6 flex h-32 items-center justify-center overflow-hidden rounded-md bg-ink">
                        {cover ? (
                          <img
                            src={cover}
                            alt={product.title}
                            loading="lazy"
                            className="size-full object-cover"
                          />
                        ) : (
                          <FileSpreadsheet className="size-10 text-primary" aria-hidden="true" />
                        )}
                      </div>
                      <CardContent className="flex h-full flex-col">
                        <div className="flex items-center justify-between gap-2">
                          <div className="relative z-20 flex items-center gap-2">
                            {product.badge ? (
                              <Badge variant="secondary" className="font-semibold">
                                {product.badge}
                              </Badge>
                            ) : null}
                            <FavoriteButton productId={product.id} />
                          </div>
                          <span className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Star
                              className="size-3.5 fill-primary text-primary"
                              aria-hidden="true"
                            />
                            {toFa(product.rating_avg.toFixed(1).replace(".", "٫"))}
                          </span>
                        </div>
                        <h3 className="mt-3 text-base leading-7 font-bold">
                          <Link
                            to="/products/$slug"
                            params={{ slug: product.slug }}
                            className="outline-none after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {product.title}
                          </Link>
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {product.file_format ?? product.categories?.name ?? "فایل دیجیتال"}
                        </p>
                        <div className="mt-6 flex items-center justify-between gap-3">
                          <span className="font-display text-lg font-extrabold">
                            {formatToman(product.price_toman, product.is_free)}
                          </span>
                          <Button size="sm" className="relative z-20 gap-1.5 font-bold" asChild>
                            <Link to="/products/$slug" params={{ slug: product.slug }}>
                              <Download className="size-4" aria-hidden="true" />
                              خرید و دانلود
                            </Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </li>
                );
              })}
            </ul>

          </div>
        </section>

        <PromoBanner />

        {/* Articles */}
        <section className="container-page py-16 md:py-24" aria-labelledby="articles-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="articles-heading" className="text-2xl font-extrabold sm:text-3xl">
                تازه‌های دانشنامه
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                مقالات کاربردی، مبتنی بر استانداردها و تجربه میدانی.
              </p>
            </div>
            <Link
              to="/articles"
              search={{ q: "", category: "" }}
              className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
            >
              همه مقالات
            </Link>
          </div>

          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredArticles.map((article) => {
              const cover = resolveImageUrl(article.cover_image_url);
              return (
                <li key={article.id}>
                  <Link
                    to="/articles/$slug"
                    params={{ slug: article.slug }}
                    className="group block h-full"
                  >
                    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border/70 bg-card transition-colors hover:border-primary">
                      {cover ? (
                        <img
                          src={cover}
                          alt={article.title}
                          loading="lazy"
                          className="h-40 w-full object-cover"
                        />
                      ) : null}
                      <div className="flex h-full flex-col justify-center p-6">
                        <span className="text-xs font-bold text-accent">
                          {article.categories?.name ?? "دانشنامه"}
                        </span>
                        <h3 className="mt-3 text-base leading-7 font-bold group-hover:text-accent">
                          {article.title}
                        </h3>
                        <p className="mt-4 text-xs text-muted-foreground">
                          {toFa(article.reading_minutes)} دقیقه مطالعه
                        </p>
                      </div>
                    </article>
                  </Link>
                </li>
              );
            })}
          </ul>

        </section>

        {/* CTA */}
        <section className="container-page pb-20" aria-labelledby="cta-heading">
          <div className="rounded-xl bg-ink px-6 py-12 text-center text-ink-foreground md:px-16 md:py-16">
            <h2 id="cta-heading" className="text-2xl font-extrabold sm:text-3xl">
              کتابخانه تخصصی خود را همین امروز کامل کنید
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-ink-muted sm:text-base">
              با ساخت حساب کاربری، به تاریخچه خرید، نسخه‌های به‌روزشده و دانلود همیشگی فایل‌ها
              دسترسی خواهید داشت.
            </p>
            <Button size="lg" className="mt-8 gap-2 font-bold" asChild>
              <Link to="/auth">
                ساخت حساب کاربری
                <ArrowLeft className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
