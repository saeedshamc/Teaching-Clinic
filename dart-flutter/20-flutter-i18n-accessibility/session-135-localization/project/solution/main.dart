import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

void main() => runApp(const MultiLangApp());

class MultiLangApp extends StatefulWidget {
  const MultiLangApp({super.key});

  @override
  State<MultiLangApp> createState() => _MultiLangAppState();
}

class _MultiLangAppState extends State<MultiLangApp> {
  Locale _locale = const Locale('fa');

  void _toggleLocale() {
    setState(() {
      _locale = _locale.languageCode == 'fa'
          ? const Locale('en')
          : const Locale('fa');
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Multi-language App',
      locale: _locale,
      supportedLocales: const [Locale('en'), Locale('fa')],
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      theme: ThemeData(colorSchemeSeed: Colors.indigo, useMaterial3: true),
      home: Builder(
        builder: (context) {
          final isFa = Localizations.localeOf(context).languageCode == 'fa';
          return Scaffold(
            appBar: AppBar(
              title: Text(isFa ? 'اپلیکیشن' : 'App'),
              actions: [
                IconButton(
                  icon: const Icon(Icons.language),
                  onPressed: _toggleLocale,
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
                    subtitle: Text(isFa ? 'مشاهده پروفایل' : 'View profile'),
                  ),
                ),
                Card(
                  child: ListTile(
                    leading: const Icon(Icons.settings),
                    title: Text(isFa ? 'تنظیمات' : 'Settings'),
                    subtitle: Text(isFa ? 'پیکربندی' : 'Configure'),
                  ),
                ),
                Card(
                  child: ListTile(
                    leading: const Icon(Icons.logout),
                    title: Text(isFa ? 'خروج' : 'Logout'),
                  ),
                ),
                const SizedBox(height: 16),
                Text(
                  isFa ? 'خوش آمدید!' : 'Welcome!',
                  style: const TextStyle(fontSize: 20),
                ),
                Text(
                  isFa
                      ? 'شما ۳ مورد دارید'
                      : 'You have 3 items',
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}
