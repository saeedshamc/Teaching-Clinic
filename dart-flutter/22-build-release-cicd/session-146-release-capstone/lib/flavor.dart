enum AppFlavor { dev, staging, prod }

class FlavorConfig {
  final AppFlavor flavor;
  final String apiUrl;
  final String appName;
  final bool enableLogging;

  const FlavorConfig({
    required this.flavor,
    required this.apiUrl,
    required this.appName,
    required this.enableLogging,
  });

  static FlavorConfig fromEnvironment() {
    const flavorName = String.fromEnvironment('FLAVOR', defaultValue: 'dev');
    final flavor = AppFlavor.values.firstWhere(
      (f) => f.name == flavorName,
      orElse: () => AppFlavor.dev,
    );
    switch (flavor) {
      case AppFlavor.dev:
        return const FlavorConfig(
          flavor: AppFlavor.dev,
          apiUrl: 'https://api-dev.example.com',
          appName: 'Clinic Dev',
          enableLogging: true,
        );
      case AppFlavor.staging:
        return const FlavorConfig(
          flavor: AppFlavor.staging,
          apiUrl: 'https://api-staging.example.com',
          appName: 'Clinic Staging',
          enableLogging: true,
        );
      case AppFlavor.prod:
        return const FlavorConfig(
          flavor: AppFlavor.prod,
          apiUrl: 'https://api.example.com',
          appName: 'Clinic',
          enableLogging: false,
        );
    }
  }
}
