# تمرین‌ها — جلسهٔ ۲

## آسان

1. رنگ مکعب را به قرمز تغییر بده و `roughness` را 0.8 کن.
2. یکsphere دوم به scene اضافه کن که در جای دیگری باشد و بچرخد.
3. `axesHelper` را حذف کن و یک `GridHelper` جایگزین کن.

## متوسط

4. برای مکعب یک `wireframe` clone اضافه کن که کمی بزرگ‌تر باشد و با مکعب بچرخد.
5. `camera.fov` را با یک slider (lil-gui یا HTML input) قابل تغییر کن.
6. انیمیشن مکعب را طوری تغییر بده که به جای چرخش مداوم، با mouse position reacted کند.

## سخت

7. برای هر light یک helper اضافه کن (`DirectionalLightHelper`) و رنگی کن.
8. یک `THREE.PerspectiveCamera` دوم بساز که از بالا به صحنه نگاه کند و output را split-screen نشان بده (دو renderer یا scissor test).
9. یک `LoadingManager` اضافه کن که روی صفحه «Loading...» نشان بدهد و وقتی همه چیز لود شد مخفی کند.
