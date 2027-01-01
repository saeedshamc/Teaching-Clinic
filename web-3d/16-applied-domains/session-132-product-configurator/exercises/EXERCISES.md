# تمرین‌های جلسهٔ ۱۳۲

## آسان

### ۱. Initial state
یک product با ۲ option بسازید — `createInitialState()` چه برمی‌گرداند؟

### ۲. Price calculation
basePrice=100, variant deltas=[+20, -10, +5] — `calculatePrice()` چقدر است؟

## متوسط

### ۳. Variant selection
`selectVariant()` را صدا بزنید — آیا state تغییر می‌کند؟ آیا immutable است؟

### ۴. URL serialization
یک config را serialize و deserialize کنید — آیا round-trip می‌شود؟

## سخت

### ۵. Validation
یک config با option missing بسازید — `validateConfig()` چه می‌گوید؟

### ۶. Complex product
یک product با ۴ option (color, material, size, feature) بسازید — آیا همه کار می‌کنند؟

## خیلی سخت

### ۷. Three.js integration
یک function بنویسید که variant selection را به material/texture swap تبدیل کند.

### ۸. Config history
یک undo/redo system برای config changes بسازید.
