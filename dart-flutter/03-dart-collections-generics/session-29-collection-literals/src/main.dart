// Collection Literals — جلسه ۲۹
// اجرا: dart run src/main.dart

void main() {
  // ---------- collection if ----------
  bool isHungry = true;
  bool isThirsty = false;
  var shoppingList = [
    'milk',
    if (isHungry) 'bread',
    if (isThirsty) 'water',
    'eggs',
  ];
  print('shopping: $shoppingList');

  // ---------- collection for ----------
  var squares = [for (var i in [1,2,3,4,5]) i * i];
  print('squares: $squares');

  var nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  var evens = [for (var n in nums) if (n.isEven) n];
  print('evens: $evens');

  // ---------- spread operator ----------
  var list1 = [1, 2, 3];
  var list2 = [4, 5, 6];
  var combined = [0, ...list1, ...list2, 7];
  print('combined: $combined');

  var set1 = {1, 2, 3};
  var set2 = {3, 4, 5};
  var union = {...set1, ...set2};
  print('set union: $union');

  // ---------- null-aware spread ----------
  List<int>? maybeList;
  var withNull = [...?maybeList, 4, 5];
  print('withNull: $withNull');

  maybeList = [1, 2, 3];
  var withoutNull = [...?maybeList, 4, 5];
  print('withoutNull: $withoutNull');

  // ---------- map literal ----------
  var map = {
    for (var i in [1,2,3,4,5]) 'key$i': i * i,
    if (isHungry) 'snack': 'bread',
  };
  print('map: $map');

  // ---------- nested ----------
  var matrix = [
    [for (var i in [1,2,3]) i],
    [for (var i in [4,5,6]) i],
    if (isHungry) [for (var i in [7,8,9]) i],
  ];
  print('matrix: $matrix');

  // ---------- conditional elements ----------
  var user = {'name': 'Ali', 'age': 30};
  var profile = {
    'name': user['name'],
    if (user.containsKey('age')) 'age': user['age'],
    if (user.containsKey('email')) 'email': user['email'],
    'status': 'active',
  };
  print('profile: $profile');
}
