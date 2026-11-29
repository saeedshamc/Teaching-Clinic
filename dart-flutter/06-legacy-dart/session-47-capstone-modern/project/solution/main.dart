// Event Sourced Aggregate — پاسخ پروژهٔ جلسه ۴۷
import 'dart:async';

// ---------- Extension type ----------
extension type AggregateId(int value) {
  String get display => 'Agg#$value';
}

// ---------- Events ----------
sealed class Event {
  final AggregateId aggregateId;
  final DateTime timestamp;
  Event(this.aggregateId) : timestamp = DateTime.now();
}

final class UserCreated extends Event {
  final String name;
  UserCreated(super.aggregateId, this.name);
}

final class UserRenamed extends Event {
  final String newName;
  UserRenamed(super.aggregateId, this.newName);
}

final class UserAged extends Event {
  final int newAge;
  UserAged(super.aggregateId, this.newAge);
}

// ---------- State ----------
class UserState {
  String name = '';
  int age = 0;
  bool get isValid => name.isNotEmpty && age > 0;
}

// ---------- Aggregate ----------
base class Aggregate {
  final AggregateId id;
  final List<Event> _events = [];

  Aggregate(this.id);

  List<Event> get events => List.unmodifiable(_events);

  void apply(Event event) {
    _events.add(event);
    onEvent(event);
  }

  void onEvent(Event event) {}
}

final class UserAggregate extends Aggregate {
  final UserState _state = UserState();

  UserAggregate(super.id);

  UserState get state => _state;

  @override
  void onEvent(Event event) {
    switch (event) {
      case UserCreated(name: var name):
        _state.name = name;
      case UserRenamed(newName: var newName):
        _state.name = newName;
      case UserAged(newAge: var newAge):
        _state.age = newAge;
    }
  }

  void create(String name) {
    apply(UserCreated(id, name));
  }

  void rename(String newName) {
    apply(UserRenamed(id, newName));
  }

  void setAge(int newAge) {
    apply(UserAged(id, newAge));
  }
}

// ---------- Event Store ----------
class EventStore {
  final _events = <Event>[];

  void append(Event event) {
    _events.add(event);
    print('[EventStore] ${event.runtimeType} for ${event.aggregateId.display}');
  }

  List<Event> getAll() => List.unmodifiable(_events);

  List<Event> getByAggregate(AggregateId id) {
    return _events.where((e) => e.aggregateId == id).toList();
  }

  // Rebuild aggregate from events
  T rebuild<T extends Aggregate>(T aggregate, List<Event> events) {
    for (var event in events) {
      aggregate.apply(event);
    }
    return aggregate;
  }
}

// ---------- Command Result ----------
sealed class CommandResult<T> {}
final class Success<T> extends CommandResult<T> {
  final T data;
  Success(this.data);
}
final class Failure<T> extends CommandResult<T> {
  final String error;
  Failure(this.error);
}

void main() async {
  var store = EventStore();
  var aggregateId = AggregateId(1);

  // ---------- create aggregate ----------
  var user = UserAggregate(aggregateId);
  user.create('Ali');
  store.append(user.events.last);

  user.rename('Ali Rezaei');
  store.append(user.events.last);

  user.setAge(26);
  store.append(user.events.last);

  // ---------- rebuild from events ----------
  print('\n--- Rebuilding from events ---');
  var rebuilt = UserAggregate(aggregateId);
  var events = store.getByAggregate(aggregateId);
  for (var event in events) {
    rebuilt.apply(event);
  }

  print('Rebuilt state: ${rebuilt.state.name}, ${rebuilt.state.age}');

  // ---------- command result ----------
  print('\n--- Command Result ---');
  CommandResult<UserState> result = Success(rebuilt.state);
  switch (result) {
    case Success(data: var state):
      print('Success: ${state.name} is ${state.age}');
    case Failure(error: var error):
      print('Failed: $error');
  }

  print('\nDone');
}
