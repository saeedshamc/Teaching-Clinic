// جلسه ۸۰ — Animated Weather App Capstone
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const AnimatedApp());

class WeatherData {
  final String city;
  final double temp;
  final String condition;
  final List<HourlyForecast> hourly;
  final List<DailyForecast> daily;
  WeatherData({required this.city, required this.temp, required this.condition, required this.hourly, required this.daily});
}

class HourlyForecast {
  final String time;
  final double temp;
  final String icon;
  HourlyForecast({required this.time, required this.temp, required this.icon});
}

class DailyForecast {
  final String day;
  final double high;
  final double low;
  final String icon;
  DailyForecast({required this.day, required this.high, required this.low, required this.icon});
}

final _weatherData = WeatherData(
  city: 'Tehran',
  temp: 22.5,
  condition: 'Sunny',
  hourly: [
    HourlyForecast(time: 'Now', temp: 22.5, icon: '☀️'),
    HourlyForecast(time: '1PM', temp: 24.0, icon: '☀️'),
    HourlyForecast(time: '2PM', temp: 25.0, icon: '⛅'),
    HourlyForecast(time: '3PM', temp: 23.0, icon: '☁️'),
    HourlyForecast(time: '4PM', temp: 21.0, icon: '🌧️'),
    HourlyForecast(time: '5PM', temp: 20.0, icon: '🌙'),
  ],
  daily: [
    DailyForecast(day: 'Today', high: 25.0, low: 18.0, icon: '☀️'),
    DailyForecast(day: 'Tue', high: 23.0, low: 17.0, icon: '⛅'),
    DailyForecast(day: 'Wed', high: 20.0, low: 15.0, icon: '🌧️'),
    DailyForecast(day: 'Thu', high: 22.0, low: 16.0, icon: '☀️'),
    DailyForecast(day: 'Fri', high: 24.0, low: 18.0, icon: '☀️'),
    DailyForecast(day: 'Sat', high: 21.0, low: 14.0, icon: '⛈️'),
    DailyForecast(day: 'Sun', high: 19.0, low: 13.0, icon: '🌧️'),
  ],
);

class AnimatedApp extends StatefulWidget {
  const AnimatedApp({super.key});

  @override
  State<AnimatedApp> createState() => _AnimatedAppState();
}

class _AnimatedAppState extends State<AnimatedApp> with TickerProviderStateMixin {
  bool _isCelsius = true;
  bool _isLoading = false;
  bool _expanded = false;
  late final AnimationController _refreshController;

  @override
  void initState() {
    super.initState();
    _refreshController = AnimationController(
      vsync: this,
      duration: const Duration(seconds: 1),
    );
  }

  @override
  void dispose() {
    _refreshController.dispose();
    super.dispose();
  }

  double get _temp => _isCelsius ? _weatherData.temp : _weatherData.temp * 9 / 5 + 32;

  String get _tempUnit => _isCelsius ? '°C' : '°F';

  double _convertTemp(double celsius) => _isCelsius ? celsius : celsius * 9 / 5 + 32;

  Future<void> _refresh() async {
    setState(() => _isLoading = true);
    _refreshController.forward();
    await Future.delayed(const Duration(seconds: 2));
    if (mounted) {
      setState(() => _isLoading = false);
      _refreshController.reverse();
    }
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Animated Weather',
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      home: Scaffold(
        appBar: AppBar(
          title: const Text('Weather'),
          actions: [
            IconButton(
              icon: Icon(_isCelsius ? Icons.thermostat : Icons.ac_unit),
              onPressed: () => setState(() => _isCelsius = !_isCelsius),
            ),
          ],
        ),
        body: RefreshIndicator(
          onRefresh: _refresh,
          child: AnimatedSwitcher(
            duration: const Duration(milliseconds: 500),
            child: _isLoading
                ? const _LoadingView(key: ValueKey('loading'))
                : _WeatherView(
                    key: const ValueKey('content'),
                    weather: _weatherData,
                    temp: _temp,
                    tempUnit: _tempUnit,
                    isCelsius: _isCelsius,
                    convertTemp: _convertTemp,
                    expanded: _expanded,
                    onExpandToggle: () => setState(() => _expanded = !_expanded),
                    refreshController: _refreshController,
                  ),
          ),
        ),
      ),
    );
  }
}

class _LoadingView extends StatelessWidget {
  const _LoadingView({super.key});

  @override
  Widget build(BuildContext context) {
    return ListView(
      children: [
        const SizedBox(height: 100),
        Center(
          child: Column(
            children: [
              const CircularProgressIndicator(),
              const SizedBox(height: 16),
              Text('Loading weather...', style: Theme.of(context).textTheme.bodyLarge),
            ],
          ),
        ),
      ],
    );
  }
}

class _WeatherView extends StatelessWidget {
  final WeatherData weather;
  final double temp;
  final String tempUnit;
  final bool isCelsius;
  final double Function(double) convertTemp;
  final bool expanded;
  final VoidCallback onExpandToggle;
  final AnimationController refreshController;

  const _WeatherView({
    super.key,
    required this.weather,
    required this.temp,
    required this.tempUnit,
    required this.isCelsius,
    required this.convertTemp,
    required this.expanded,
    required this.onExpandToggle,
    required this.refreshController,
  });

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Current weather card
        Card(
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              children: [
                Text(weather.city, style: Theme.of(context).textTheme.headlineMedium),
                const SizedBox(height: 8),
                AnimatedSwitcher(
                  duration: const Duration(milliseconds: 300),
                  child: Text(
                    '${temp.toStringAsFixed(1)}$tempUnit',
                    key: ValueKey('$temp$tempUnit'),
                    style: Theme.of(context).textTheme.displayLarge?.copyWith(fontWeight: FontWeight.bold),
                  ),
                ),
                Text(weather.condition, style: Theme.of(context).textTheme.titleLarge),
                const SizedBox(height: 16),
                InkWell(
                  onTap: onExpandToggle,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text(expanded ? 'Less' : 'More', style: const TextStyle(color: Colors.blue)),
                      AnimatedRotation(
                        turns: expanded ? 0.5 : 0,
                        duration: const Duration(milliseconds: 300),
                        child: const Icon(Icons.keyboard_arrow_down),
                      ),
                    ],
                  ),
                ),
                AnimatedCrossFade(
                  firstChild: const SizedBox.shrink(),
                  secondChild: _DetailsSection(weather: weather, convertTemp: convertTemp),
                  crossFadeState: expanded ? CrossFadeState.showSecond : CrossFadeState.showFirst,
                  duration: const Duration(milliseconds: 400),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 24),

        // Hourly forecast
        const Text('Hourly Forecast', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
        const SizedBox(height: 8),
        SizedBox(
          height: 100,
          child: ListView.builder(
            scrollDirection: Axis.horizontal,
            itemCount: weather.hourly.length,
            itemBuilder: (context, i) {
              final h = weather.hourly[i];
              return _HourlyCard(
                forecast: h,
                convertTemp: convertTemp,
                index: i,
              );
            },
          ),
        ),
        const SizedBox(height: 24),

        // Daily forecast
        const Text('7-Day Forecast', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
        const SizedBox(height: 8),
        ...weather.daily.asMap().entries.map((entry) {
          final i = entry.key;
          final d = entry.value;
          return _DailyTile(
            forecast: d,
            convertTemp: convertTemp,
            index: i,
          );
        }),
      ],
    );
  }
}

class _HourlyCard extends StatelessWidget {
  final HourlyForecast forecast;
  final double Function(double) convertTemp;
  final int index;
  const _HourlyCard({required this.forecast, required this.convertTemp, required this.index});

  @override
  Widget build(BuildContext context) {
    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0, end: 1),
      duration: Duration(milliseconds: 400 + (index * 100)),
      curve: Curves.easeOut,
      builder: (context, value, child) {
        return Opacity(
          opacity: value,
          child: Transform.translate(
            offset: Offset(0, 20 * (1 - value)),
            child: Card(
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(forecast.time, style: const TextStyle(fontSize: 12)),
                    Text(forecast.icon, style: const TextStyle(fontSize: 24)),
                    Text('${convertTemp(forecast.temp).toStringAsFixed(0)}°', style: const TextStyle(fontWeight: FontWeight.bold)),
                  ],
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}

class _DailyTile extends StatelessWidget {
  final DailyForecast forecast;
  final double Function(double) convertTemp;
  final int index;
  const _DailyTile({required this.forecast, required this.convertTemp, required this.index});

  @override
  Widget build(BuildContext context) {
    return TweenAnimationBuilder<double>(
      tween: Tween(begin: 0, end: 1),
      duration: Duration(milliseconds: 300 + (index * 80)),
      curve: Curves.easeOut,
      builder: (context, value, child) {
        return Opacity(
          opacity: value,
          child: Transform.translate(
            offset: Offset(30 * (1 - value), 0),
            child: Card(
              margin: const EdgeInsets.only(bottom: 8),
              child: ListTile(
                leading: Text(forecast.icon, style: const TextStyle(fontSize: 24)),
                title: Text(forecast.day),
                subtitle: Row(
                  children: [
                    Text('${convertTemp(forecast.low).toStringAsFixed(0)}°', style: TextStyle(color: Colors.blue[700])),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Container(
                        height: 4,
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(2),
                          gradient: LinearGradient(colors: [Colors.blue[200]!, Colors.orange[300]!]),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text('${convertTemp(forecast.high).toStringAsFixed(0)}°', style: TextStyle(color: Colors.orange[700])),
                  ],
                ),
              ),
            ),
          ),
        );
      },
    );
  }
}

class _DetailsSection extends StatelessWidget {
  final WeatherData weather;
  final double Function(double) convertTemp;
  const _DetailsSection({required this.weather, required this.convertTemp});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 16),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceEvenly,
        children: [
          _DetailItem(icon: Icons.water_drop, label: 'Humidity', value: '65%'),
          _DetailItem(icon: Icons.air, label: 'Wind', value: '12 km/h'),
          _DetailItem(icon: Icons.visibility, label: 'Visibility', value: '10 km'),
          _DetailItem(icon: Icons.wb_sunny, label: 'UV', value: '6'),
        ],
      ),
    );
  }
}

class _DetailItem extends StatelessWidget {
  final IconData icon;
  final String label;
  final String value;
  const _DetailItem({required this.icon, required this.label, required this.value});

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        Icon(icon, size: 24, color: Colors.blue[700]),
        const SizedBox(height: 4),
        Text(value, style: const TextStyle(fontWeight: FontWeight.bold)),
        Text(label, style: TextStyle(fontSize: 12, color: Colors.grey[600])),
      ],
    );
  }
}
