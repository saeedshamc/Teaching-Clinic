// Legacy Code Migration — پاسخ پروژهٔ جلسه ۴۵

// ---------- Legacy classes (Dart 2) ----------
// این کلاس‌ها در Dart 2 بدون null safety بودند:
// class LegacyUser {
//   String name;
//   int age;
//   String email;
//   LegacyUser(this.name, this.age, this.email);
// }

// ---------- Migrated classes (Dart 2.12+) ----------
class LegacyUser {
  final String name;
  final int? age;
  final String? email;

  LegacyUser(this.name, {this.age, this.email});

  // Safe getters برای backward compatibility
  String get safeName => name.isEmpty ? 'Unknown' : name;
  String get safeAge => age?.toString() ?? 'N/A';
  String get safeEmail => email ?? 'no-email@example.com';
}

class LegacyPost {
  final String title;
  final String? content;
  final LegacyUser? author;
  final DateTime? createdAt;

  LegacyPost(this.title, {this.content, this.author, this.createdAt});

  String get safeTitle => title.isEmpty ? 'Untitled' : title;
  String get safeContent => content ?? 'No content';
  String get safeAuthor => author?.safeName ?? 'Anonymous';
  String get safeDate => createdAt?.toIso8601String() ?? 'Unknown date';
}

class LegacyComment {
  final String text;
  final LegacyUser? author;
  final LegacyPost? post;

  LegacyComment(this.text, {this.author, this.post});

  String get safeText => text.isEmpty ? '[empty]' : text;
  String get safeAuthor => author?.safeName ?? 'Anonymous';
  String get safePost => post?.safeTitle ?? 'No post';
}

class MigrationHelper {
  // Helper برای migrate کردن data از قدیمی به جدید
  static LegacyUser migrateUser(Map<String, dynamic> data) {
    return LegacyUser(
      data['name'] as String? ?? 'Unknown',
      age: data['age'] as int?,
      email: data['email'] as String?,
    );
  }

  static LegacyPost migratePost(Map<String, dynamic> data,
      {LegacyUser? author}) {
    return LegacyPost(
      data['title'] as String? ?? 'Untitled',
      content: data['content'] as String?,
      author: author,
      createdAt: DateTime.tryParse(data['createdAt'] as String? ?? ''),
    );
  }
}

void main() {
  // ---------- migrated users ----------
  print('--- Users ---');
  var user1 = LegacyUser('Ali', age: 25, email: 'ali@test.com');
  var user2 = LegacyUser('Sara'); // age و email null
  var user3 = LegacyUser(''); // name خالی

  print('User1: ${user1.safeName}, ${user1.safeAge}, ${user1.safeEmail}');
  print('User2: ${user2.safeName}, ${user2.safeAge}, ${user2.safeEmail}');
  print('User3: ${user3.safeName}');

  // ---------- posts ----------
  print('\n--- Posts ---');
  var post1 = LegacyPost('Hello World',
      content: 'First post', author: user1, createdAt: DateTime.now());
  var post2 = LegacyPost('', content: null); // title خالی، content null

  print('Post1: ${post1.safeTitle} by ${post1.safeAuthor}');
  print('Post2: ${post2.safeTitle}, ${post2.safeContent}');

  // ---------- comments ----------
  print('\n--- Comments ---');
  var comment1 = LegacyComment('Great post!', author: user1, post: post1);
  var comment2 = LegacyComment(''); // text خالی

  print('Comment1: ${comment1.safeText} on ${comment1.safePost}');
  print('Comment2: ${comment2.safeText}');

  // ---------- migration helper ----------
  print('\n--- Migration ---');
  var rawData = {
    'name': 'Reza',
    'age': 30,
    'email': null,
  };
  var migrated = MigrationHelper.migrateUser(rawData);
  print('Migrated: ${migrated.safeName}, ${migrated.safeAge}');

  print('\nDone');
}
