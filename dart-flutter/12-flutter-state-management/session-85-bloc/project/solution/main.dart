// جلسه ۸۵ — Bloc/Cubit
// اجرا: flutter run
import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';

void main() => runApp(const BlocApp());

// Cubit — simple state
class CounterCubit extends Cubit<int> {
  CounterCubit() : super(0);

  void increment() => emit(state + 1);
  void decrement() => emit(state - 1);
  void reset() => emit(0);
}

// Bloc — events → states
abstract class ThemeEvent {}
class ToggleTheme extends ThemeEvent {}

class ThemeState {
  final bool isDark;
  ThemeState(this.isDark);
}

class ThemeBloc extends Bloc<ThemeEvent, ThemeState> {
  ThemeBloc() : super(ThemeState(false)) {
    on<ToggleTheme>((event, emit) => emit(ThemeState(!state.isDark)));
  }
}

class BlocApp extends StatelessWidget {
  const BlocApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MultiBlocProvider(
      providers: [
        BlocProvider(create: (_) => CounterCubit()),
        BlocProvider(create: (_) => ThemeBloc()),
      ],
      child: const MyApp(),
    );
  }
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return BlocBuilder<ThemeBloc, ThemeState>(
      builder: (context, themeState) {
        return MaterialApp(
          themeMode: themeState.isDark ? ThemeMode.dark : ThemeMode.light,
          darkTheme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.orange, brightness: Brightness.dark)),
          theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.orange)),
          home: const HomePage(),
        );
      },
    );
  }
}

class HomePage extends StatelessWidget {
  const HomePage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Bloc/Cubit Demo'),
        actions: [
          IconButton(
            icon: const Icon(Icons.brightness_6),
            onPressed: () => context.read<ThemeBloc>().add(ToggleTheme()),
          ),
        ],
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text('Counter (Cubit)', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            BlocBuilder<CounterCubit, int>(
              builder: (context, count) {
                return Text('$count', style: const TextStyle(fontSize: 48, fontWeight: FontWeight.bold));
              },
            ),
            const SizedBox(height: 16),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                IconButton.filled(
                  onPressed: () => context.read<CounterCubit>().decrement(),
                  icon: const Icon(Icons.remove),
                ),
                const SizedBox(width: 16),
                IconButton.filled(
                  onPressed: () => context.read<CounterCubit>().increment(),
                  icon: const Icon(Icons.add),
                ),
                const SizedBox(width: 16),
                IconButton.filledTonal(
                  onPressed: () => context.read<CounterCubit>().reset(),
                  icon: const Icon(Icons.refresh),
                ),
              ],
            ),
            const SizedBox(height: 32),
            const Text('Theme (Bloc)', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
            const SizedBox(height: 16),
            BlocBuilder<ThemeBloc, ThemeState>(
              builder: (context, themeState) {
                return Text(
                  themeState.isDark ? 'Dark Mode' : 'Light Mode',
                  style: const TextStyle(fontSize: 24),
                );
              },
            ),
            const SizedBox(height: 16),
            BlocConsumer<ThemeBloc, ThemeState>(
              listener: (context, state) {
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(content: Text('Theme changed to ${state.isDark ? 'dark' : 'light'}')),
                );
              },
              builder: (context, state) {
                return ElevatedButton(
                  onPressed: () => context.read<ThemeBloc>().add(ToggleTheme()),
                  child: const Text('Toggle Theme'),
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}
