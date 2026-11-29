// جلسه ۷۹ — Lottie/Rive مقدماتی
// اجرا: flutter run
// برای تست واقعی، یک فایل lottie JSON در assets/ قرار دهید
import 'package:flutter/material.dart';
import 'package:lottie/lottie.dart';

void main() => runApp(const LottieApp());

class LottieApp extends StatefulWidget {
  const LottieApp({super.key});

  @override
  State<LottieApp> createState() => _LottieAppState();
}

class _LottieAppState extends State<LottieApp> with TickerProviderStateMixin {
  late final AnimationController _controller;
  bool _loaded = false;

  @override
  void initState() {
    super.initState();
    _controller = AnimationController(vsync: this);
  }

  @override
  void dispose() {
    _controller.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Lottie Demo',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.red), useMaterial3: true),
      home: Scaffold(
        appBar: AppBar(title: const Text('Lottie/Rive')),
        body: Center(
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              // Lottie asset — place animation.json in assets/
              SizedBox(
                width: 200,
                height: 200,
                child: Lottie.asset(
                  'assets/animation.json',
                  controller: _controller,
                  repeat: true,
                  onLoaded: (composition) {
                    setState(() => _loaded = true);
                    _controller.duration = composition.duration;
                  },
                  errorBuilder: (context, error, stackTrace) => const Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Icon(Icons.error_outline, size: 48, color: Colors.grey),
                      SizedBox(height: 8),
                      Text('Add animation.json to assets/', style: TextStyle(color: Colors.grey)),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 24),
              if (_loaded) ...[
                Row(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    FilledButton.icon(
                      onPressed: () => _controller.isAnimating ? _controller.stop() : _controller.repeat(),
                      icon: Icon(_controller.isAnimating ? Icons.pause : Icons.play_arrow),
                      label: Text(_controller.isAnimating ? 'Pause' : 'Play'),
                    ),
                    const SizedBox(width: 8),
                    FilledButton.tonalIcon(
                      onPressed: () => _controller.value = 0.0,
                      icon: const Icon(Icons.replay),
                      label: const Text('Reset'),
                    ),
                  ],
                ),
                const SizedBox(height: 16),
                Text('Duration: ${_controller.duration?.inMilliseconds}ms'),
              ],
              const SizedBox(height: 24),
              const Padding(
                padding: EdgeInsets.symmetric(horizontal: 32),
                child: Text(
                  'Download free Lottie animations from lottiefiles.com\n'
                  'Or create your own in After Effects + Bodymovin',
                  textAlign: TextAlign.center,
                  style: TextStyle(color: Colors.grey),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
