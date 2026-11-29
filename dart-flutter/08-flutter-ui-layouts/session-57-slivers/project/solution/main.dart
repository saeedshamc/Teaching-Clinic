// Social Media Feed — پاسخ جلسهٔ ۵۷
import 'package:flutter/material.dart';

void main() => runApp(const FeedApp());

class Post {
  final String user;
  final String caption;
  final int likes;
  final int comments;
  final IconData icon;
  const Post(this.user, this.caption, this.likes, this.comments, this.icon);
}

const posts = [
  Post('Ali', 'Beautiful sunset today! 🌅', 234, 12, Icons.wb_sunny),
  Post('Sara', 'New project launch 🚀', 189, 8, Icons.rocket_launch),
  Post('Reza', 'Coding all day 💻', 156, 23, Icons.code),
  Post('Maryam', 'Weekend vibes ✨', 312, 45, Icons.beach_access),
  Post('Omkar', 'Flutter tips #flutter', 445, 67, Icons.flutter_dash),
];

class FeedApp extends StatelessWidget {
  const FeedApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Feed',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue),
        useMaterial3: true,
      ),
      home: const FeedPage(),
    );
  }
}

class FeedPage extends StatelessWidget {
  const FeedPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      floatingActionButton: FloatingActionButton(
        onPressed: () {},
        child: const Icon(Icons.add),
      ),
      body: CustomScrollView(
        slivers: [
          // Header
          SliverAppBar(
            expandedHeight: 160,
            pinned: true,
            flexibleSpace: FlexibleSpaceBar(
              title: const Text('Feed'),
              background: Container(
                decoration: BoxDecoration(
                  gradient: LinearGradient(
                    colors: [Colors.blue[300]!, Colors.blue[700]!],
                  ),
                ),
                child: const Center(
                  child: CircleAvatar(
                    radius: 30,
                    child: Icon(Icons.person, size: 30),
                  ),
                ),
              ),
            ),
          ),
          // Stories
          SliverToBoxAdapter(
            child: SizedBox(
              height: 100,
              child: ListView(
                scrollDirection: Axis.horizontal,
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                children: List.generate(10, (i) => Padding(
                  padding: const EdgeInsets.only(right: 12),
                  child: Column(
                    children: [
                      CircleAvatar(
                        radius: 24,
                        backgroundColor: i % 2 == 0 ? Colors.blue : Colors.pink,
                        child: Text('${i + 1}', style: const TextStyle(color: Colors.white)),
                      ),
                      const SizedBox(height: 4),
                      Text('User ${i + 1}', style: const TextStyle(fontSize: 10)),
                    ],
                  ),
                )),
              ),
            ),
          ),
          // Posts
          SliverList(
            delegate: SliverChildBuilderDelegate(
              (context, index) => PostCard(post: posts[index % posts.length]),
              childCount: 20,
            ),
          ),
        ],
      ),
    );
  }
}

class PostCard extends StatelessWidget {
  final Post post;
  const PostCard({super.key, required this.post});

  @override
  Widget build(BuildContext context) {
    return Card(
      margin: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      clipBehavior: Clip.antiAlias,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // Header
          ListTile(
            leading: CircleAvatar(child: Text(post.user[0])),
            title: Text(post.user, style: const TextStyle(fontWeight: FontWeight.bold)),
            subtitle: Text('2 hours ago'),
            trailing: const Icon(Icons.more_vert),
          ),
          // Image placeholder
          Container(
            height: 200,
            color: Theme.of(context).colorScheme.primaryContainer,
            child: Icon(post.icon, size: 64),
          ),
          // Actions
          Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(post.caption, style: const TextStyle(fontSize: 14)),
                const SizedBox(height: 8),
                Row(
                  children: [
                    _ActionIcon(icon: Icons.favorite_border, label: '${post.likes}'),
                    const SizedBox(width: 16),
                    _ActionIcon(icon: Icons.chat_bubble_outline, label: '${post.comments}'),
                    const SizedBox(width: 16),
                    _ActionIcon(icon: Icons.share, label: 'Share'),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _ActionIcon extends StatelessWidget {
  final IconData icon;
  final String label;
  const _ActionIcon({required this.icon, required this.label});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Icon(icon, size: 20, color: Colors.grey[600]),
        const SizedBox(width: 4),
        Text(label, style: TextStyle(fontSize: 12, color: Colors.grey[600])),
      ],
    );
  }
}
