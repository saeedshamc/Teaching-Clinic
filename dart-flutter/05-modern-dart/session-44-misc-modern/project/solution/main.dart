// Configuration System — پاسخ پروژهٔ جلسه ۴۴
sealed class Environment {
  String get name;
}

final class Development extends Environment {
  @override
  String get name => 'Development';
  bool get isDebug => true;
}

final class Production extends Environment {
  @override
  String get name => 'Production';
  bool get isDebug => false;
}

final class Staging extends Environment {
  @override
  String get name => 'Staging';
  bool get isDebug => true;
}

class Config {
  late final String apiKey;
  late final String databaseUrl;
  late int cacheSize;
  late bool debugMode;

  void load({
    required String apiKey,
    required String databaseUrl,
    int cacheSize = 100,
    bool debugMode = false,
  }) {
    this.apiKey = apiKey;
    this.databaseUrl = databaseUrl;
    this.cacheSize = cacheSize;
    this.debugMode = debugMode;
  }
}

class AppConfig {
  final Environment environment;
  final Config config;

  AppConfig(this.environment, this.config);

  void initialize() {
    print('Environment: ${environment.name}');
    print('API Key: ${config.apiKey}');
    print('Debug: ${config.debugMode}');
    print('Cache: ${config.cacheSize}');
  }
}

void main() {
  var config = Config();
  config.load(
    apiKey: 'prod-key-123',
    databaseUrl: 'postgres://prod-db',
    cacheSize: 500,
    debugMode: false,
  );

  var app = AppConfig(Production(), config);
  app.initialize();
}
