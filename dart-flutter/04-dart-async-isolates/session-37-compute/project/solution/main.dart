// Data Processor Service — پاسخ پروژهٔ جلسه ۳۷
import 'dart:async';
import 'dart:isolate';

class DataProcessor {
  Future<List<dynamic>> processBatch(List<dynamic> dataList) async {
    var startTime = DateTime.now();
    var results = await Future.wait(
        dataList.map((data) => _processIsolate(data)).toList());
    var elapsed = DateTime.now().difference(startTime).inMilliseconds;
    print('Total time: ${elapsed}ms');
    return results;
  }

  Future<dynamic> _processIsolate(dynamic data) async {
    var port = ReceivePort();
    await Isolate.spawn(_processWorker, _ProcessMessage(data, port.sendPort));
    return await port.first;
  }

  Future<List<String>> processImages(List<String> images) async {
    return await processBatch(images) as List<String>;
  }

  Future<List<String>> processText(List<String> texts) async {
    return await processBatch(texts) as List<String>;
  }
}

class _ProcessMessage {
  final dynamic data;
  final SendPort replyPort;
  _ProcessMessage(this.data, this.replyPort);
}

void _processWorker(_ProcessMessage msg) {
  var result = _heavyProcess(msg.data);
  msg.replyPort.send(result);
  Isolate.exit(msg.replyPort, null);
}

dynamic _heavyProcess(dynamic data) {
  if (data is List<int>) {
    return data.map((x) => x * x).toList();
  } else if (data is String) {
    return data.toUpperCase();
  } else if (data is int) {
    var result = 0;
    for (var i = 0; i < data; i++) {
      result += i;
    }
    return result;
  }
  return data;
}

void main() async {
  var processor = DataProcessor();
  var data = [
    [1, 2, 3, 4, 5],
    'hello',
    1000000,
    'world',
    [10, 20, 30],
  ];
  print('Processing batch of ${data.length} items...');
  var results = await processor.processBatch(data);
  results.asMap().forEach((i, r) => print('Item $i: $r'));
}
