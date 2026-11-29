import 'package:flutter_test/flutter_test.dart';
import 'package:session128/main.dart';

void main() {
  group('Calculator', () {
    late Calculator calc;

    setUp(() {
      calc = Calculator();
    });

    test('add returns sum', () {
      expect(calc.add(2, 3), 5);
      expect(calc.add(-1, 1), 0);
      expect(calc.add(0, 0), 0);
    });

    test('subtract returns difference', () {
      expect(calc.subtract(10, 4), 6);
      expect(calc.subtract(0, 5), -5);
    });

    test('divide returns quotient', () {
      expect(calc.divide(10, 2), 5.0);
      expect(calc.divide(7, 2), 3.5);
    });

    test('divide by zero throws ArgumentError', () {
      expect(() => calc.divide(10, 0), throwsArgumentError);
    });
  });

  group('ShoppingCart', () {
    late ShoppingCart cart;

    setUp(() {
      cart = ShoppingCart();
    });

    tearDown(() {
      cart.clear();
    });

    test('empty cart has zero total', () {
      expect(cart.total, 0.0);
      expect(cart.itemCount, 0);
    });

    test('add item increases count', () {
      cart.add(const Item('Apple', 1.50));
      expect(cart.itemCount, 1);
      expect(cart.total, 1.50);
    });

    test('total sums all items', () {
      cart.add(const Item('Apple', 1.50));
      cart.add(const Item('Banana', 0.75, 2));
      expect(cart.total, closeTo(3.0, 0.001));
      expect(cart.itemCount, 2);
    });

    test('clear empties cart', () {
      cart.add(const Item('Apple', 1.50));
      cart.clear();
      expect(cart.itemCount, 0);
      expect(cart.total, 0.0);
    });

    test('items returns unmodifiable list', () {
      cart.add(const Item('Apple', 1.50));
      expect(() => cart.items.add(const Item('Banana', 0.75)),
          throwsUnsupportedError);
    });
  });

  group('Matchers', () {
    test('basic matchers', () {
      expect(2 + 2, equals(4));
      expect(5, greaterThan(3));
      expect('hello', contains('ell'));
      expect([1, 2, 3], containsAll([1, 3]));
      expect([1, 2, 3], hasLength(3));
      expect(null, isNull);
      expect(true, isTrue);
    });
  });
}
