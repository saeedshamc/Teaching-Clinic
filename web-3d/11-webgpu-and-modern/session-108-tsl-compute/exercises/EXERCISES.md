# تمرین‌های جلسهٔ ۱۰۸

## آسان

### ۱. TSL eval
یک TSL graph `add(mul(2,3), sin(0))` بسازید و eval کنید — باید ۶ باشد.

### ۲. Compute dispatch
یک buffer ۱۰۰ element بسازید و compute dispatch را روی آن اجرا کنید.

## متوسط

### ۳. Fresnel graph
یک fresnel graph بسازید و در uv=(0.5,0.5) eval کنید.

### ۴. Wave displacement
`sin(uv.x * 10 + time)` را به‌صورت TSL graph بسازید و در time=0 eval کنید.

## سخت

### ۵. Particle sim
`simulateParticles` را با ۱۰۰۰ particle اجرا کنید — آیا stable است؟

### ۶. Custom node type
یک node type جدید (`'myCustom'`) اضافه کنید که `evalNode` آن را پشتیبانی کند.

## خیلی سخت

### ۷. TSL optimizer
یک TSL graph را traverse کنید و nodeهای unused را حذف کنید.

### ۸. WGSL generator
یک TSL graph را به WGSL string compile کنید — حداقل برای math nodes.
