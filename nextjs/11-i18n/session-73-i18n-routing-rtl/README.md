# جلسه ۷۳ — i18n Routing، hreflang و RTL

## اهداف یادگیری
- locale routing را با `[locale]` segment پیاده کنید.
- hreflang برای SEO تنظیم کنید.
- RTL را با locale فارسی فعال کنید.

## پیش‌نیازها
- جلسه ۷۲

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### [locale] segment
```tsx
// app/[locale]/layout.tsx
export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  const dir = locale === "fa" ? "rtl" : "ltr";
  return <html lang={locale} dir={dir}>{children}</html>;
}
```

### hreflang
```ts
export async function generateMetadata({ params }) {
  const { locale } = await params;
  return {
    alternates: {
      languages: {
        "en": "/en",
        "fa": "/fa",
        "x-default": "/en",
      },
    },
  };
}
```

### Locale switcher
```tsx
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";

function LocaleSwitcher() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();

  const switchLocale = (newLocale: string) => {
    router.replace(`/${newLocale}${pathname.replace(`/${locale}`, "")}`);
  };
  return <button onClick={() => switchLocale("fa")}>فارسی</button>;
}
```

## کد جلسه
`src/` — [locale] routing + RTL + hreflang.

## جمع‌بندی
i18n کامل = routing + SEO + RTL. جلسهٔ بعد Capstone i18n.
