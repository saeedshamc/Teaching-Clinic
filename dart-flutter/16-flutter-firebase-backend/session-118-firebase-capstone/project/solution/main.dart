import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:firebase_analytics/firebase_analytics.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:firebase_crashlytics/firebase_crashlytics.dart';
import 'package:firebase_remote_config/firebase_remote_config.dart';
import 'package:firebase_storage/firebase_storage.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Firebase.initializeApp();
  FlutterError.onError =
      FirebaseCrashlytics.instance.recordFlutterFatalError;
  PlatformDispatcher.instance.onError = (e, s) {
    FirebaseCrashlytics.instance.recordError(e, s, fatal: true);
    return true;
  };
  runApp(const SocialFeedApp());
}

class SocialFeedApp extends StatelessWidget {
  const SocialFeedApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        title: 'Social Feed',
        theme: ThemeData(colorSchemeSeed: Colors.pink, useMaterial3: true),
        home: const AuthGate(),
      );
}

class AuthGate extends StatelessWidget {
  const AuthGate({super.key});
  @override
  Widget build(BuildContext context) {
    return StreamBuilder<User?>(
      stream: FirebaseAuth.instance.authStateChanges(),
      builder: (context, snapshot) {
        if (snapshot.connectionState == ConnectionState.waiting) {
          return const Scaffold(body: Center(child: CircularProgressIndicator()));
        }
        if (snapshot.hasData) return const FeedPage();
        return const LoginPage();
      },
    );
  }
}

class LoginPage extends StatefulWidget {
  const LoginPage({super.key});
  @override
  State<LoginPage> createState() => _LoginPageState();
}

class _LoginPageState extends State<LoginPage> {
  final _emailCtrl = TextEditingController();
  final _passCtrl = TextEditingController();
  bool _loading = false;

  Future<void> _auth(Future<UserCredential> Function() action) async {
    setState(() => _loading = true);
    try {
      await action();
      await FirebaseAnalytics.instance.logEvent(name: 'auth_success');
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context)
            .showSnackBar(SnackBar(content: Text('Error: $e')));
      }
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 360),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              const Icon(Icons.photo_library, size: 64, color: Colors.pink),
              const SizedBox(height: 16),
              TextField(
                controller: _emailCtrl,
                keyboardType: TextInputType.emailAddress,
                decoration: const InputDecoration(
                    labelText: 'Email', border: OutlineInputBorder()),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: _passCtrl,
                obscureText: true,
                decoration: const InputDecoration(
                    labelText: 'Password', border: OutlineInputBorder()),
              ),
              const SizedBox(height: 16),
              SizedBox(
                width: double.infinity,
                child: FilledButton(
                  onPressed: _loading
                      ? null
                      : () => _auth(() => FirebaseAuth.instance
                          .signInWithEmailAndPassword(
                              email: _emailCtrl.text.trim(),
                              password: _passCtrl.text)),
                  child: const Text('Sign In'),
                ),
              ),
              const SizedBox(height: 8),
              SizedBox(
                width: double.infinity,
                child: OutlinedButton(
                  onPressed: _loading
                      ? null
                      : () => _auth(() async {
                            final cred = await FirebaseAuth.instance
                                .createUserWithEmailAndPassword(
                                    email: _emailCtrl.text.trim(),
                                    password: _passCtrl.text);
                            await FirebaseFirestore.instance
                                .collection('users')
                                .doc(cred.user!.uid)
                                .set({
                              'email': _emailCtrl.text.trim(),
                              'displayName': 'User',
                              'createdAt': FieldValue.serverTimestamp(),
                            });
                            return cred;
                          }),
                  child: const Text('Sign Up'),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

class FeedPage extends StatefulWidget {
  const FeedPage({super.key});
  @override
  State<FeedPage> createState() => _FeedPageState();
}

class _FeedPageState extends State<FeedPage> {
  final _rc = FirebaseRemoteConfig.instance;
  final _textCtrl = TextEditingController();
  final _picker = ImagePicker();
  int _maxPosts = 20;
  bool _commentsEnabled = false;

  @override
  void initState() {
    super.initState();
    _initConfig();
  }

  Future<void> _initConfig() async {
    await _rc.setConfigSettings(RemoteConfigSettings(
      fetchTimeout: const Duration(minutes: 1),
      minimumFetchInterval: const Duration(hours: 1),
    ));
    await _rc.setDefaults({
      'max_posts_per_page': 20,
      'feature_comments': false,
      'welcome_message': 'Welcome!',
    });
    await _rc.fetchAndActivate();
    if (mounted) {
      setState(() {
        _maxPosts = _rc.getInt('max_posts_per_page');
        _commentsEnabled = _rc.getBool('feature_comments');
      });
    }
  }

  Future<void> _createPost() async {
    final text = _textCtrl.text.trim();
    if (text.isEmpty) return;
    final user = FirebaseAuth.instance.currentUser!;

    String? imageUrl;
    final picked = await _picker.pickImage(source: ImageSource.gallery);
    if (picked != null) {
      final bytes = await picked.readAsBytes();
      final ref = FirebaseStorage.instance.ref(
          'posts/${DateTime.now().millisecondsSinceEpoch}.jpg');
      await ref.putData(bytes,
          SettableMetadata(contentType: 'image/jpeg'));
      imageUrl = await ref.getDownloadURL();
    }

    await FirebaseFirestore.instance.collection('posts').add({
      'userId': user.uid,
      'userName': user.email?.split('@').first ?? 'User',
      'text': text,
      'imageUrl': imageUrl,
      'likes': 0,
      'likedBy': <String>[],
      'createdAt': FieldValue.serverTimestamp(),
    });
    _textCtrl.clear();
    await FirebaseAnalytics.instance.logEvent(name: 'post_created',
        parameters: {'has_image': imageUrl != null});
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(_rc.getString('welcome_message')),
        actions: [
          IconButton(
            icon: const Icon(Icons.logout),
            onPressed: () => FirebaseAuth.instance.signOut(),
          ),
        ],
      ),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(8),
            child: Row(
              children: [
                Expanded(
                  child: TextField(
                    controller: _textCtrl,
                    decoration: const InputDecoration(
                        hintText: 'Share something...',
                        border: OutlineInputBorder()),
                  ),
                ),
                IconButton.filled(
                    onPressed: _createPost, icon: const Icon(Icons.send)),
              ],
            ),
          ),
          Expanded(
            child: StreamBuilder<QuerySnapshot>(
              stream: FirebaseFirestore.instance
                  .collection('posts')
                  .orderBy('createdAt', descending: true)
                  .limit(_maxPosts)
                  .snapshots(),
              builder: (context, snapshot) {
                if (!snapshot.hasData) {
                  return const Center(child: CircularProgressIndicator());
                }
                final posts = snapshot.data!.docs;
                return ListView.builder(
                  itemCount: posts.length,
                  itemBuilder: (context, i) =>
                      PostCard(doc: posts[i], showComments: _commentsEnabled),
                );
              },
            ),
          ),
        ],
      ),
    );
  }
}

class PostCard extends StatelessWidget {
  final QueryDocumentSnapshot doc;
  final bool showComments;
  const PostCard({super.key, required this.doc, required this.showComments});

  @override
  Widget build(BuildContext context) {
    final data = doc.data()! as Map<String, dynamic>;
    final userId = FirebaseAuth.instance.currentUser?.uid;
    final likedBy = (data['likedBy'] as List?) ?? [];
    final isLiked = likedBy.contains(userId);
    final likes = data['likes'] as int? ?? 0;

    return Card(
      margin: const EdgeInsets.symmetric(horizontal: 12, vertical: 6),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(data['userName'] as String? ?? 'User',
                style: const TextStyle(fontWeight: FontWeight.bold)),
            const SizedBox(height: 4),
            Text(data['text'] as String? ?? ''),
            if (data['imageUrl'] != null)
              Padding(
                padding: const EdgeInsets.only(top: 8),
                child: Image.network(data['imageUrl'] as String,
                    height: 200, fit: BoxFit.cover),
              ),
            Row(
              children: [
                IconButton(
                  icon: Icon(
                    isLiked ? Icons.favorite : Icons.favorite_border,
                    color: isLiked ? Colors.red : null,
                  ),
                  onPressed: () async {
                    await doc.reference.update({
                      'likes': isLiked ? likes - 1 : likes + 1,
                      'likedBy': isLiked
                          ? FieldValue.arrayRemove([userId])
                          : FieldValue.arrayUnion([userId]),
                    });
                    await FirebaseAnalytics.instance.logEvent(
                        name: isLiked ? 'unlike' : 'like');
                  },
                ),
                Text('$likes'),
                if (showComments) ...[
                  const SizedBox(width: 16),
                  const Icon(Icons.comment, size: 20),
                  const SizedBox(width: 4),
                  const Text('Comments'),
                ],
              ],
            ),
          ],
        ),
      ),
    );
  }
}
