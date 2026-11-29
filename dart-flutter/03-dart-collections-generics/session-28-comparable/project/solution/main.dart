// Report Card — پاسخ پروژهٔ جلسه ۲۸
class Student implements Comparable<Student> {
  String name;
  double gpa;
  int gradeLevel;
  Student(this.name, this.gpa, this.gradeLevel);

  @override
  int compareTo(Student other) {
    int cmp = gradeLevel.compareTo(other.gradeLevel);
    if (cmp != 0) return cmp;
    return gpa.compareTo(other.gpa);
  }

  @override String toString() => '$name(${gpa})';
}

void main() {
  var students = <Student>[
    Student('Ali', 3.8, 12),
    Student('Mina', 3.9, 11),
    Student('Sara', 3.5, 12),
    Student('Reza', 3.7, 10),
    Student('Niloofar', 4.0, 12),
  ];

  print('=== Report Card ===');

  var byName = List.of(students)..sort((a,b) => a.name.compareTo(b.name));
  print('By name: $byName');

  var byGpa = List.of(students)..sort((a,b) => b.gpa.compareTo(a.gpa));
  print('By GPA: $byGpa');

  var byLevel = List.of(students)..sort();   // natural — level then gpa
  print('By level+GPA: $byLevel');

  var top3 = byGpa.take(3).toList();
  print('Top 3: $top3');
}
