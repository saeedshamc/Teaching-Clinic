# تمرین‌های جلسهٔ ۱۰۷

## آسان

### ۱. Renderer init
یک `WebGPURendererManager` بسازید و backend را چک کنید.

### ۲. Force backend
`backend: 'webgpu'` و `forceWebGL: true` را تست کنید — کدام wins؟

## متوسط

### ۳. TSL graph
یک TSL graph برای `mix(red, blue, uv.x)` بسازید.

### ۴. Compute node
یک compute node برای particle update تعریف کنید — bindings را چک کنید.

## سخت

### ۵. Fresnel material
یک fresnel glow material با TSL بسازید — `pow(1-dot(N,V), 3)`.

### ۶. Wave displacement
یک vertex displacement با `sin(uv.x * freq + time)` بسازید.

## خیلی سخت

### ۷. Migration script
یک migration guide بنویسید که `WebGLRenderer` → `WebGPURenderer` را automatic انجام دهد.

### ۸. TSL → WGSL
یک TSL graph را به WGSL manual compile کنید — آیا قابل فهم است؟
