// ماشین‌حساب چندعملگری — پاسخ پروژهٔ جلسه ۱۹
abstract class Operation {
  num compute(num a, num b);
  String get symbol;
}

class AddOperation extends Operation {
  @override num compute(num a, num b) => a + b;
  @override String get symbol => '+';
}

class SubtractOperation extends Operation {
  @override num compute(num a, num b) => a - b;
  @override String get symbol => '-';
}

class MultiplyOperation extends Operation {
  @override num compute(num a, num b) => a * b;
  @override String get symbol => '*';
}

class DivideOperation extends Operation {
  @override num compute(num a, num b) {
    if (b == 0) throw ArgumentError('Cannot divide by zero');
    return a / b;
  }
  @override String get symbol => '/';
}

class Calculator {
  num calculate(Operation op, num a, num b) {
    try {
      return op.compute(a, b);
    } on ArgumentError catch (e) {
      print('Error: ${e.message}');
      return double.nan;
    }
  }
}

void main() {
  var calc = Calculator();
  var ops = <Operation>[AddOperation(), SubtractOperation(), MultiplyOperation(), DivideOperation()];
  num a = 10, b = 3;
  for (var op in ops) {
    print('$a ${op.symbol} $b = ${calc.calculate(op, a, b)}');
  }
}
