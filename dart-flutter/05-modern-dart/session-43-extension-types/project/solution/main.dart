// Unit System — پاسخ پروژهٔ جلسه ۴۳
extension type Length(double meters) {
  static Length fromKilometers(double km) => Length(km * 1000);
  static Length fromMiles(double miles) => Length(miles * 1609.34);
  static Length fromFeet(double feet) => Length(feet * 0.3048);

  double get kilometers => meters / 1000;
  double get miles => meters / 1609.34;
  double get feet => meters / 0.3048;

  Length operator +(Length other) => Length(meters + other.meters);
  Length operator -(Length other) => Length(meters - other.meters);
  bool operator <(Length other) => meters < other.meters;
}

extension type Weight(double grams) {
  static Weight fromKilograms(double kg) => Weight(kg * 1000);
  static Weight fromPounds(double lbs) => Weight(lbs * 453.592);

  double get kilograms => grams / 1000;
  double get pounds => grams / 453.592;

  Weight operator +(Weight other) => Weight(grams + other.grams);
}

extension type Temperature(double celsius) {
  static Temperature fromFahrenheit(double f) => Temperature((f - 32) * 5 / 9);

  double get fahrenheit => celsius * 9 / 5 + 32;
  double get kelvin => celsius + 273.15;
}

class UnitConverter {
  static String formatLength(Length l) {
    return '${l.kilometers.toStringAsFixed(2)} km (${l.miles.toStringAsFixed(2)} mi)';
  }

  static String formatWeight(Weight w) {
    return '${w.kilograms.toStringAsFixed(2)} kg (${w.pounds.toStringAsFixed(2)} lbs)';
  }

  static String formatTemp(Temperature t) {
    return '${t.celsius.toStringAsFixed(1)}°C (${t.fahrenheit.toStringAsFixed(1)}°F)';
  }
}

void main() {
  var length = Length.fromKilometers(5);
  print('Length: ${UnitConverter.formatLength(length)}');

  var weight = Weight.fromKilograms(1);
  print('Weight: ${UnitConverter.formatWeight(weight)}');

  var temp = Temperature(25);
  print('Temp: ${UnitConverter.formatTemp(temp)}');

  var tempF = Temperature.fromFahrenheit(77);
  print('77°F = ${UnitConverter.formatTemp(tempF)}');
}
