# پروژهٔ جلسه ۲۳ — سیستم نمره با enum

## صورت پروژه
یک سیستم grading بسازید:
- `enum LetterGrade { A, B, C, D, F }` با `minScore` و `description`
- `enum GradeType { exam, quiz, assignment }` با `weight`
- کلاس `Grade` که `score`, `type`, `letterGrade` را نگه دارد
- `Grade.fromScore(int score)` factory
- `weightedAverage(List<Grade>)` که میانگین وزنی حساب کند

خروجی نمونه:
```
Exam: 95 → A (weight 0.4)
Quiz: 80 → B (weight 0.2)
...
Weighted average: 87.5
```

## پاسخ
`solution/main.dart`
