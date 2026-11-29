// News App UI — پاسخ پروژهٔ جلسه ۴۹
import 'package:flutter/material.dart';

void main() => runApp(const NewsApp());

class News {
  final String category;
  final String title;
  final String summary;
  final String timeAgo;
  const News(this.category, this.title, this.summary, this.timeAgo);
}

const newsList = [
  News('Technology', 'Flutter 3.0 Released', 'New features and performance improvements...', '2h ago'),
  News('Sports', 'Team Wins Championship', 'Amazing comeback in the final match...', '5h ago'),
  News('Technology', 'Dart 3 Patterns', 'Pattern matching brings new power...', '1d ago'),
  News('Business', 'Market Reaches All-Time High', 'Investors celebrate record numbers...', '1d ago'),
];

class NewsApp extends StatelessWidget {
  const NewsApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'News',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.red),
        useMaterial3: true,
      ),
      home: const NewsPage(),
    );
  }
}

class NewsPage extends StatelessWidget {
  const NewsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('News')),
      body: Column(
        children: [
          const CategoryBar(),
          Expanded(
            child: ListView.builder(
              padding: const EdgeInsets.all(12),
              itemCount: newsList.length,
              itemBuilder: (context, i) => NewsCard(news: newsList[i]),
            ),
          ),
        ],
      ),
    );
  }
}

class CategoryBar extends StatelessWidget {
  const CategoryBar({super.key});
  static const categories = ['All', 'Technology', 'Sports', 'Business'];

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 50,
      child: ListView(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 12),
        children: categories
            .map((c) => Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: Chip(label: Text(c)),
                ))
            .toList(),
      ),
    );
  }
}

class NewsCard extends StatelessWidget {
  final News news;
  const NewsCard({super.key, required this.news});

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.only(bottom: 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            height: 120,
            color: Theme.of(context).colorScheme.primaryContainer,
            child: const Center(child: Icon(Icons.image, size: 48)),
          ),
          Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(news.category,
                    style: TextStyle(
                        color: Theme.of(context).colorScheme.primary,
                        fontWeight: FontWeight.bold,
                        fontSize: 12)),
                const SizedBox(height: 4),
                Text(news.title,
                    style: const TextStyle(
                        fontSize: 16, fontWeight: FontWeight.bold)),
                const SizedBox(height: 4),
                Text(news.summary,
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: TextStyle(color: Colors.grey[600])),
                const SizedBox(height: 8),
                Text(news.timeAgo,
                    style: TextStyle(color: Colors.grey[500], fontSize: 12)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
