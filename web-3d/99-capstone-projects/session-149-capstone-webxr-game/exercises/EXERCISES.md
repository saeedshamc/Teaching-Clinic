# تمرین‌های جلسهٔ ۱۴۹

## آسان

### ۱. Session creation
`createXRSession()` را صدا بزنید — چه state دارد؟

### ۲. Start session
`startXRSession()` را صدا بزنید — چه تغییری می‌کند؟

## متوسط

### ۳. Controller input
یک controller با axes=[0,0,0.5,0] بسازید — `updateControllerInput()` چه velocity می‌دهد؟

### ۴. Entity update
یک projectile با velocity بسازید — `updateGameEntities()` آن را حرکت می‌دهد؟

## سخت

### ۵. Collision detection
یک projectile و enemy نزدیک هم بسازید — `checkCollisions()` چه برمی‌گرداند؟

### ۶. Scoring
چند kill و death اضافه کنید — `updateScore()` چه محاسبه می‌کند؟

## خیلی سخت

### ۷. Full game loop
یک complete game loop بسازید — spawn enemies, update, collide, score.

### ۸. Multiplayer
یک system طراحی کنید که چند player را پشتیبانی کند — shared state, sync.
