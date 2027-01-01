# تمرین‌های جلسهٔ ۱۲۳

## آسان

### ۱. Sphere visibility
یک sphere در origin با radius=1 بسازید — آیا با plane x>=0 visible است؟

### ۲. LOD selection
`pickLod()` را برای distanceهای مختلف تست کنید.

## متوسط

### ۳. Frustum planes
یک identity viewProj matrix بسازید — `frustumPlanesFromViewProj()` چه برمی‌گرداند؟

### ۴. Occlusion detection
یک دیوار در z=50 بگذارید و object در z=100 — آیا occluded می‌شود؟

## سخت

### ۵. Hysteresis tuning
`LodHysteresis` را با hysteresis=0.5 تست کنید — چه رفتاری دارد؟

### ۶. Screen-space LOD
یک object با size=1 در distance=10 — چند pixel می‌شود؟ با fov=60 و viewport=800.

## خیلی سخت

### ۷. GPU occlusion query
یک PBO-based occlusion query system طراحی کنید — query pool و async readback.

### ۸. Hierarchical culling
یک octree بسازید که objectها را spatial partition کند — cull کل subtree.
