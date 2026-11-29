# پاسخ تمرین‌های جلسه ۲۸

## آسان
```dart
class Person implements Comparable<Person> {
  String name; int age;
  Person(this.name, this.age);
  @override int compareTo(Person other) => age.compareTo(other.age);
}
var people = [Person('Ali',30), Person('Sara',25)];
people.sort((a,b) => a.name.compareTo(b.name));
```

## متوسط
```dart
class Product {
  String name, category; double price;
  Product(this.name, this.price, this.category);
}
var products = [...];
products.sort((a, b) {
  int cmp = a.price.compareTo(b.price);
  if (cmp != 0) return cmp;
  return a.name.compareTo(b.name);
});
```

## سخت
```dart
products.sort((a, b) {
  int cmp = a.category.compareTo(b.category);
  if (cmp != 0) return cmp;
  cmp = a.price.compareTo(b.price);
  if (cmp != 0) return cmp;
  return a.name.compareTo(b.name);
});

// نزولی
products.sort((a,b) => b.price.compareTo(a.price));
```
