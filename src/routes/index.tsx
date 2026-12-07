import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  Download,
  FileSpreadsheet,
  HardHat,
  Activity,
  Sparkles,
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
import { Carousel } from "@/components/layout/carousel";
import { SiteFooter } from "@/components/layout/site-footer";

import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { articlesQuery, formatToman, productsQuery, toFa } from "@/lib/catalog";
import { siteStatsQuery } from "@/lib/site-stats";
import { resolveImageUrl } from "@/lib/uploads";


export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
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

  const featuredProducts = (products ?? []).slice(0, 12);
  const featuredArticles = (articles ?? []).slice(0, 12);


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

      <SiteHeader />

      <main id="main" className="home-content min-w-0 flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-ink text-ink-foreground">
          <HeroSlideshow />
          <div className="container-page relative py-10 sm:py-20 md:py-32">
            <div className="max-w-2xl">
              <h1 className="rise-in text-4xl leading-[1.5] font-extrabold sm:text-5xl md:text-6xl md:leading-[1.45]">
                از دانشگاه تا <span className="glow-text">صنعت</span>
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

              <dl className="mt-12 grid max-w-lg grid-cols-4 gap-3 sm:gap-6">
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
              <p className="mt-2 hidden text-sm text-muted-foreground sm:block">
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

          <ul className="mt-6 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-4">
            {CATEGORIES.map((cat) => (
              <li key={cat.title}>
                <Link
                  to="/products"
                  search={{ q: "", category: cat.slug, sort: "newest" }}
                  className="block h-full"
                >
                  <Card className="h-full border-border/70 shadow-none transition-all hover:-translate-y-0.5 hover:border-primary hover:shadow-soft">
                    <CardContent className="flex h-full flex-col items-center gap-2 p-2 text-center sm:flex-row sm:gap-4 sm:p-6 sm:text-start">
                      <span className="flex size-8 shrink-0 sm:size-11 items-center justify-center rounded-md bg-secondary text-accent">
                        <cat.icon className="size-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-xs font-bold sm:text-base">{cat.title}</h3>
                        <p className="mt-1.5 hidden text-sm leading-6 text-muted-foreground sm:block">{cat.desc}</p>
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
            <Carousel
              title="محصولات منتخب"
              titleId="products-heading"
              description="پرکاربردترین فایل‌های تخصصی میان کارشناسان ایمنی."
              action={
                <Link
                  to="/products"
                  search={{ q: "", category: "", sort: "newest" }}
                  className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
                >
                  فروشگاه کامل
                </Link>
              }
              items={featuredProducts.map((product) => {
                const cover = resolveImageUrl(product.cover_image_url);
                return (
                  <div className="h-full min-w-0">
                  <Link to="/products/$slug" params={{ slug: product.slug }} title={product.title} className="group relative flex aspect-square w-full flex-col justify-end overflow-hidden rounded-lg border border-border/70 bg-ink text-ink-foreground shadow-soft sm:hidden">
                    {cover ? <img src={cover} alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform motion-safe:group-hover:scale-105" /> : <FileSpreadsheet className="absolute start-1/2 top-2 size-6 -translate-x-1/2 text-primary" aria-hidden="true" />}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent" />
                    <div className="relative min-w-0 p-1.5">
                      <h3 className="line-clamp-2 text-[10px] leading-4 font-bold">{product.title}</h3>
                      <p className="mt-0.5 truncate text-[9px] leading-3 font-bold text-primary">{formatToman(product.price_toman, product.is_free)}</p>
                    </div>
                  </Link>
                  <Card className="group relative hidden h-full min-w-0 flex-col gap-6 py-6 cursor-pointer overflow-hidden border-border/70 shadow-soft transition-all hover:-translate-y-0.5 hover:border-primary active:scale-[0.99] sm:flex">
                    <div className="mx-2 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-md bg-ink sm:mx-6 sm:aspect-auto sm:h-32">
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
                    <CardContent className="flex min-w-0 flex-1 flex-col px-2 sm:px-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 xl:flex-nowrap">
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
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-6 xl:flex-nowrap">
                        <span className="font-display text-lg font-extrabold">
                          {formatToman(product.price_toman, product.is_free)}
                        </span>
                        <Button size="sm" className="relative z-20 gap-1.5 font-bold" asChild>
                          <Link to="/products/$slug" params={{ slug: product.slug }}>
                            <Download className="size-3 shrink-0 sm:size-4" aria-hidden="true" />
                            خرید و دانلود
                          </Link>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                  </div>
                );
              })}
            />

          </div>
        </section>

        <PromoBanner />

        {/* Articles */}
        <section className="container-page py-16 md:py-24" aria-labelledby="articles-heading">
          <Carousel
            title="تازه‌های دانشنامه"
            titleId="articles-heading"
            description="مقالات کاربردی، مبتنی بر استانداردها و تجربه میدانی."
            action={
              <Link
                to="/articles"
                search={{ q: "", category: "" }}
                className="text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                همه مقالات
              </Link>
            }
            items={featuredArticles.map((article) => {
              const cover = resolveImageUrl(article.cover_image_url);
              return (
                <Link
                  to="/articles/$slug"
                  params={{ slug: article.slug }}
                  className="group block h-full min-w-0"
                >
                  <article className="relative flex aspect-square flex-col justify-end overflow-hidden rounded-lg border border-border/70 bg-ink text-ink-foreground transition-colors hover:border-primary sm:aspect-auto sm:h-full sm:justify-start sm:bg-card sm:text-card-foreground">
                    {cover ? (
                      <img
                        src={cover}
                        alt={article.title}
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover sm:static sm:h-40 sm:w-full"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-transparent sm:hidden" />
                    <div className="relative flex min-w-0 flex-col justify-center p-1.5 sm:flex-1 sm:p-6">
                      <span className="hidden text-xs font-bold text-accent sm:block">
                        {article.categories?.name ?? "دانشنامه"}
                      </span>
                      <h3 className="line-clamp-2 text-[10px] leading-4 font-bold sm:mt-3 sm:line-clamp-none sm:text-base sm:leading-7 sm:group-hover:text-accent">
                        {article.title}
                      </h3>
                      <p className="mt-0.5 truncate text-[9px] leading-3 text-ink-foreground/80 sm:mt-4 sm:text-xs sm:leading-normal sm:text-muted-foreground">
                        {toFa(article.reading_minutes)} دقیقه مطالعه
                      </p>
                    </div>
                  </article>
                </Link>
              );
            })}
          />

        </section>

        {/* CTA */}
        <section className="container-page pb-20" aria-labelledby="cta-heading">
          <div className="cta-mesh relative overflow-hidden rounded-3xl border border-primary/25 bg-ink px-6 py-14 text-center text-ink-foreground shadow-lift transition-colors duration-300 hover:border-primary/45 md:px-16 md:py-20">
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-bold text-primary">
                <Sparkles className="size-3.5" aria-hidden="true" />
                شبکه متخصصان OHS Plus
              </span>
              <h2
                id="cta-heading"
                className="rise-in mt-6 text-3xl font-extrabold leading-snug sm:text-4xl md:text-5xl"
              >
                در ساخت آینده <span className="glow-text">سهیم</span> باش
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-sm leading-8 text-ink-muted sm:text-base">
                با ساخت حساب کاربری، به تاریخچه خرید، نسخه‌های به‌روزشده و دانلود همیشگی
                فایل‌ها دسترسی خواهید داشت و به جمع متخصصانی می‌پیوندید که آینده ایمنی کار
                را می‌سازند.
              </p>
              <Button size="lg" className="mt-9 gap-2 font-bold shadow-soft" asChild>
                <Link to="/auth">
                  ساخت حساب کاربری
                  <ArrowLeft className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
