// Dynamic User Profile — پاسخ پروژهٔ جلسه ۲۹
void main() {
  // ---------- profile builder ----------
  Map<String, dynamic> buildProfile({
    required String name,
    int? age,
    String? email,
    List<String> roles = const [],
    bool isActive = true,
    bool isAdmin = false,
  }) {
    return {
      'name': name,
      if (age != null) 'age': age,
      if (email != null) 'email': email,
      if (roles.isNotEmpty) 'roles': [...roles],
      'isActive': isActive,
      if (isAdmin) 'permissions': {'all': true},
    };
  }

  // ---------- تست ----------
  var admin = buildProfile(
    name: 'Ali',
    age: 30,
    email: 'ali@mail.com',
    roles: ['admin', 'user'],
    isAdmin: true,
  );
  print('admin: $admin');

  var guest = buildProfile(name: 'Guest');
  print('guest: $guest');

  var user = buildProfile(
    name: 'Sara',
    age: 25,
    roles: ['user'],
  );
  print('user: $user');

  // ---------- access ----------
  print('\n--- Access ---');
  print('admin name: ${admin['name']}');
  print('admin has permissions: ${admin.containsKey('permissions')}');
  print('guest has age: ${guest.containsKey('age')}');
  print('user roles: ${user['roles']}');
}
