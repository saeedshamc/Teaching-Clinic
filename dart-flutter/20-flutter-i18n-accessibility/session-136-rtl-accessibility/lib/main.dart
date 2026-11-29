import 'package:flutter/material.dart';

void main() => runApp(const RtlApp());

class RtlApp extends StatefulWidget {
  const RtlApp({super.key});

  @override
  State<RtlApp> createState() => _RtlAppState();
}

class _RtlAppState extends State<RtlApp> {
  bool _isRtl = true; // Persian default

  void _toggleDirection() {
    setState(() => _isRtl = !_isRtl);
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'RTL Demo',
      theme: ThemeData(colorSchemeSeed: Colors.blue, useMaterial3: true),
      home: Directionality(
        textDirection: _isRtl ? TextDirection.rtl : TextDirection.ltr,
        child: Scaffold(
          appBar: AppBar(
            title: Text(_isRtl ? 'اپلیکیشن' : 'Application'),
            actions: [
              IconButton(
                icon: const Icon(Icons.language),
                onPressed: _toggleDirection,
                tooltip: _isRtl ? 'Switch to English' : 'تغییر به فارسی',
              ),
            ],
          ),
          body: ListView(
            padding: EdgeInsetsDirectional.only(
              start: 16,
              end: 16,
              top: 16,
            ),
            children: [
              // RTL-aware Row — automatically flips
              Row(
                children: [
                  Semantics(
                    label: _isRtl ? 'آواتار کاربر' : 'User avatar',
                    child: const CircleAvatar(child: Text('U')),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(_isRtl ? 'کاربر تست' : 'Test User',
                            style: const TextStyle(fontSize: 18)),
                        Text(_isRtl ? 'admin@example.com' : 'admin@example.com',
                            style: const TextStyle(color: Colors.grey)),
                      ],
                    ),
                  ),
                  Semantics(
                    button: true,
                    label: _isRtl ? 'حذف' : 'Delete',
                    child: IconButton(
                      icon: const Icon(Icons.delete),
                      onPressed: () {},
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 16),
              // Directional padding demo
              Card(
                child: Padding(
                  padding: EdgeInsetsDirectional.only(
                    start: 16,
                    end: 16,
                    top: 16,
                    bottom: 16,
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(_isRtl ? 'تنظیمات' : 'Settings',
                          style: const TextStyle(fontWeight: FontWeight.bold)),
                      const SizedBox(height: 8),
                      SwitchListTile(
                        title: Text(_isRtl ? 'حالت تاریک' : 'Dark Mode'),
                        value: false,
                        onChanged: (_) {},
                      ),
                      SwitchListTile(
                        title: Text(_isRtl ? 'اعلان‌ها' : 'Notifications'),
                        value: true,
                        onChanged: (_) {},
                      ),
                    ],
                  ),
                ),
              ),
              const SizedBox(height: 16),
              // Semantic button
              Semantics(
                button: true,
                label: _isRtl ? 'ذخیره تغییرات' : 'Save changes',
                child: FilledButton.icon(
                  onPressed: () {},
                  icon: const Icon(Icons.save),
                  label: Text(_isRtl ? 'ذخیره' : 'Save'),
                ),
              ),
              const SizedBox(height: 16),
              // Progress with semantic value
              Semantics(
                label: _isRtl ? 'پیشرفت دانلود' : 'Download progress',
                value: '75%',
                child: const LinearProgressIndicator(value: 0.75),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
