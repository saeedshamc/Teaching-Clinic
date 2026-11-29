# پاسخ تمرین‌های جلسه ۳۸

## آسان
```dart
var pipeline = Pipeline(DataSource(), DataProcessor(reporter), reporter, ErrorHandler());
await pipeline.run(3);
```

## متوسط
```dart
// Error injection
class FailingDataSource extends DataSource {
  @override
  Stream<List<int>> generateData(int count) async* {
    yield [1, 2, 3];
    throw Exception('Data source failed');
  }
}

// Configurable
class Pipeline {
  final int batchSize;
  Pipeline(..., this.batchSize);
}
```

## سخت
```dart
// Retry logic
Future<List<int>> processWithRetry(List<int> data, int maxRetries) async {
  for (var i = 0; i < maxRetries; i++) {
    try {
      return await processInIsolate(data, 'retry_$i');
    } catch (e) {
      if (i == maxRetries - 1) rethrow;
      await Future.delayed(Duration(seconds: 1));
    }
  }
  throw Exception('Max retries');
}

// Parallel processors
var results = await Future.wait(
  batches.map((b) => processor.processInIsolate(b, 'parallel')).toList()
);
```
