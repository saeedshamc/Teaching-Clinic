# پروژهٔ جلسه ۲۸ — Student Report Card

## صورت پروژه
یک report card بسازید:
- `class Student implements Comparable<Student>` با `name`, `gpa`, `gradeLevel`
- `compareTo` بر اساس `gradeLevel` سپس `gpa`
- `sort` بر اساس نام، GPA، gradeLevel
- `topStudents(n)` — n تای برتر بر اساس GPA

خروجی:
```
=== Report Card ===
By name: Ali(3.8), Mina(3.9), Sara(3.5)...
By GPA: Mina(3.9), Ali(3.8)...
Top 3: Mina(3.9), Ali(3.8), Sara(3.5)
```

## پاسخ
`solution/main.dart`
