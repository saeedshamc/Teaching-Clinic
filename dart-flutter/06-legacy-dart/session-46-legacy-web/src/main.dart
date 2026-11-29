// Legacy Web: dart:html → package:web — جلسه ۴۶
// اجرا: dart run src/main.dart
//
// ⚠️ این فایل برای آموزش است — dart:html و package:web فقط در web کار می‌کنند.
// در Flutter web project از package:web استفاده کنید.
//
// ┌─────────────────────────────────────────────────────────────────┐
// │ dart:html (LEGACY — Dart 2)                                    │
// ├─────────────────────────────────────────────────────────────────┤
// │ import 'dart:html' as html;                                     │
// │                                                                 │
// │ // Get element                                                │
// │ var element = html.querySelector('#app');                      │
// │ element?.text = 'Hello';                                       │
// │                                                                 │
// │ // Window                                                    │
// │ html.window.alert('Hi');                                       │
// │ html.window.location.href = 'https://example.com';             │
// │                                                                 │
// │ // Classes                                                   │
// │ element?.classes.add('active');                                │
// │ element?.classes.remove('hidden');                             │
// │                                                                 │
// │ // Events                                                    │
// │ element?.onClick.listen((event) { ... });                      │
// └─────────────────────────────────────────────────────────────────┘
//
// ┌─────────────────────────────────────────────────────────────────┐
// │ package:web (MODERN — Dart 3)                                   │
// ├─────────────────────────────────────────────────────────────────┤
// │ import 'package:web/web.dart' as web;                          │
// │                                                                 │
// │ // Get element                                                │
// │ var element = web.document.querySelector('#app');              │
// │ element?.textContent = 'Hello';                                │
// │                                                                 │
// │ // Window                                                    │
// │ web.window.alert('Hi');                                        │
// │ web.window.location.href = 'https://example.com';              │
// │                                                                 │
// │ // Classes                                                   │
// │ element?.classList.add('active');                              │
// │ element?.classList.remove('hidden');                           │
// │                                                                 │
// │ // Events                                                    │
// │ element?.addEventListener('click', (event) { ... });           │
// └─────────────────────────────────────────────────────────────────┘

void main() {
  print('=== dart:html vs package:web ===');
  print('');
  print('dart:html (LEGACY):');
  print('  import: dart:html');
  print('  prefix: html.');
  print('  text: element?.text');
  print('  classes: element?.classes');
  print('  events: element?.onClick.listen()');
  print('');
  print('package:web (MODERN):');
  print('  import: package:web/web.dart');
  print('  prefix: web.');
  print('  text: element?.textContent');
  print('  classes: element?.classList');
  print('  events: element?.addEventListener()');
  print('');
  print('Migration: simple rename + API updates');
}
