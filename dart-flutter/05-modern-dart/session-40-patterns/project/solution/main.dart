// AST Evaluator — پاسخ پروژهٔ جلسه ۴۰
sealed class Expr {}
class Num extends Expr {
  final double value;
  Num(this.value);
}
class Add extends Expr {
  final Expr left, right;
  Add(this.left, this.right);
}
class Sub extends Expr {
  final Expr left, right;
  Sub(this.left, this.right);
}
class Mul extends Expr {
  final Expr left, right;
  Mul(this.left, this.right);
}
class Div extends Expr {
  final Expr left, right;
  Div(this.left, this.right);
}

double eval(Expr expr) {
  return switch (expr) {
    Num(value: var v) => v,
    Add(left: var l, right: var r) => eval(l) + eval(r),
    Sub(left: var l, right: var r) => eval(l) - eval(r),
    Mul(left: var l, right: var r) => eval(l) * eval(r),
    Div(left: var l, right: var r) => eval(l) / eval(r),
  };
}

String toString(Expr expr) {
  return switch (expr) {
    Num(value: var v) => '$v',
    Add(left: var l, right: var r) => '(${toString(l)} + ${toString(r)})',
    Sub(left: var l, right: var r) => '(${toString(l)} - ${toString(r)})',
    Mul(left: var l, right: var r) => '(${toString(l)} * ${toString(r)})',
    Div(left: var l, right: var r) => '(${toString(l)} / ${toString(r)})',
  };
}

void main() {
  // (2 + 3) * 4
  var expr = Mul(Add(Num(2), Num(3)), Num(4));
  print('Expression: ${toString(expr)}');
  print('Result: ${eval(expr)}');

  // 10 - (2 * 3)
  var expr2 = Sub(Num(10), Mul(Num(2), Num(3)));
  print('\nExpression: ${toString(expr2)}');
  print('Result: ${eval(expr2)}');
}
