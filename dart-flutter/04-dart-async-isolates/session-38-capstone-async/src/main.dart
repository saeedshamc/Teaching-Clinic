// Capstone Async — جلسه ۳۸
// اجرای: dart run src/main.dart
import 'dart:async';
import 'dart:isolate';
import 'dart:math';

// ---------- DataSource ----------
class DataSource {
  Stream<List<int>> generateData(int count) async* {
    for (var i = 0; i < count; i++) {
      yield List.generate(100, (_) => Random().nextInt(1000));
      await Future.delayed(Duration(milliseconds: 50));
    }
  }
}

// ---------- ProgressReporter ----------
class ProgressReporter {
  final _controller = StreamController<Map<String, dynamic>>.broadcast();
  Stream<Map<String, dynamic>> get stream => _controller.stream;

  void report(String stage, int progress, String message) {
    _controller.add({
      'stage': stage,
      'progress': progress,
      'message': message,
      'timestamp': DateTime.now().toIso8601String(),
    });
  }

  Future<void> close() => _controller.close();
}

// ---------- DataProcessor ----------
class DataProcessor {
  final ProgressReporter reporter;
  DataProcessor(this.reporter);

  Future<List<int>> processInIsolate(List<int> data, String id) async {
    var port = ReceivePort();
    await Isolate.spawn(_processWorker, _ProcessMessage(data, id, port.sendPort));
    return await port.first as List<int>;
  }

  Future<List<List<int>>> processBatch(List<List<int>> batches) async {
    var results = <List<int>>[];
    for (var i = 0; i < batches.length; i++) {
      reporter.report('processing', ((i + 1) / batches.length * 100).round(),
          'Processing batch ${i + 1}/${batches.length}');
      var result = await processInIsolate(batches[i], 'batch_$i');
      results.add(result);
    }
    return results;
  }
}

class _ProcessMessage {
  final List<int> data;
  final String id;
  final SendPort replyPort;
  _ProcessMessage(this.data, this.id, this.replyPort);
}

void _processWorker(_ProcessMessage msg) {
  var result = msg.data.map((x) => x * x).toList();
  msg.replyPort.send(result);
  Isolate.exit(msg.replyPort, null);
}

// ---------- ErrorHandler ----------
class ErrorHandler {
  void handle(String context, dynamic error) {
    print('[ERROR] $context: $error');
  }
}

// ---------- Pipeline ----------
class Pipeline {
  final DataSource source;
  final DataProcessor processor;
  final ProgressReporter reporter;
  final ErrorHandler errorHandler;

  Pipeline(this.source, this.processor, this.reporter, this.errorHandler);

  Future<void> run(int batchCount) async {
    reporter.report('init', 0, 'Starting pipeline');

    try {
      var batches = <List<int>>[];
      await for (var batch in source.generateData(batchCount)) {
        batches.add(batch);
      }
      reporter.report('loaded', 20, 'Loaded ${batches.length} batches');

      var processed = await processor.processBatch(batches);
      reporter.report('done', 100, 'Processed ${processed.length} batches');

      var totalSum = processed
          .expand<int>((b) => b)
          .reduce((a, b) => a + b);
      print('Total sum: $totalSum');
    } catch (e) {
      errorHandler.handle('pipeline', e);
    } finally {
      await reporter.close();
    }
  }
}

void main() async {
  var reporter = ProgressReporter();
  reporter.stream.listen((progress) {
    print('[${progress['stage']}] ${progress['progress']}% — ${progress['message']}');
  });

  var pipeline = Pipeline(
    DataSource(),
    DataProcessor(reporter),
    reporter,
    ErrorHandler(),
  );

  await pipeline.run(5);
  print('Pipeline complete');
}
