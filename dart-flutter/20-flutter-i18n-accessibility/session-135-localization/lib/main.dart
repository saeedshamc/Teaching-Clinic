import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

// Generated localizations — run `flutter gen-l10n` or `flutter pub get`
// import 'package:flutter_gen/gen_l10n/app_localizations.dart';

void main() => runApp(const LocalizationApp());

class LocalizationApp extends StatelessWidget {
  const LocalizationApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Localization Demo',
      // Supported locales
      supportedLocales: const [
        Locale('en'),
        Locale('fa'),
      ],
      // Localizations delegates
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
        // AppLocalizations.delegate, // uncomment after gen-l10n
      ],
      // Use device locale or fallback to English
      locale: const Locale('fa'), // or null for device locale
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      home: const LocalizationPage(),
    );
  }
}

class LocalizationPage extends StatefulWidget {
  const LocalizationPage({super.key});

  @override
  State<LocalizationPage> createState() => _LocalizationPageState();
}

class _LocalizationPageState extends State<LocalizationPage> {
  String _currentLocale = 'fa';

  void _toggleLocale() {
    setState(() {
      _currentLocale = _currentLocale == 'fa' ? 'en' : 'fa';
    });
    // In real app, use locale from state management
  }

  @override
  Widget build(BuildContext context) {
    // Manual localization demo (without gen-l10n)
    final isFa = _currentLocale == 'fa';

    return Scaffold(
      appBar: AppBar(
        title: Text(isFa ? 'اپلیکیشن من' : 'My App'),
        actions: [
          IconButton(
            icon: const Icon(Icons.language),
            onPressed: _toggleLocale,
            tooltip: isFa ? 'English' : 'فارسی',
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: ListTile(
              leading: const Icon(Icons.person),
              title: Text(isFa ? 'پروفایل' : 'Profile'),
              subtitle: Text(isFa
                  ? 'مشاهده و ویرایش پروفایل'
                  : 'View and edit your profile'),
            ),
          ),
          Card(
            child: ListTile(
              leading: const Icon(Icons.settings),
              title: Text(isFa ? 'تنظیمات' : 'Settings'),
              subtitle: Text(isFa
                  ? 'پیکربندی اپلیکیشن'
                  : 'Configure application'),
            ),
          ),
          Card(
            child: ListTile(
              leading: const Icon(Icons.logout),
              title: Text(isFa ? 'خروج' : 'Log Out'),
              trailing: const Icon(Icons.chevron_right),
            ),
          ),
          const SizedBox(height: 16),
          Text(
            isFa
                ? 'خوش آمدید، کاربر!'
                : 'Welcome, User!',
            style: const TextStyle(fontSize: 18),
          ),
          const SizedBox(height: 8),
          Text(
            isFa
                ? '۵ مورد در لیست شما وجود دارد'
                : 'You have 5 items in your list',
          ),
        ],
      ),
    );
  }
}
