// Capstone Modern Dart — جلسه ۴۷
// اجرا: dart run src/main.dart
// ترکیب Records + Sealed + Extension Types + Patterns + Class Modifiers

// ---------- Extension types ----------
extension type UserId(int value) {
  String get display => 'User#$value';
}

extension type Email(String value) {
  bool get isValid => value.contains('@') && value.contains('.');
}

// ---------- Records ----------
typedef ApiResponse<T> = ({T data, int status, String? error});
typedef UserProfile = ({String name, int age, Email email});

// ---------- Sealed classes ----------
sealed class Event {}
final class UserCreated extends Event {
  final UserId id;
  final String name;
  UserCreated(this.id, this.name);
}
final class UserUpdated extends Event {
  final UserId id;
  final String field;
  final dynamic value;
  UserUpdated(this.id, this.field, this.value);
}
final class UserDeleted extends Event {
  final UserId id;
  UserDeleted(this.id);
}

sealed class CommandResult<T> {}
final class CommandSuccess<T> extends CommandResult<T> {
  final T data;
  CommandSuccess(this.data);
}
final class CommandFailure<T> extends CommandResult<T> {
  final String error;
  CommandFailure(this.error);
}

// ---------- base class ----------
base class Entity {
  final UserId id;
  Entity(this.id);
}

final class User extends Entity {
  String name;
  int age;
  Email email;

  User(super.id, this.name, this.age, this.email);

  UserProfile toProfile() => (name: name, age: age, email: email);
}

// ---------- Event processor ----------
class EventProcessor {
  final _events = <Event>[];

  void process(Event event) {
    _events.add(event);
    switch (event) {
      case UserCreated(id: var id, name: var name):
        print('User created: ${id.display} ($name)');
      case UserUpdated(id: var id, field: var field, value: var value):
        print('User updated: ${id.display}.$field = $value');
      case UserDeleted(id: var id):
        print('User deleted: ${id.display}');
    }
  }

  List<Event> get history => List.unmodifiable(_events);
}

// ---------- API client ----------
class ApiClient {
  Future<ApiResponse<UserProfile>> getUser(UserId id) async {
    await Future.delayed(Duration(milliseconds: 100));
    return (
      data: (name: 'Ali', age: 25, email: Email('ali@test.com')),
      status: 200,
      error: null,
    );
  }

  Future<CommandResult<UserProfile>> updateUser(
      UserId id, String field, dynamic value) async {
    await Future.delayed(Duration(milliseconds: 50));
    if (value == null) {
      return CommandFailure('Invalid value');
    }
    return CommandSuccess((name: 'Ali', age: 25, email: Email('ali@test.com')));
  }
}

void main() async {
  var processor = EventProcessor();
  var api = ApiClient();

  // ---------- create user ----------
  var userId = UserId(1);
  processor.process(UserCreated(userId, 'Ali'));

  // ---------- get user ----------
  var response = await api.getUser(userId);
  switch ((response.status, response.error)) {
    case (200, null):
      var profile = response.data!;
      print('User: ${profile.name}, ${profile.age}, ${profile.email.value}');
    case (var status, var error):
      print('Error $status: $error');
  }

  // ---------- update user ----------
  var result = await api.updateUser(userId, 'age', 26);
  switch (result) {
    case CommandSuccess(data: var profile):
      print('Updated: ${profile.name} is now ${profile.age}');
      processor.process(UserUpdated(userId, 'age', 26));
    case CommandFailure(error: var error):
      print('Update failed: $error');
  }

  // ---------- delete user ----------
  processor.process(UserDeleted(userId));

  // ---------- event history ----------
  print('\nEvent history: ${processor.history.length} events');
  for (var event in processor.history) {
    print('  - ${event.runtimeType}');
  }

  print('\nDone');
}
