import 'package:flutter_test/flutter_test.dart';
import 'package:session128/main.dart';

void main() {
  group('ShoppingCart Project', () {
    late ShoppingCart cart;

    setUp(() {
      cart = ShoppingCart();
    });

    test('add single item', () {
      cart.add(const Item('Apple', 1.50));
      expect(cart.itemCount, 1);
      expect(cart.total, 1.50);
    });

    test('add multiple items', () {
      cart.add(const Item('Apple', 1.50));
      cart.add(const Item('Banana', 0.75));
      cart.add(const Item('Orange', 2.00, 2));
      expect(cart.itemCount, 3);
      expect(cart.total, closeTo(6.25, 0.001));
    });

    test('clear removes all items', () {
      cart.add(const Item('Apple', 1.50));
      cart.add(const Item('Banana', 0.75));
      cart.clear();
      expect(cart.itemCount, 0);
      expect(cart.total, 0.0);
    });

    test('empty cart total is zero', () {
      expect(cart.total, 0.0);
    });

    test('item with quantity multiplies price', () {
      const item = Item('Apple', 1.50, 3);
      expect(item.total, 4.50);
    });

    test('items list is unmodifiable', () {
      cart.add(const Item('Apple', 1.50));
      expect(() => cart.items.clear(), throwsUnsupportedError);
    });

    test('total with zero quantity', () {
      const item = Item('Free', 0.0, 0);
      cart.add(item);
      expect(cart.total, 0.0);
    });
  });

  group('Calculator Project', () {
    late Calculator calc;

    setUp(() {
      calc = Calculator();
    });

    test('add', () => expect(calc.add(2, 3), 5));
    test('subtract', () => expect(calc.subtract(10, 4), 6));
    test('divide', () => expect(calc.divide(10, 2), 5.0));
    test('divide by zero throws', () {
      expect(() => calc.divide(1, 0), throwsArgumentError);
    });
  });
}
