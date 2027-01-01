# تمرین‌های جلسهٔ ۱۰۶

## آسان

### ۱. Feature detection
`detectWebGPU()` را تست کنید — با و بدون `navigator.gpu`.

### ۲. Feature list
لیست features را چاپ کنید و stable vs experimental را جدا کنید.

## متوسط

### ۳. Adapter request
یک `GPUAdapterManager` بسازید و adapter را request کنید.

### ۴. Device with limits
یک device با requiredLimits request کنید — اگر limit کم باشد reject شود.

## سخت

### ۵. WGSL validator
یک WGSL shader بنویسید و ساختار آن را parse کنید — آیا `@vertex` و `@fragment` دارد؟

### ۶. Fallback logic
یک function بنویسید که WebGPU باشد → WebGPU path، نباشد → WebGL path.

## خیلی سخت

### ۷. Compare APIs
WebGPU و WebGL را برای یک کار خاص (مثلاً render a triangle) مقایسه کنید — کد side by side.

### ۸. Experimental gate
یک feature experimental (مثل ray-tracing) را فقط اگر stable شد فعال کنید — config-driven.
