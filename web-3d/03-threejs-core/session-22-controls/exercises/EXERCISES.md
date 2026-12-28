# تمرین‌های جلسهٔ ۲۲

## آسان

### ۱. Zoom limits
minDistance و maxDistance را طوری تنظیم کنید که camera نتواند از object خیلی نزدیک یا دور شود.

### ۲. Pan limits
controls را طوری محدود کنید که target نتواند از bounds خارج شود.

## متوسط

### ۳. Camera bookmarks
۵ preset position تعریف کنید و با number keys 1-5 transition کنید.

### ۴. Touch support
controls را روی mobile test کنید — pinch zoom و touch rotate کار می‌کند؟

## سخت

### ۵. Smooth follow
یک object را با camera دنبال کنید — controls.target را به object position lerp کنید.

### ۶. Custom controls
یک `FirstPersonControls` ساده بسازید: WASD movement + mouse look (بدون OrbitControls).

## خیلی سخت

### ۷. Cinematic camera path
یک CatmullRomCurve3 تعریف کنید و camera را در طول آن با lookAt به یک object حرکت دهید.
