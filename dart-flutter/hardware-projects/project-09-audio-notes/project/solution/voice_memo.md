# پاسخ پروژهٔ Voice Memo Pro

```dart
// Folder structure
final docsDir = await getApplicationDocumentsDirectory();
final folder = Directory('${docsDir.path}/memos');
await folder.create(recursive: true);
// فایل‌ها: memo_<timestamp>.m4a + meta.json
```
