# جلسهٔ ۵ — Rendering Pipeline

## اهداف یادگیری
- درک مراحل rendering pipeline: vertex → clip → divide → rasterize → fragment
- فهمیدن Z-buffer و depth testing
- Barycentric coordinates و interpolation
- ساخت یک software rasterizer واقعی که همان کار GPU را می‌کند

## پیش‌نیازها
- جلسهٔ ۴ (vectors)

## مدت پیشنهادی
۲ ساعت

## تئوری

### Pipeline واقعی GPU

هر frame این مراحل را می‌گذراند:

```
1. VERTEX PROCESSING
   - هر vertex از object space → world → view → clip space
   - Matrix transformations (model, view, projection)
   - Output: clip space coords (x, y, z, w)

2. CLIPPING & PERSPECTIVE DIVIDE
   - نقاط خارج از frustum clip می‌شوند
   - Divide بر w → NDC (−1..1 range)

3. VIEWPORT TRANSFORM
   - NDC → screen pixels

4. RASTERIZATION
   - triangles به fragments (pixels) تبدیل می‌شوند
   - Barycentric interpolation برای attributes

5. FRAGMENT PROCESSING
   - هر pixel رنگ/عمق محاسبه می‌کند
   - Z-buffer test (depth)
   - Fragment shader اجرا می‌شود
```

### Z-buffer

هر pixel یک depth value دارد. Fragment جدید فقط اگر نزدیک‌تر باشد overwrite می‌کند.

```
if (fragment.z < depthBuffer[pixel]) {
  colorBuffer[pixel] = fragment.color;
  depthBuffer[pixel] = fragment.z;
}
```

### Barycentric Coordinates

برای هر pixel داخل triangle، سه weight (w0, w1, w2) محاسبه می‌شود که:
- مجموعشان = 1
- اگر pixel روی vertex0 باشد → w0=1, w1=w2=0
- برای interpolation رنگ، normal، UV استفاده می‌شود

## walkthrough کد

`src/rasterizer.ts` — یک software rasterizer کامل:

- `Framebuffer` — pixel buffer + depth buffer (z-buffer)
- `rasterizeTriangle()` — edge functions برای barycentric coords، z-buffer test، flat color یا barycentric blend
- `drawTriangle()` — full pipeline: 3D → perspective projection → NDC → rasterize
- `toAscii()` — نمایش framebuffer به صورت ASCII در terminal

## خروجی واقعی (از تست)

```
    @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
     @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
      @@@@@@@@@@@@@@@@@@@@@@@@@@@@
       @@@@@@@@@@@@@@@@@@@@@@@@@@
        @@@@@@@@@@@@@@@@@@@@@@@@
         @@@@@@@@@@@@@@@@@@@@@@
          @@@@@@@@@@@@@@@@@@@@
           @@@@@@@@@@@@@@@@@@
            @@@@@@@@@@@@@@@@
            @@@@@@@@@@@@@@@@
             @@@@@@@@@@@@@@
              @@@@@@@@@@@@
               @@@@@@@@@@
                @@@@@@@@
                 @@@@@@
                  @@@@
                   @@
```

این همان چیزی است که GPU روی صفحهٔ واقعی می‌کشد — فقط با resolution بالاتر و shader پیچیده‌تر.

## «چه چیزی خراب می‌شود»

- **Triangle دیده نمی‌شود** — winding order اشتباه یا camera inside geometry
- **Z-fighting** — دو سطح خیلی نزدیک → depth precision issue
- **Jagged edges** — بدون antialiasing (MSAA در GPU حل می‌کند)
- **Performance** — pixel-by-pixel loop کند است؛ GPU parallel می‌کند

## بهترین Practices و Checklist

- [ ] Z-buffer همیشه برای opaque objects
- [ ] Triangle winding consistent (CCW front face)
- [ ] Near/far plane نزدیک به scene برای depth precision
- [ ] Frustum culling برای triangleهای خارج از دید
- [ ] برای opaque از back-to-front ordering استفاده نکن (Z-buffer کافی است)

## خلاصه

Pipeline: vertex processing → clip → perspective divide → rasterization → fragment shading با Z-buffer. Software rasterizer ما همان منطق را با barycentric coordinates و depth testing پیاده کرد.

**جلسهٔ بعدی:** cameras-projections — perspective vs orthographic
