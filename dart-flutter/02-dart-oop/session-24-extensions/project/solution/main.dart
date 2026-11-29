// String Utilities — پاسخ پروژهٔ جلسه ۲۴
extension StringUtils on String {
  bool get isEmail => RegExp(r'^[\w.-]+@[\w.-]+\.\w+$').hasMatch(this);
  bool get isPhone => RegExp(r'^\+?[\d\s-]{7,15}$').hasMatch(this);

  String get toSlug => toLowerCase()
      .replaceAll(RegExp(r'[^a-z0-9\s-]'), '')
      .replaceAll(RegExp(r'[\s_]+'), '-')
      .replaceAll(RegExp(r'-+'), '-')
      .trim();

  String mask({int visibleStart = 1, int visibleEnd = 4}) {
    if (length <= visibleStart + visibleEnd) return this;
    return substring(0, visibleStart) +
        '*' * (length - visibleStart - visibleEnd) +
        substring(length - visibleEnd);
  }

  String truncate(int max) {
    if (length <= max) return this;
    return '${substring(0, max - 3)}...';
  }
}

void main() {
  print('ali@mail.com'.isEmail);       // true
  print('not-an-email'.isEmail);       // false
  print('09123456789'.isPhone);        // true
  print('+98 912 345 6789'.isPhone);   // true
  print('Ali Rezaei Dev'.toSlug);      // ali-rezaei-dev
  print('1234567890'.mask());          // 1******7890
  print('This is a very long string'.truncate(15));  // This is a very...
}
