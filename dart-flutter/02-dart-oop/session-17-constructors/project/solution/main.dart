// MyDate — پاسخ پروژهٔ جلسه ۱۷
class MyDate {
  final int _year, _month, _day;

  MyDate(int year, int month, int day)
      : _year = year,
        _month = month,
        _day = day {
    if (month < 1 || month > 12) throw ArgumentError('month must be 1-12');
    if (day < 1 || day > 31) throw ArgumentError('day must be 1-31');
  }

  int get year => _year;
  int get month => _month;
  int get day => _day;

  bool isLeapYear() {
    return (_year % 4 == 0 && _year % 100 != 0) || _year % 400 == 0;
  }

  @override
  String toString() =>
      '${_year.toString().padLeft(4, '0')}-${_month.toString().padLeft(2, '0')}-${_day.toString().padLeft(2, '0')}';
}

void main() {
  var d1 = MyDate(2024, 2, 29);
  print('$d1, leap: ${d1.isLeapYear()}');
  var d2 = MyDate(2023, 12, 25);
  print('$d2, leap: ${d2.isLeapYear()}');
}
