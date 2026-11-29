// Comparable و Sorting — جلسه ۲۸
// اجرا: dart run src/main.dart

class Student implements Comparable<Student> {
  String name;
  int grade;
  Student(this.name, this.grade);

  @override
  int compareTo(Student other) => grade.compareTo(other.grade);

  @override
  String toString() => '$name: $grade';
}

class Product {
  String name;
  double price;
  Product(this.name, this.price);
  @override String toString() => '$name: \$$price';
}

void main() {
  // ---------- Comparable sort ----------
  var students = [
    Student('Ali', 85),
    Student('Sara', 92),
    Student('Reza', 78),
    Student('Mina', 95),
  ];
  print('original: $students');
  students.sort();   // natural — by grade
  print('sorted by grade: $students');

  // ---------- comparator function ----------
  var byName = List.of(students)..sort((a, b) => a.name.compareTo(b.name));
  print('sorted by name: $byName');

  var byGradeDesc = List.of(students)..sort((a, b) => b.grade.compareTo(a.grade));
  print('sorted by grade desc: $byGradeDesc');

  // ---------- products ----------
  var products = [
    Product('Laptop', 999.99),
    Product('Mouse', 25.50),
    Product('Keyboard', 75.00),
    Product('Monitor', 299.99),
  ];
  print('\nproducts: $products');
  products.sort((a, b) => a.price.compareTo(b.price));
  print('by price asc: $products');
  products.sort((a, b) => b.price.compareTo(a.price));
  print('by price desc: $products');
  products.sort((a, b) => a.name.compareTo(b.name));
  print('by name: $products');

  // ---------- multi-key sort ----------
  var mixed = [
    Student('Ali', 85), Student('Sara', 85), Student('Reza', 78),
  ];
  mixed.sort((a, b) {
    int cmp = a.grade.compareTo(b.grade);
    if (cmp != 0) return cmp;
    return a.name.compareTo(b.name);
  });
  print('multi-key (grade then name): $mixed');
}
