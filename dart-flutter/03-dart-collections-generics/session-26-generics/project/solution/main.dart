// Generic Cache — پاسخ پروژهٔ جلسه ۲۶
class Cache<K, V> {
  final Map<K, V> _store = {};

  void put(K key, V value) => _store[key] = value;
  V? get(K key) => _store[key];
  bool contains(K key) => _store.containsKey(key);
  V? remove(K key) => _store.remove(key);
  Iterable<K> get keys => _store.keys;
  Iterable<V> get values => _store.values;
  void clear() => _store.clear();
  int get size => _store.length;
}

void main() {
  var cache = Cache<String, int>();
  cache.put('age', 30);
  cache.put('score', 100);
  cache.put('level', 5);

  print('get age: ${cache.get('age')}');
  print('get missing: ${cache.get('missing')}');
  print('contains score: ${cache.contains('score')}');
  print('keys: ${cache.keys.toList()}');
  print('values: ${cache.values.toList()}');
  print('size: ${cache.size}');

  cache.remove('score');
  print('after remove size: ${cache.size}');
  cache.clear();
  print('after clear size: ${cache.size}');
}
