# تمرین‌های جلسهٔ ۱۸

## آسان

### ۱. Follow target
یک object را طوری حرکت دهید که همیشه ۲ واحد جلوی target باشد (با getForward).

### ۲. Bounce ball
یک sphere بسازید که روی plane bounce کند — position.y را با sin  physics محاسبه کنید.

## متوسط

### ۳. Smooth camera follow
camera را طوری تنظیم کنید که target را با damping دنبال کند (نه snap).

### ۴. Spherical camera
camera را در spherical coordinates قرار دهید و با drag radius/theta/phi را تغییر دهید.

## سخت

### ۵. Transform gizmo simulation
یک object را با keyboard arrows rotate/translate کنید و matrixWorld را real-time print کنید.

### ۶. Local vs World debug
دو sphere nested بسازید، parent را rotate کنید و local vs world position difference را نشان دهید.

## خیلی سخت

### ۷. Custom damp function
`THREE.MathUtils.damp` را reimplement کنید و تفاوت آن با lerp را تست کنید.
