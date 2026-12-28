# تمرین‌های جلسهٔ ۲۳

## آسان

### ۱. Hover tooltip
وقتی mouse روی object برود، نام آن را در HTML tooltip نشان دهید.

### ۲. Multi-select
با Ctrl+click چند object را انتخاب کنید — selected array نگه دارید.

## متوسط

### ۳. Drag and drop
یک object را با mouse drag کنید — raycast برای grab point، سپس move با plane.

### ۴. Ground click
وقتی روی ground کلیک شد، یک marker (sphere کوچک) در آن نقطه بگذارید.

## سخت

### ۵. Sprite picking
برای sprites از `raycaster.params.Sprite.threshold` استفاده کنید.

### ۶. Raycast filtering
فقط objectهایی که `userData.pickable === true` هستند را raycast کنید.

## خیلی سخت

### ۷. GPU raycasting (WebGPU)
یک compute shader بنویسید که ray-scene intersection را در GPU انجام دهد.
