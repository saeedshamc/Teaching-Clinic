# جلسه ۹۷ — Capstone: Security Audit و Checklist نهایی

## اهداف یادگیری
- همهٔ مفاهیم امنیتی را در یک پروژه ترکیب کنید.
- یک security checklist کامل بسازید.
- پروژه را audit کنید.

## پیش‌نیازها
- جلسات ۹۵–۹۶

## مدت زمان پیشنهادی
۵۰ دقیقه

## توضیح تئوری

### Security Checklist کامل
- [ ] Security headers (CSP, X-Frame-Options, HSTS)
- [ ] Input validation با Zod در همهٔ actions/routes
- [ ] Auth check در همهٔ actions و protected pages
- [ ] Secrets فقط در server، بدون `NEXT_PUBLIC_`
- [ ] `.env` در gitignore، `.env.example` موجود
- [ ] Rate limiting روی forms و API
- [ ] `dangerouslySetInnerHTML` فقط با sanitize
- [ ] Dependencies به‌روز و audit شده (`npm audit`)
- [ ] Error messages بدون افشای جزئیات داخلی
- [ ] HTTPS در production

### مثال Security Audit Page
```tsx
// صفحه‌ای که وضعیت امنیتی را نمایش می‌دهد
export default function SecurityPage() {
  return (
    <ul>
      <li>✅ Security headers فعال</li>
      <li>✅ Zod validation</li>
      <li>✅ Auth checks</li>
      <li>⚠️ Rate limiting — TODO</li>
    </ul>
  );
}
```

## کد جلسه
`src/` — security headers + secure action + audit page.

## جمع‌بندی
این آخرین جلسهٔ فاز ۹ است. فاز ۱۰: سه پروژهٔ Capstone نهایی.
