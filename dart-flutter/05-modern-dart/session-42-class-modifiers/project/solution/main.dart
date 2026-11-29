// Plugin Architecture — پاسخ پروژهٔ جلسه ۴۲
abstract interface class Plugin {
  String get name;
  Future<void> initialize();
  Future<void> dispose();
}

base class BasePlugin implements Plugin {
  @override
  String get name => runtimeType.toString();
  @override
  Future<void> initialize() async {
    print('$name: initialized');
  }
  @override
  Future<void> dispose() async {
    print('$name: disposed');
  }
}

final class PluginRegistry {
  final _plugins = <Plugin>[];

  void register(Plugin plugin) {
    _plugins.add(plugin);
    print('Registered: ${plugin.name}');
  }

  Future<void> initializeAll() async {
    for (var plugin in _plugins) {
      await plugin.initialize();
    }
  }

  Future<void> disposeAll() async {
    for (var plugin in _plugins.reversed) {
      await plugin.dispose();
    }
  }

  List<String> get pluginNames => _plugins.map((p) => p.name).toList();
}

final class AuthPlugin extends BasePlugin {
  @override
  String get name => 'AuthPlugin';
}

final class CachePlugin extends BasePlugin {
  @override
  String get name => 'CachePlugin';
}

final class AnalyticsPlugin extends BasePlugin {
  @override
  String get name => 'AnalyticsPlugin';
}

void main() async {
  var registry = PluginRegistry();
  registry.register(AuthPlugin());
  registry.register(CachePlugin());
  registry.register(AnalyticsPlugin());

  print('Plugins: ${registry.pluginNames}');
  await registry.initializeAll();
  await registry.disposeAll();
}
