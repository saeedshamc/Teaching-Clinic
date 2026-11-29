// Word Frequency — پاسخ پروژهٔ جلسه ۲۵
void main() {
  var text = 'hello world hello dart world flutter dart hello';
  var words = text.split(' ');
  var freq = <String, int>{};

  for (var w in words) {
    freq[w] = (freq[w] ?? 0) + 1;
  }

  var sorted = freq.entries.toList()
    ..sort((a, b) => b.value.compareTo(a.value));

  print('=== Word Frequency ===');
  for (var e in sorted) {
    print('${e.key}: ${e.value}');
  }
}
