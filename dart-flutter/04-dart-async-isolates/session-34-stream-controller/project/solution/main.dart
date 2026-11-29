// Event Bus — پاسخ پروژهٔ جلسه ۳۴
import 'dart:async';

class EventBus {
  final _controller = StreamController<String>.broadcast();

  void publish(String event) => _controller.add(event);

  Stream<String> subscribe() => _controller.stream;

  Future<void> close() => _controller.close();
}

class UserService {
  final EventBus bus;
  UserService(this.bus);

  void createUser(String name) {
    bus.publish('User created: $name');
  }
}

class NotificationService {
  final EventBus bus;
  NotificationService(this.bus) {
    bus.subscribe().listen((event) {
      if (event.startsWith('User created')) {
        print('[NotificationService] Notification sent: Welcome ${event.split(': ')[1]}');
      }
    });
  }
}

void main() async {
  var bus = EventBus();
  var userService = UserService(bus);
  var notifService = NotificationService(bus);

  userService.createUser('Ali');
  userService.createUser('Sara');

  await Future.delayed(Duration(milliseconds: 100));
  await bus.close();
}
