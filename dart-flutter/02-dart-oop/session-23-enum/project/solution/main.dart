// سیستم نمره — پاسخ پروژهٔ جلسه ۲۳
enum LetterGrade {
  A(90, 'Excellent'),
  B(80, 'Good'),
  C(70, 'Average'),
  D(60, 'Below Average'),
  F(0, 'Failing');

  final int minScore;
  final String description;
  const LetterGrade(this.minScore, this.description);

  static LetterGrade fromScore(int score) {
    for (var g in values) {
      if (score >= g.minScore) return g;
    }
    return LetterGrade.F;
  }
}

enum GradeType {
  exam(0.4), quiz(0.2), assignment(0.3), participation(0.1);
  final double weight;
  const GradeType(this.weight);
}

class Grade {
  int score;
  GradeType type;
  LetterGrade get letterGrade => LetterGrade.fromScore(score);

  Grade(this.score, this.type);
}

double weightedAverage(List<Grade> grades) {
  double total = 0;
  double totalWeight = 0;
  for (var g in grades) {
    total += g.score * g.type.weight;
    totalWeight += g.type.weight;
  }
  return total / totalWeight;
}

void main() {
  var grades = <Grade>[
    Grade(95, GradeType.exam),
    Grade(80, GradeType.quiz),
    Grade(85, GradeType.assignment),
    Grade(90, GradeType.participation),
  ];
  for (var g in grades) {
    print('${g.type.name}: ${g.score} → ${g.letterGrade.name} (${g.letterGrade.description}) [weight ${g.type.weight}]');
  }
  print('Weighted average: ${weightedAverage(grades).toStringAsFixed(1)}');
}
