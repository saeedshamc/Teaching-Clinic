// Generics — جلسه ۲۶
// اجرا: dart run src/main.dart

// ---------- generic class ----------
class Box<T> {
  T value;
  Box(this.value);
  T get() => value;
  void set(T v) => value = v;
  @override String toString() => 'Box($value)';
}

// ---------- generic function ----------
T identity<T>(T value) => value;
T first<T>(List<T> list) => list.first;
T last<T>(List<T> list) => list.last;

// ---------- bounded generic ----------
T max<T extends num>(T a, T b) => a > b ? a : b;
T min<T extends num>(T a, T b) => a < b ? a : b;

// ---------- generic pair ----------
class Pair<A, B> {
  A first;
  B second;
  Pair(this.first, this.second);
  @override String toString() => 'Pair($first, $second)';
}

// ---------- generic repository ----------
class Repository<T> {
  final List<T> _items = [];
  void add(T item) => _items.add(item);
  T? find(bool Function(T) test) => _items.where(test).firstOrNull;
  List<T> getAll() => List.unmodifiable(_items);
  int get count => _items.length;
}

void main() {
  // ---------- generic class ----------
  var intBox = Box<int>(42);
  var strBox = Box<String>('hello');
  intBox.set(100);
  print('intBox: $intBox, strBox: $strBox');

  // ---------- generic functions ----------
  print('identity(42): ${identity(42)}');
  print('identity("hello"): ${identity('hello')}');
  print('first([1,2,3]): ${first([1,2,3])}');
  print('last([a,b,c]): ${last(['a','b','c'])}');

  // ---------- bounded generics ----------
  print('max(3,7): ${max(3, 7)}');
  print('max(2.5,1.5): ${max(2.5, 1.5)}');
  print('min(3,7): ${min(3, 7)}');

  // ---------- generic pair ----------
  var pair = Pair<String, int>('age', 30);
  print('pair: $pair');

  // ---------- generic repository ----------
  var userRepo = Repository<String>();
  userRepo.add('Ali'); userRepo.add('Sara'); userRepo.add('Reza');
  print('users: ${userRepo.getAll()}');
  print('count: ${userRepo.count}');
  print('find S*: ${userRepo.find((u) => u.startsWith('S'))}');
}
