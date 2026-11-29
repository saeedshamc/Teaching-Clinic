# پروژهٔ جلسه ۲۲ — Gaming Character با Mixin

## صورت پروژه
یک سیستم gaming character بسازید:
- `mixin Jumpable` → `jump()`
- `mixin Flyable` → `fly()`
- `mixin Swimmable` → `swim()`
- `Character` base با `name`, `health`
- `Hero` با هر سه mixin
- `Enemy` فقط `Jumpable`

خروجی:
```
Hero jumps, flies, swims — health: 100
Enemy jumps — health: 50
```

## پاسخ
`solution/main.dart`
