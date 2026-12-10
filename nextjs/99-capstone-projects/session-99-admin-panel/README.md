# جلسه ۹۹ — Capstone: پنل مدیریت با احراز هویت و RBAC

## اهداف یادگیری
- یک پنل مدیریت کامل بسازید: auth + roles + CRUD + dashboard.
- Middleware protection + Server Actions + Role-based access را ترکیب کنید.

## پیش‌نیازها
- فازهای ۶ (auth)، ۸ (data)

## مدت زمان پیشنهادی
۲ ساعت

## صورت پروژه
پنل مدیریت با:
- login/logout (Auth.js credentials یا session)
- نقش‌های admin و user
- middleware محافظت از `/admin`
- لیست کاربران + CRUD با Server Actions
- dashboard با stats
- audit log ساده

## ساختار پیشنهادی
```
app/
├── admin/
│   ├── layout.tsx      # guard + sidebar
│   ├── page.tsx        # dashboard
│   ├── users/          # لیست + actions
│   └── settings/
├── login/
└── api/auth/[...nextauth]/
```

## کد جلسه
`src/` — نمونهٔ ساختاریافتهٔ پنل.

## نکات حرفه‌ای
- همهٔ admin pages را با middleware محافظت کنید
- role را در JWT/session نگه دارید
- Server Actions را با role check محافظت کنید
- sensitive actions را audit کنید
