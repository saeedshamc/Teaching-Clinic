# تمرین‌ها — جلسهٔ ۵

## آسان

1. یک `drawQuad()` متد اضافه کن که دو triangle بسازد و quad رسم کند.
2. `toAscii` را طوری تغییر بده که به جای luminance از hue استفاده کند (R/G/B mapping).
3. یک `clear()` متد به Framebuffer اضافه کن که همه را reset کند.

## متوسط

4. `rasterizeTriangle` را طوری گسترش بده که `FragmentShader` callback را برای هر pixel صدا بزند.
5. یک `depthOnly()` mode اضافه کن که فقط depth buffer را پر کند و color را سیاه بگذارد.
6. برای triangleهای back-facing (winding order مخالف) skip اضافه کن.

## سخت

7. یک `lineRasterizer()` (Bresenham) اضافه کن برای رسم خطوط.
8. یک `renderCube()` بساز که ۱۲ triangle از یک BoxGeometry بسازد و render کند.
9. یک `OrthographicCamera` mode به drawTriangle اضافه کن (بدون perspective divide).
