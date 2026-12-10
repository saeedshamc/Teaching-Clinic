# پاسخ تمرین‌ها — جلسه ۱۱

## آسان
۱. import تمیز بدون `../../` — `import { X } from "@/components/X"`.
۲. components = UI قابل استفاده مجدد؛ lib = logic/data/utils غیر UI.

## متوسط
۳. `/blog/hello`, `/blog/world` — هر slug یک صفحه.
۴. public = static files با URL مستقیم (`/image.png`); app = routes با rendering.

## سخت
۵. چون middleware قبل از routing اجرا می‌شود و در root یا src/ (نه app/) قرار می‌گیرد — Next آن را convention می‌شناسد.
۶. `app/(shop)/`, `app/(admin)/`, `app/api/`, `src/components/{ui,features}/`, `src/lib/{db,api}/`, `src/types/`.
