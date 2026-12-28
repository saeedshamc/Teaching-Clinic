# تمرین‌های جلسهٔ ۱۵

## آسان

### ۱. Custom cone
یک cone geometry با base دلخواه ( Pentagon به‌جای دایره) بسازید.

### ۲. Twisted plane
یک PlaneGeometry بگیرید و vertices را طوری twist کنید که بر اساس Y بچرخند.

## متوسط

### ۳. Terrain generator
یک terrain با `createNoise`-like function بسازید: height = combination of sines. segments را بالاتر ببرید.

### ۴. Custom attributes
یک BufferGeometry بسازید که یک custom attribute `aColor` (vec3 per vertex) داشته باشد و در shader از آن استفاده کنید.

## سخت

### ۵. Parametric surface
یک Klein bottle یا torus knot surface بسازید با parametric equations.

### ۶. Geometry morphing
دو geometry بسازید و vertices را با lerp بین آن‌ها interpolate کنید.

## خیلی سخت

### ۷. Adaptive terrain LOD
یک terrain بسازید که بر اساس فاصله از camera، segments کمتر/بیشتر داشته باشد (simple LOD).
