# جلسه ۸۵ — Bloc/Cubit

## اهداف یادگیری
- Bloc pattern و Cubit
- Cubit vs Bloc
- emit و state transitions
- BlocBuilder, BlocListener, BlocConsumer
- Events و States
- BlocProvider برای DI
- Testing blocs
- vs Provider/Riverpod

## پیش‌نیازها
- جلسه‌های ۸۱–۸۴

## مدت زمان پیشنهادی
۶۵ دقیقه

## درس

### Cubit — simple state machine
```dart
class CounterCubit extends Cubit<int> {
  CounterCubit() : super(0); // initial state

  void increment() => emit(state + 1);
  void decrement() => emit(state - 1);
}
```

### Bloc — events → states
```dart
// Events
abstract class CounterEvent {}
class Increment extends CounterEvent {}
class Decrement extends CounterEvent {}

// Bloc
class CounterBloc extends Bloc<CounterEvent, int> {
  CounterBloc() : super(0) {
    on<Increment>((event, emit) => emit(state + 1));
    on<Decrement>((event, emit) => emit(state - 1));
  }
}
```

### BlocBuilder — rebuild on state
```dart
BlocBuilder<CounterCubit, int>(
  builder: (context, count) => Text('$count'),
)
```

### BlocProvider — DI
```dart
BlocProvider(
  create: (_) => CounterCubit(),
  child: MaterialApp(...),
)
```

## کد مهم

`lib/main.dart` — دموی Cubit + Bloc با events.

## Legacy note
`Bloc` هنوز مدرن و enterprise-friendly است — برای complex apps با strict architecture.

## خطاهای رایج
- `emit` بعد از close → error
- Cubit بدون BlocProvider → BlocNotFoundException
- State objects باید immutable باشند

## جمع‌بندی
Bloc/Cubit برای predictable state management — events → states.

**جلسهٔ بعد:** GetX.
