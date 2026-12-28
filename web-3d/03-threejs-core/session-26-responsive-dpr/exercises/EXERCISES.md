# تمرین‌های جلسهٔ ۲۶

## آسان

### ۱. Fullscreen toggle
کلید F برای fullscreen — canvas باید fullscreen شود و resize کار کند.

### ۲. Orientation change
device orientation تغییر کند → camera aspect و FOV به‌روز شود.

## متوسط

### ۳. Container resize
canvas را داخل یک div با size بگذارید — ResizeObserver استفاده کنید.

### ۴. Adaptive shadows
در mobile shadows را خاموش کنید — `renderer.shadowMap.enabled = false`.

## سخت

### ۵. Dynamic pixel ratio
بر اساس FPS، pixelRatio را dynamically تغییر دهید (adaptive quality).

### ۶. Multi-canvas layout
دو canvas در یک صفحه — هر کدام renderer جداگانه با shared resize handler.

## خیلی سخت

### ۷. WebGL context loss handling
`webglcontextlost` event را handle کنید — attempt restore.
