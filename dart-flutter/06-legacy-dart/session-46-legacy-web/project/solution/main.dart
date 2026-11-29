// Web Migration Tool — پاسخ پروژهٔ جلسه ۴۶
import 'dart:io';

class MigrationAnalyzer {
  List<File> findFilesWithDartHtml(String directory) {
    var files = <File>[];
    var dir = Directory(directory);
    for (var entity in dir.listSync(recursive: true)) {
      if (entity is File && entity.path.endsWith('.dart')) {
        var content = entity.readAsStringSync();
        if (content.contains("import 'dart:html'")) {
          files.add(entity);
        }
      }
    }
    return files;
  }
}

class MigrationTransformer {
  String transform(String content) {
    var result = content;

    // Replace import
    result = result.replaceAll(
        "import 'dart:html' as html;", "import 'package:web/web.dart' as web;");
    result = result.replaceAll("import 'dart:html';", "import 'package:web/web.dart';");

    // Replace html. with web.
    result = result.replaceAll('html.', 'web.');

    // Replace .text with .textContent (simplified)
    result = result.replaceAll('.text =', '.textContent =');

    // Replace .classes with .classList
    result = result.replaceAll('.classes.', '.classList.');

    // Replace .onEvent.listen with .addEventListener
    result = result.replaceAll('.onClick.listen(', ".addEventListener('click', ");
    result = result.replaceAll('.onInput.listen(', ".addEventListener('input', ");
    result = result.replaceAll('.onSubmit.listen(', ".addEventListener('submit', ");

    return result;
  }
}

class MigrationReporter {
  void report(String file, List<String> changes) {
    print('Migrating ${file.split('/').last}...');
    for (var change in changes) {
      print('  ✓ $change');
    }
  }
}

class WebMigrator {
  final analyzer = MigrationAnalyzer();
  final transformer = MigrationTransformer();
  final reporter = MigrationReporter();

  Future<void> migrate(String directory) async {
    var files = analyzer.findFilesWithDartHtml(directory);
    print('Found ${files.length} files using dart:html');

    var migrated = 0;
    for (var file in files) {
      var content = file.readAsStringSync();
      var transformed = transformer.transform(content);
      file.writeAsStringSync(transformed);

      reporter.report(file.path, [
        'Replaced dart:html with package:web',
        'Updated API calls',
      ]);
      migrated++;
    }

    print('Migration complete: $migrated files updated');
  }
}

void main() async {
  var migrator = WebMigrator();
  var dir = Directory('lib');
  if (!dir.existsSync()) {
    print('Directory "lib" not found. Create it with dart:html files first.');
    return;
  }
  await migrator.migrate('lib');
}
