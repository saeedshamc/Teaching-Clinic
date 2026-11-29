// ETL Pipeline — پاسخ پروژهٔ جلسه ۳۸
import 'dart:async';
import 'dart:isolate';
import 'dart:math';

class ETLPipeline {
  final _progressController = StreamController<String>.broadcast();
  Stream<String> get progress => _progressController.stream;

  Future<void> run(int recordCount) async {
    var startTime = DateTime.now();
    try {
      _report('extract', 'Reading $recordCount records...');
      var rawData = await _extract(recordCount);

      _report('transform', 'Processing ${rawData.length} records...');
      var transformed = await _transform(rawData);

      _report('load', 'Writing ${transformed.length} records...');
      await _load(transformed);

      var elapsed = DateTime.now().difference(startTime).inMilliseconds;
      _report('done', 'Pipeline complete in ${elapsed}ms');
    } catch (e) {
      _report('error', 'Pipeline failed: $e');
    } finally {
      await _progressController.close();
    }
  }

  void _report(String stage, String message) {
    _progressController.add('[$stage] $message');
  }

  Future<List<Map<String, dynamic>>> _extract(int count) async {
    var data = <Map<String, dynamic>>[];
    for (var i = 0; i < count; i++) {
      data.add({
        'id': i,
        'value': Random().nextInt(1000),
        'name': 'record_$i',
      });
      if (i % 10 == 0) await Future.delayed(Duration(milliseconds: 10));
    }
    return data;
  }

  Future<List<Map<String, dynamic>>> _transform(
      List<Map<String, dynamic>> data) async {
    var results = <Map<String, dynamic>>[];
    var batchSize = 10;
    for (var i = 0; i < data.length; i += batchSize) {
      var batch = data.sublist(i, (i + batchSize).clamp(0, data.length));
      var processed = await _transformBatch(batch);
      results.addAll(processed);
      _report('transform',
          'Processed ${results.length}/${data.length} records');
    }
    return results;
  }

  Future<List<Map<String, dynamic>>> _transformBatch(
      List<Map<String, dynamic>> batch) async {
    var port = ReceivePort();
    await Isolate.spawn(
        _transformWorker, _TransformMessage(batch, port.sendPort));
    return await port.first as List<Map<String, dynamic>>;
  }

  Future<void> _load(List<Map<String, dynamic>> data) async {
    await Future.delayed(Duration(milliseconds: 100));
    print('Loaded ${data.length} records to database');
  }
}

class _TransformMessage {
  final List<Map<String, dynamic>> data;
  final SendPort replyPort;
  _TransformMessage(this.data, this.replyPort);
}

void _transformWorker(_TransformMessage msg) {
  var result = msg.data.map((record) {
    return {
      ...record,
      'transformed': true,
      'processed_at': DateTime.now().toIso8601String(),
    };
  }).toList();
  msg.replyPort.send(result);
  Isolate.exit(msg.replyPort, null);
}

void main() async {
  var pipeline = ETLPipeline();
  pipeline.progress.listen(print);
  await pipeline.run(50);
}
