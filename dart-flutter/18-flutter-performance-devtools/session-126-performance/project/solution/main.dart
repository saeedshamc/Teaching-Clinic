import 'package:flutter/material.dart';

void main() => runApp(const NewsFeedApp());

class NewsFeedApp extends StatelessWidget {
  const NewsFeedApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.red, useMaterial3: true),
        home: const NewsFeedPage(),
      );
}

class NewsItem {
  final String id;
  final String title;
  final String source;
  final String imageUrl;

  const NewsItem({
    required this.id,
    required this.title,
    required this.source,
    required this.imageUrl,
  });
}

class NewsFeedPage extends StatefulWidget {
  const NewsFeedPage({super.key});
  @override
  State<NewsFeedPage> createState() => _NewsFeedPageState();
}

class _NewsFeedPageState extends State<NewsFeedPage> {
  final _filterNotifier = ValueNotifier<String>('');
  late final List<NewsItem> _allNews;

  @override
  void initState() {
    super.initState();
    _allNews = _generateNews();
  }

  List<NewsItem> _generateNews() {
    return List.generate(1000, (i) => NewsItem(
          id: 'news_$i',
          title: 'News Article ${i + 1}: '
              '${List.generate(5, (_) => 'Lorem ipsum').join(' ')}',
          source: 'Source ${(i % 10) + 1}',
          imageUrl: 'https://picsum.photos/200/200?random=$i',
        ));
  }

  @override
  void dispose() {
    _filterNotifier.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('News Feed'),
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(60),
          child: Padding(
            padding: const EdgeInsets.all(8),
            child: TextField(
              decoration: const InputDecoration(
                hintText: 'Filter news...',
                prefixIcon: Icon(Icons.search),
                border: OutlineInputBorder(),
              ),
              onChanged: (v) => _filterNotifier.value = v,
            ),
          ),
        ),
      ),
      body: ValueListenableBuilder<String>(
        valueListenable: _filterNotifier,
        builder: (context, filter, child) {
          final filtered = filter.isEmpty
              ? _allNews
              : _allNews
                  .where((n) =>
                      n.title.toLowerCase().contains(filter.toLowerCase()))
                  .toList();

          return ListView.builder(
            itemCount: filtered.length,
            itemBuilder: (context, i) => RepaintBoundary(
              child: _NewsCard(item: filtered[i]),
            ),
          );
        },
      ),
    );
  }
}

class _NewsCard extends StatelessWidget {
  final NewsItem item;
  const _NewsCard({required this.item});

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
      child: ListTile(
        leading: CircleAvatar(
          backgroundColor: Colors.red.shade100,
          child: const Icon(Icons.article, color: Colors.red),
        ),
        title: Text(
          item.title,
          maxLines: 2,
          overflow: TextOverflow.ellipsis,
        ),
        subtitle: Text(item.source),
        trailing: const Icon(Icons.chevron_right),
      ),
    );
  }
}
