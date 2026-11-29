// Parallel Image Processor — پاسخ پروژهٔ جلسه ۳۶
import 'dart:async';
import 'dart:isolate';
import 'dart:math';

class ImageProcessor {
  Future<List<String>> processBatch(List<String> images) async {
    var startTime = DateTime.now();
    var results = await Future.wait(
        images.map((img) => _processImageIsolate(img)).toList());
    var elapsed = DateTime.now().difference(startTime).inMilliseconds;
    print('Total time: ${elapsed}ms (parallel)');
    return results;
  }

  Future<String> _processImageIsolate(String image) async {
    var port = ReceivePort();
    await Isolate.spawn(_processWorker, _ProcessMessage(image, port.sendPort));
    return (await port.first) as String;
  }
}

class _ProcessMessage {
  final String image;
  final SendPort replyPort;
  _ProcessMessage(this.image, this.replyPort);
}

void _processWorker(_ProcessMessage msg) {
  var startTime = DateTime.now();
  var random = Random();
  var result = 0;
  for (var i = 0; i < 50000000; i++) {
    result += random.nextInt(100);
  }
  var elapsed = DateTime.now().difference(startTime).inMilliseconds;
  msg.replyPort.send('${msg.image}: processed in ${elapsed}ms');
  Isolate.exit(msg.replyPort, null);
}

void main() async {
  var processor = ImageProcessor();
  var images = ['img1.jpg', 'img2.jpg', 'img3.jpg', 'img4.jpg'];
  print('Processing ${images.length} images...');
  var results = await processor.processBatch(images);
  results.forEach(print);
}
