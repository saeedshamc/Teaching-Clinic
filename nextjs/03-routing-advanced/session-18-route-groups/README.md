# جلسه ۱۸ — Route Groups

## اهداف یادگیری
- `(group)` folders را بفهمید — بدون اثر روی URL.
- چند layout برای بخش‌های مختلف بسازید.
- حداکثر یک page.tsx در هر سطح URL.

## پیش‌نیازها
- جلسه ۱۷

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### مشکل
می‌خواهید `/` و `/about` یک layout (marketing) داشته باشند و `/dashboard` layout دیگر — بدون تغییر URL.

### حل: Route Groups
```
app/
├── (marketing)/
│   ├── layout.tsx      # header/footer marketing
│   ├── page.tsx        # → /
│   └── about/page.tsx  # → /about
└── (shop)/
    ├── layout.tsx      # header/footer shop
    └── cart/page.tsx   # → /cart
```
URLها: `/`, `/about`, `/cart` — گروه‌ها در URL نیستند.

### قوانین
- نام پوشه داخل `()` بخشی از URL نیست
- در یک سطح URL فقط یک `page.tsx` مجاز است — برای همین گروه لازم است
- می‌توانید nested group داشته باشید: `(marketing)/(blog)/`

### مثال کامل
```
app/
├── layout.tsx               # root — html/body
├── (marketing)/
│   ├── layout.tsx           # <MarketingHeader/>
│   ├── page.tsx             # /
│   ├── about/page.tsx       # /about
│   └── blog/page.tsx        # /blog
└── (dashboard)/
    ├── layout.tsx           # <Sidebar/>
    ├── dashboard/page.tsx   # /dashboard
    └── settings/page.tsx    # /settings
```

## کد جلسه
`src/` — دو route group با layoutهای متفاوت.

## جمع‌بندی
Route groups سازماندهی layout بدون تغییر URL. جلسهٔ بعد Parallel و Intercepting.
