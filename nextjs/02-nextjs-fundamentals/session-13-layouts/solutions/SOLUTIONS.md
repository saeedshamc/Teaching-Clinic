# پاسخ تمرین‌ها — جلسه ۱۳

## آسان
۱. چون فقط root document را wrap می‌کند؛ nestedها داخل body هستند.
۲. page یا layout داخلی — هرچه در آن route رندر می‌شود.

## متوسط
۳. `app/(auth)/layout.tsx` با centered card — فقط routeهای داخل group از آن استفاده می‌کنند.
۴. Layout state را بین navigationها حفظ می‌کند؛ Template با هر navigation remount می‌شود (برای animation).

## سخت
۵. nested layout هم `params` Promise می‌گیرد: `export default async function Layout({ children, params }) { const { slug } = await params; ... }`
۶. چون React tree آن stable می‌ماند — layout بالاتر در hierarchy remount نمی‌شود، فقط children تغییر می‌کند.
