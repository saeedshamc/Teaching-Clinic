# جلسه ۸۷ — مقایسهٔ روش‌های State Management

## اهداف یادگیری
- مقایسهٔ setState, Provider, Riverpod, Bloc, GetX
- Performance considerations
- Learning curve
- Community و ecosystem
- Testing
- Best practices برای هر روش
- Migration path بین روش‌ها

## پیش‌نیازها
- جلسه‌های ۸۱–۸۶

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Comparison Table

| روش | Complexity | Learning Curve | Performance | Testing | Community |
|-----|-----------|----------------|-------------|---------|-----------|
| setState | Low | Easy | Good for small | Hard | Built-in |
| InheritedWidget | Medium | Medium | Excellent | Medium | Built-in |
| Provider | Medium | Easy | Good | Easy | Large |
| Riverpod | High | Medium | Excellent | Excellent | Growing |
| Bloc | High | Steep | Excellent | Excellent | Large |
| GetX | Medium | Easy | Good | Medium | Medium |

### When to use what
- **setState**: simple local state, prototypes
- **Provider**: medium apps, simple state
- **Riverpod**: large apps, complex state, testability
- **Bloc**: enterprise apps, strict architecture
- **GetX**: rapid development, small-medium apps

## کد مهم

`lib/main.dart` — دموی همهٔ روش‌ها با همان counter example.

## جمع‌بندی
هیچ روش «بهترین» نیست — انتخاب بر اساس complexity و team preference است.

**جلسهٔ بعد:** انتخاب استراتژی.
