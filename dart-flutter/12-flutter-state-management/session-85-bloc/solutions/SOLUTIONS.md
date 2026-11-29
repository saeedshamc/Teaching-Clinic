# پاسخ تمرین‌های جلسه ۸۵

## آسان
```dart
class CounterCubit extends Cubit<int> {
  CounterCubit() : super(0);
  void increment() => emit(state + 1);
}

BlocProvider(create: (_) => CounterCubit(), child: ...)
BlocBuilder<CounterCubit, int>(builder: (context, count) => Text('$count'))
```

## متوسط
```dart
BlocConsumer<CounterBloc, CounterState>(
  listener: (context, state) => showSnackBar(...),
  builder: (context, state) => ...,
)

MultiBlocProvider(
  providers: [
    BlocProvider(create: (_) => CounterCubit()),
    BlocProvider(create: (_) => ThemeBloc()),
  ],
  child: ...,
)
```

## سخت
```dart
// Async bloc
class UserBloc extends Bloc<UserEvent, UserState> {
  UserBloc() : super(UserInitial()) {
    on<FetchUser>((event, emit) async {
      emit(UserLoading());
      try {
        final user = await fetchUser();
        emit(UserLoaded(user));
      } catch (e) {
        emit(UserError(e.toString()));
      }
    });
  }
}

// Testing
blocTest<CounterCubit, int>(
  'increment emits 1',
  build: () => CounterCubit(),
  act: (cubit) => cubit.increment(),
  expect: () => [1],
);
```
