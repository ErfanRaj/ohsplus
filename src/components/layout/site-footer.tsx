import { CONTACT_EMAIL, CONTACT_HREF } from "@/lib/site-contact";
import { Link } from "@tanstack/react-router";
import { Mail } from "lucide-react";

import logoAsset from "@/assets/ohs-plus-logo.png.asset.json";


const FOOTER_LINKS: { title: string; items: { label: string; href: string }[] }[] = [
  {
    title: "منابع",
    items: [
      { label: "ارزیابی ریسک", href: "/products?category=risk-assessment" },
      { label: "بهداشت حرفه‌ای", href: "/products?category=occupational-health" },
      { label: "ارگونومی", href: "/products?category=ergonomics" },
      { label: "ایمنی صنعتی", href: "/products?category=industrial-safety" },
    ],
  },

  {
    title: "پشتیبانی",
    items: [
      { label: "درباره ما", href: "/about" },
      { label: "سوالات متداول", href: "/faq" },
      { label: "قوانین و مقررات", href: "/terms" },
      { label: "تماس با ما", href: "/contact" },
    ],
  },
];


export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div aria-hidden="true" className="hazard-stripes h-2 w-full" />
      <div className="container-page grid grid-cols-2 gap-6 py-8 sm:gap-10 sm:py-14 md:grid-cols-4">
        <div className="col-span-2 min-w-0">
          <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3">
            <img
              src={logoAsset.url}
              alt="لوگوی OHS Plus"
              width={254}
              height={129}
              loading="lazy"
              className="h-14 w-auto object-contain brightness-0 invert"
            />
            <span className="min-w-0 text-xs font-semibold text-primary sm:text-sm" dir="ltr">
              Where OHS Professionals Connect
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-7 text-ink-muted">
            از دانشگاه تا صنعت؛ مرجع دیجیتال منابع تخصصی بهداشت حرفه‌ای، ایمنی، ارزیابی ریسک و
            ارگونومی برای کارشناسان HSE ایران.
          </p>

          <div className="mt-6 flex flex-col gap-2 text-sm text-ink-muted">
            <a href={CONTACT_HREF} className="flex items-center gap-2 break-all hover:text-primary">
              <Mail className="size-4" aria-hidden="true" />
              {CONTACT_EMAIL}
            </a>
          </div>

        </div>

        {FOOTER_LINKS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-sm font-bold text-ink-foreground">{group.title}</h2>
            <ul className="mt-4 space-y-3 text-sm text-ink-muted">
              {group.items.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}

            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-ink-foreground/10">
        <div className="container-page py-6 text-xs text-ink-muted">
          © {new Date().getFullYear()} OHS Plus — تمامی حقوق محفوظ است.
        </div>
      </div>
    </footer>
  );
}
