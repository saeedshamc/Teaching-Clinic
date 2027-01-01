# تمرین‌های جلسهٔ ۱۴۳

## آسان

### ۱. Build config
`viteProductionConfig()` چه برمی‌گرداند؟ آیا minify=true است؟

### ۲. Bundle analysis
۳ file با sizeهای مختلف بسازید — `analyzeBundle()` چه برمی‌گرداند؟

## متوسط

### ۳. Chunk recommendation
entry points با three و react بسازید — `recommendChunks()` چه پیشنهاد می‌دهد؟

### ۴. Size targets
یک analysis با jsSize=600 بسازید — `checkBuildTargets()` چه می‌گوید؟

## سخت

### ۵. Custom config
یک Vite config برای Next.js بسازید — با proper splitting.

### ۶. Asset optimization
یک asset checklist بسازید — کدام assets باید optimize شوند؟

## خیلی سخت

### ۷. CI build check
یک function بنویسید که build output را check کند و fail اگر size > target.

### ۸. Progressive loading
یک system طراحی کنید که heavy assets را progressive load کند.
