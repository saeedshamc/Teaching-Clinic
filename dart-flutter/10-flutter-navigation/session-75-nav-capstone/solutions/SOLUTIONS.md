# پاسخ تمرین‌های جلسه ۷۵

## آسان
```dart
// Add to cart
onPressed: () => appState._addToCart(product),

// Checkout
context.push('/checkout'), // redirect به login اگر !_loggedIn
```

## متوسط
```dart
// Product reviews
GoRoute(
  path: '/shop/:id/reviews',
  builder: (context, state) => ReviewsPage(productId: state.pathParameters['id']!),
)

// Auth guard
redirect: (context, state) {
  if (state.uri.path == '/checkout' && !_loggedIn) return '/login';
  return null;
}
```

## سخت
```dart
// Order history
GoRoute(path: '/orders', builder: (context, state) => OrdersPage())

// Deep link
// https://example.com/shop/123 → Product Detail
```
