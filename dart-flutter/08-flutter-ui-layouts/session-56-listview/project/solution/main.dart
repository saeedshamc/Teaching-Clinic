// Photo Gallery — پاسخ جلسهٔ ۵۶
import 'package:flutter/material.dart';

void main() => runApp(const GalleryApp());

class Photo {
  final String caption;
  final String category;
  final IconData icon;
  const Photo(this.caption, this.category, this.icon);
}

const photos = [
  Photo('Mountain', 'Nature', Icons.landscape),
  Photo('Beach', 'Nature', Icons.beach_access),
  Photo('City Night', 'City', Icons.location_city),
  Photo('Portrait', 'People', Icons.person),
  Photo('Forest', 'Nature', Icons.park),
  Photo('Street', 'City', Icons.directions_car),
  Photo('Friends', 'People', Icons.groups),
  Photo('Sunset', 'Nature', Icons.wb_sunny),
];

class GalleryApp extends StatelessWidget {
  const GalleryApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Gallery',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue)),
      home: const GalleryPage(),
    );
  }
}

class GalleryPage extends StatefulWidget {
  const GalleryPage({super.key});

  @override
  State<GalleryPage> createState() => _GalleryPageState();
}

class _GalleryPageState extends State<GalleryPage> {
  String _filter = 'All';
  final _liked = <int>{};

  List<Photo> get _filtered =>
      _filter == 'All' ? photos : photos.where((p) => p.category == _filter).toList();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Gallery')),
      body: Column(
        children: [
          // Filter chips
          SizedBox(
            height: 50,
            child: ListView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 12),
              children: ['All', 'Nature', 'City', 'People']
                  .map((c) => Padding(
                        padding: const EdgeInsets.only(right: 8),
                        child: ChoiceChip(
                          label: Text(c),
                          selected: _filter == c,
                          onSelected: (_) => setState(() => _filter = c),
                        ),
                      ))
                  .toList(),
            ),
          ),
          // Grid
          Expanded(
            child: GridView.builder(
              padding: const EdgeInsets.all(12),
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2,
                childAspectRatio: 0.8,
                crossAxisSpacing: 12,
                mainAxisSpacing: 12,
              ),
              itemCount: _filtered.length,
              itemBuilder: (context, i) {
                final photo = _filtered[i];
                final idx = photos.indexOf(photo);
                return PhotoCard(
                  photo: photo,
                  isLiked: _liked.contains(idx),
                  onLike: () => setState(() {
                    _liked.contains(idx) ? _liked.remove(idx) : _liked.add(idx);
                  }),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}

class PhotoCard extends StatelessWidget {
  final Photo photo;
  final bool isLiked;
  final VoidCallback onLike;
  const PhotoCard({super.key, required this.photo, required this.isLiked, required this.onLike});

  @override
  Widget build(BuildContext context) {
    return Card(
      clipBehavior: Clip.antiAlias,
      child: Column(
        children: [
          Expanded(
            child: Container(
              color: Theme.of(context).colorScheme.primaryContainer,
              child: Icon(photo.icon, size: 48),
            ),
          ),
          Padding(
            padding: const EdgeInsets.all(8),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(photo.caption, style: const TextStyle(fontWeight: FontWeight.bold), maxLines: 1, overflow: TextOverflow.ellipsis),
                      Text(photo.category, style: TextStyle(fontSize: 12, color: Colors.grey[600])),
                    ],
                  ),
                ),
                IconButton(
                  icon: Icon(isLiked ? Icons.favorite : Icons.favorite_border,
                      color: isLiked ? Colors.red : null, size: 20),
                  onPressed: onLike,
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
