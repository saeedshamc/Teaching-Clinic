# جلسه ۷۸ — Hero و Transitions

## اهداف یادگیری
- Hero widget برای shared element transitions
- Hero tag و flight animation
- PageRouteBuilder برای custom transitions
- FadeTransition, SlideTransition, ScaleTransition
- Custom page transitions
- HeroMode برای nested navigators
- Hero با images و complex widgets

## پیش‌نیازها
- جلسه ۷۷ (AnimationController)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### Hero — shared element
```dart
// List page
Hero(
  tag: 'product-1',
  child: Image.network(url),
)

// Detail page
Hero(
  tag: 'product-1',
  child: Image.network(url), // same tag → flight animation
)
```

### PageRouteBuilder — custom transition
```dart
Navigator.push(
  context,
  PageRouteBuilder(
    pageBuilder: (context, animation, secondaryAnimation) => DetailPage(),
    transitionsBuilder: (context, animation, secondaryAnimation, child) {
      return FadeTransition(opacity: animation, child: child);
    },
    transitionDuration: Duration(milliseconds: 300),
  ),
);
```

### SlideTransition
```dart
transitionsBuilder: (context, animation, secondaryAnimation, child) {
  final offsetAnimation = Tween<Offset>(
    begin: Offset(1, 0),
    end: Offset.zero,
  ).animate(CurvedAnimation(parent: animation, curve: Curves.easeOut));
  return SlideTransition(position: offsetAnimation, child: child);
}
```

## کد مهم

`lib/main.dart` — Hero animation بین list و detail + custom transitions.

## Legacy note
`Hero` هنوز مدرن است — برای complex transitions از `PageRouteBuilder` یا `go_router` با custom transitions استفاده کنید.

## خطاهای رایج
- `Hero tag` باید unique باشد در هر route
- Hero بدون `MaterialApp` یا `Navigator` کار نمی‌کند
- `PageRouteBuilder` بدون `transitionDuration` → instant transition

## جمع‌بندی
Hero برای shared elements؛ PageRouteBuilder برای custom transitions.

**جلسهٔ بعد:** Lottie/Rive مقدماتی.
