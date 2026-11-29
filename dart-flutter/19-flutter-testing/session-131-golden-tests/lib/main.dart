import 'package:flutter/material.dart';

void main() => runApp(const GoldenApp());

class GoldenApp extends StatelessWidget {
  const GoldenApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Golden Test Demo',
      theme: ThemeData(colorSchemeSeed: Colors.purple, useMaterial3: true),
      home: const GoldenPage(),
    );
  }
}

enum ButtonState { default_, loading, disabled }

class CustomButton extends StatelessWidget {
  final String label;
  final ButtonState state;
  final VoidCallback? onPressed;

  const CustomButton({
    super.key,
    required this.label,
    this.state = ButtonState.default_,
    this.onPressed,
  });

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: state == ButtonState.disabled ? null : onPressed,
      child: state == ButtonState.loading
          ? const SizedBox(
              width: 20,
              height: 20,
              child: CircularProgressIndicator(strokeWidth: 2),
            )
          : Text(label),
    );
  }
}

class ProfileCard extends StatelessWidget {
  final String name;
  final String email;
  final String avatarUrl;

  const ProfileCard({
    super.key,
    required this.name,
    required this.email,
    required this.avatarUrl,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(16),
        child: Row(
          children: [
            CircleAvatar(
              radius: 30,
              backgroundColor: Colors.purple.shade100,
              child: Text(
                name.isNotEmpty ? name[0] : '?',
                style: const TextStyle(fontSize: 24),
              ),
            ),
            const SizedBox(width: 16),
            Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(name, style: const TextStyle(fontSize: 18)),
                Text(email, style: const TextStyle(color: Colors.grey)),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class GoldenPage extends StatelessWidget {
  const GoldenPage({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Golden Test Demo')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          const ProfileCard(
            name: 'Saeed',
            email: 'saeed@example.com',
            avatarUrl: '',
          ),
          const SizedBox(height: 16),
          CustomButton(
            label: 'Default',
            onPressed: () {},
          ),
          const SizedBox(height: 8),
          CustomButton(
            label: 'Loading',
            state: ButtonState.loading,
          ),
          const SizedBox(height: 8),
          CustomButton(
            label: 'Disabled',
            state: ButtonState.disabled,
          ),
        ],
      ),
    );
  }
}
