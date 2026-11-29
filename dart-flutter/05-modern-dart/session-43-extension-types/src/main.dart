// Extension Types — جلسه ۴۳
// اجرا: dart run src/main.dart

// ---------- basic extension type ----------
extension type UserId(int value) {
  String get display => 'User#$value';
}

extension type ProductId(int value) {}

// ---------- money ----------
extension type Money(int cents) {
  static Money fromDollars(double dollars) =>
      Money((dollars * 100).round());

  double get dollars => cents / 100;

  Money operator +(Money other) => Money(cents + other.cents);
  Money operator -(Money other) => Money(cents - other.cents);
  bool operator <(Money other) => cents < other.cents;
  bool operator >=(Money other) => cents >= other.cents;

  String get display => '\$${dollars.toStringAsFixed(2)}';
}

// ---------- temperature ----------
extension type Celsius(double degrees) {
  double get fahrenheit => degrees * 9 / 5 + 32;

  Celsius operator +(Celsius other) => Celsius(degrees + other.degrees);
}

// ---------- distance ----------
extension type Meters(double value) {
  static Meters fromKilometers(double km) => Meters(km * 1000);
  static Meters fromMiles(double miles) => Meters(miles * 1609.34);

  double get kilometers => value / 1000;
  double get miles => value / 1609.34;

  Meters operator +(Meters other) => Meters(value + other.value);
}

// ---------- functions using extension types ----------
void deleteUser(UserId id) {
  print('Deleting ${id.display}');
}

void chargeCustomer(Money amount) {
  print('Charging ${amount.display}');
}

bool canAfford(Money balance, Money price) {
  return balance >= price;
}

void main() {
  // ---------- UserId ----------
  print('--- UserId ---');
  var userId = UserId(42);
  print(userId.display);
  deleteUser(userId);
  // deleteUser(42); // ERROR: int is not UserId

  var productId = ProductId(100);
  print('Product: ${productId.value}');

  // ---------- Money ----------
  print('\n--- Money ---');
  var price = Money.fromDollars(29.99);
  var discount = Money.fromDollars(5.00);
  var finalPrice = price - discount;
  print('Price: ${price.display}, Discount: ${discount.display}, Final: ${finalPrice.display}');

  var balance = Money.fromDollars(50.00);
  print('Can afford? ${canAfford(balance, price)}');
  chargeCustomer(price);

  // ---------- Temperature ----------
  print('\n--- Temperature ---');
  var temp = Celsius(25);
  print('25°C = ${temp.fahrenheit.toStringAsFixed(1)}°F');
  var hotter = temp + Celsius(10);
  print('25°C + 10°C = ${hotter.degrees}°C');

  // ---------- Distance ----------
  print('\n--- Distance ---');
  var dist1 = Meters.fromKilometers(5);
  var dist2 = Meters.fromMiles(3);
  var total = dist1 + dist2;
  print('5km = ${dist1.kilometers}km');
  print('3 miles = ${dist2.kilometers.toStringAsFixed(2)}km');
  print('Total: ${total.kilometers.toStringAsFixed(2)}km');

  print('\nDone');
}
