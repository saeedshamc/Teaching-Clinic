// Prime Generator — پاسخ پروژهٔ جلسه ۲۷
bool isPrime(int n) {
  if (n < 2) return false;
  for (var i = 2; i * i <= n; i++) {
    if (n % i == 0) return false;
  }
  return true;
}

Iterable<int> primes() sync* {
  var n = 2;
  while (true) {
    if (isPrime(n)) yield n;
    n++;
  }
}

Iterable<int> primesUpTo(int max) sync* {
  for (var n = 2; n <= max; n++) {
    if (isPrime(n)) yield n;
  }
}

void main() {
  print('first 10 primes: ${primes().take(10).toList()}');
  print('primes up to 30: ${primesUpTo(30).toList()}');
  print('primes 20-50: ${primesUpTo(50).skipWhile((p) => p < 20).takeWhile((p) => p <= 50).toList()}');
}
