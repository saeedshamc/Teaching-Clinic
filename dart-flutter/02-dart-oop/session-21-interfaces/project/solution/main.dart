// دستگاه‌های چندکاره — پاسخ پروژهٔ جلسه ۲۱
abstract class Printable { void printDoc(String doc); }
abstract class Scannable { void scan(String doc); }
abstract class Faxable { void fax(String doc, String number); }

class Printer implements Printable {
  @override void printDoc(String doc) => print('Printer printing $doc');
}

class Scanner implements Scannable {
  @override void scan(String doc) => print('Scanner scanning $doc');
}

class MultiFunctionDevice implements Printable, Scannable, Faxable {
  @override void printDoc(String doc) => print('MFD printing $doc');
  @override void scan(String doc) => print('MFD scanning $doc');
  @override void fax(String doc, String num) => print('MFD faxing $doc to $num');
}

void doPrint(Printable p, String doc) => p.printDoc(doc);

void main() {
  var printer = Printer();
  var mfd = MultiFunctionDevice();

  doPrint(printer, 'doc1');
  doPrint(mfd, 'doc2');
  mfd.scan('doc3');
  mfd.fax('doc4', '123-456');
}
