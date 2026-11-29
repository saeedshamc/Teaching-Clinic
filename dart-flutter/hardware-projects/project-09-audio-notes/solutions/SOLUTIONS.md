# پاسخ تمرین‌های پروژه ۹

## آسان

### ۱. Timer
```dart
int _seconds = 0;
_timer = Timer.periodic(const Duration(seconds: 1), (_) => setState(() => _seconds++));
Text('${_seconds ~/ 60}:${(_seconds % 60).toString().padLeft(2, '0')}')
```

### ۲. Waveform
```dart
// record amplitude stream یا AudioRecorder.onAmplitudeChanged
// CustomPaint با bars
```

## متوسط

### ۳. Title/tag
```dart
// TextField برای title + showDialog
final note = {'title': title, 'path': path, 'date': DateTime.now()};
```

### ۴. Persist
```dart
final prefs = await SharedPreferences.getInstance();
await prefs.setStringList('notes', notes.map((n) => jsonEncode(n)).toList());
```

## سخت

### ۵. Transcribe
```dart
final speech = stt.SpeechToText();
await speech.initialize();
speech.listen(onResult: (r) => _transcript = r.recognizedWords);
```

### ۶. Share
```dart
await Share.shareXFiles([XFile(path)]);
```
