# تمرین‌های جلسهٔ ۳۱

## آسان

### ۱. Clearcoat slider
یک range input اضافه کنید که clearcoat را 0-1 تغییر دهد روی یک sphere.

### ۲. Env intensity per material
دو sphere با envMapIntensity متفاوت (0.5 و 2.0) بسازید.

## متوسط

### ۳. Brushed metal
یک material بسازید که metalness=1، roughness=0.5، و anisotropy شبیه‌سازی کند (با texture).

### ۴. Frosted glass
یک glass material با roughness=0.4 بسازید — باید matte به نظر برسد.

## سخت

### ۵. Planar reflection
یک `Reflector` برای floor بسازید که objects را mirror کند.

### ۶. Multi-layer clearcoat
یک material با دو لایهٔ clearcoat بسازید (base + mid + top).

## خیلی سخت

### ۷. Custom reflection shader
یک shader بنویسید که بر اساس view angle، reflection strength را تغییر دهد (Fresnel).
