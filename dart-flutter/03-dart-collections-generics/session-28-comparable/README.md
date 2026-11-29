# جلسه ۲۸ — Comparable و Sorting در Dart

## اهداف یادگیری
- `Comparable` interface را پیاده کنید
- `compareTo` برای custom sorting
- `sort` با comparator function
- natural vs custom ordering

## پیش‌نیازها
- جلسهٔ ۲۷

## مدت زمان پیشنهادی
۵۰ دقیقه

## درس

### Comparable
```dart
class Student implements Comparable<Student> {
  String name;
  int grade;
  Student(this.name, this.grade);

  @override
  int compareTo(Student other) => grade.compareTo(other.grade);
}

var students = [Student('Ali', 85), Student('Sara', 92)];
students.sort();   // بر اساس grade
```

### comparator function
```dart
students.sort((a, b) => a.name.compareTo(b.name));   // بر اساس نام
students.sort((a, b) => b.grade.compareTo(a.grade));  // نزولی
```

### sorted (غیر mutating)
```dart
var sorted = List.of(students)..sort((a,b) => a.grade.compareTo(b.grade));
```

## کد مهم

`src/main.dart` — Student/Product با compareTo + sort variants.

## خطاها
- `compareTo` باید -1/0/1 برگرداند (نه boolean)
- `sort` mutating است — روی لیست اصلی اثر می‌گذارد
- inconsistent compareTo → unpredictable sort

## جمع‌بندی
- `Comparable<T>` با `compareTo`
- `sort()` برای in-place، comparator برای custom
- natural ordering با Comparable
- multi-key sort با chained comparators

**جلسهٔ بعد:** Collection literals.
