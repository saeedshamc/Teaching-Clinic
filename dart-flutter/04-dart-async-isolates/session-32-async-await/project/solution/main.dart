// Data Fetcher — پاسخ پروژهٔ جلسه ۳۲
Future<Map<String, dynamic>> fetchUser(int id) async {
  await Future.delayed(Duration(milliseconds: 200 + id * 10));
  if (id == 999) throw Exception('User not found');
  return {'id': id, 'name': 'User$id', 'email': 'user$id@mail.com'};
}

Future<List<String>> fetchPosts(int userId) async {
  await Future.delayed(Duration(milliseconds: 300));
  return ['post1', 'post2', 'post3'];
}

Future<List<String>> fetchComments(int postId) async {
  await Future.delayed(Duration(milliseconds: 150));
  return ['comment1', 'comment2'];
}

Future<void> loadUserData(int id) async {
  try {
    print('Loading user $id...');
    var results = await Future.wait([fetchUser(id), fetchPosts(id)]);
    var user = results[0] as Map<String, dynamic>;
    var posts = results[1] as List<String>;
    print('User: ${user['name']} | Posts: ${posts.length}');
  } catch (e) {
    print('Error: $e');
  }
}

void main() async {
  await loadUserData(1);
  await loadUserData(2);
  await loadUserData(999);
}
