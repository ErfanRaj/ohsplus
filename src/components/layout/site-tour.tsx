import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Compass,
  Search,
  ShieldAlert,
  Sparkles,
  Wind,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toFa } from "@/lib/catalog";

const TOUR_STEPS = [
  {
    icon: Compass,
    badge: "خوش آمدید",
    title: "به پلتفرم تخصصی OHS Plus خوش آمدید",
    body: "OHS Plus مرجع دیجیتال مهندسی بهداشت و ایمنی کار «از دانشگاه تا صنعت» است. در این تور کوتاه، با ابزارهای مهندسی، کتابخانه تخصصی و امکانات کلیدی سایت آشنا می‌شوید.",
    cta: null,
  },
  {
    icon: Sparkles,
    badge: "بخش ISO+",
    title: "استانداردهای ISO به زبان ساده و کاربردی",
    body: "در بخش ISO+ تمامی مستندات، چک‌لیست‌ها و مقالات مرتبط با استانداردهای مدیریتی (مانند ISO 45001، ISO 14001 و ISO 9001) به صورت یکپارچه و قابل جستجو در اختیار شماست.",
    cta: { label: "مشاهده بخش ISO+", to: "/iso-plus" as const },
  },
  {
    icon: Wind,
    badge: "ابزار Ventilation+",
    title: "محاسبه‌گر آنلاین طراحی تهویه موضعی (LEV)",
    body: "با ورود داده‌های هود، کانال و آلاینده، محاسبات مقدماتی سرعت انتقال، افت فشار و انتخاب فن را به صورت آنی انجام دهید و گزارش آماده اکسل دریافت کنید.",
    cta: { label: "ورود به Ventilation+", to: "/ventilation-plus" as const },
  },
  {
    icon: ShieldAlert,
    badge: "شبیه‌ساز Hazard+",
    title: "شناسایی تعاملی خطرات در محیط‌های صنعتی",
    body: "در سناریوهای واقعی (کارگاه، انبار، ساختمانی و صنایع شیمیایی)، خطرات ایمنی را روی تصویر پیدا کنید و سلسله‌مراتب کنترل و استاندارد مرجع هر خطر را ببینید.",
    cta: { label: "شروع شبیه‌ساز Hazard+", to: "/hazard-plus" as const },
  },
  {
    icon: Activity,
    badge: "ابزار Ergo+",
    title: "ارزیابی هوشمند ارگونومی حمل بار (NIOSH)",
    body: "با معادله تجدیدنظر شده NIOSH، شاخص بلند کردن بار (LI) و وزن مجاز (RWL) را همراه با مدل شماتیک زنده بررسی کنید و گزارش تصویری (PNG) دانلود نمایید.",
    cta: { label: "باز کردن Ergo+", to: "/ergo-plus" as const },
  },
  {
    icon: BookOpen,
    badge: "کتابخانه و جستجو",
    title: "دانشنامه، فایل‌های تخصصی و جستجوی سریع",
    body: "از منوی بالا به مقالات تخصصی و فروشگاه فایل‌های مهندسی دسترسی دارید. در هر صفحه با فشردن کلیدهای Ctrl + K می‌توانید سریعاً میان تمام محصولات و مقالات جستجو کنید.",
    cta: { label: "مشاهده محصولات", to: "/products" as const },
  },
] as const;

export function SiteTourDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [step, setStep] = useState(0);
  const current = TOUR_STEPS[step] ?? TOUR_STEPS[0];
  const Icon = current.icon;
  const isLast = step === TOUR_STEPS.length - 1;

  const handleOpenChange = (next: boolean) => {
    if (!next) setStep(0);
    onOpenChange(next);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-lg" dir="rtl">
        <DialogHeader className="text-right">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
              <Icon className="size-3.5" aria-hidden="true" />
              {current.badge}
            </span>
            <span className="text-xs font-semibold text-muted-foreground">
              گام {toFa(step + 1)} از {toFa(TOUR_STEPS.length)}
            </span>
          </div>
          <DialogTitle className="text-right text-lg leading-8">{current.title}</DialogTitle>
          <DialogDescription className="pt-2 text-right text-sm leading-7 text-muted-foreground">
            {current.body}
          </DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-1.5 py-2" aria-hidden="true">
          {TOUR_STEPS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setStep(idx)}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                idx === step ? "bg-primary" : idx < step ? "bg-primary/40" : "bg-muted"
              }`}
              aria-label={`رفتن به گام ${toFa(idx + 1)}`}
            />
          ))}
        </div>

        {current.cta ? (
          <div className="rounded-lg border bg-muted/40 p-3">
            <Link
              to={current.cta.to}
              onClick={() => handleOpenChange(false)}
              className="flex items-center justify-between text-sm font-bold text-primary hover:underline"
            >
              <span>{current.cta.label}</span>
              <ChevronLeft className="size-4" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="flex items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2.5 text-xs text-muted-foreground">
            <Search className="size-4 shrink-0 text-primary" aria-hidden="true" />
            <span>نکته: هر زمان نیاز داشتید از دکمه «راهنمای سایت» در نوار بالا می‌توانید این تور را دوباره ببینید.</span>
          </div>
        )}

        <DialogFooter className="mt-2 flex-row items-center justify-between gap-2 sm:justify-between">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="gap-1"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
            قبلی
          </Button>
          {isLast ? (
            <Button type="button" size="sm" onClick={() => handleOpenChange(false)}>
              پایان راهنما
            </Button>
          ) : (
            <Button
              type="button"
              size="sm"
              onClick={() => setStep((s) => Math.min(TOUR_STEPS.length - 1, s + 1))}
              className="gap-1"
            >
              بعدی
              <ChevronLeft className="size-4" aria-hidden="true" />
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}