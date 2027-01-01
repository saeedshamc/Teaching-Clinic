# تمرین‌های جلسهٔ ۱۰۹

## آسان

### ۱. Capability detection
`detectCapabilities()` را با mock env تست کنید.

### ۲. Backend choice
برای هر ترکیب capabilities، `chooseBackend()` را تست کنید.

## متوسط

### ۳. Fallback chain
`RendererFallback` را بسازید و chain را verify کنید.

### ۴. Scene adaptation
یک scene با objects در سطوح مختلف complexity بسازید و برای هر tier adapt کنید.

## سخت

### ۵. Progressive enhancement
یک renderer بنویسید که WebGPU → WebGL2 → WebGL1 → Canvas2D را امتحان کند.

### ۶. DPR strategy
یک strategy بنویسید که بر اساس FPS واقعی DPR را adjust کند — dynamic resolution.

## خیلی سخت

### ۷. Feature matrix
یک feature matrix بسازید که capabilities را به features mapping کند — مثلاً `floatTextures → HDR rendering`.

### ۸. Degradation UX
یک UI بنویسید که به کاربر بگوید «برای تجربهٔ بهتر، مرورگر خود را آپدیت کنید».
