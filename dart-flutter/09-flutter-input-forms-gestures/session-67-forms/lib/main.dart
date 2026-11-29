// جلسه ۶۷ — Form و Validation
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const FormApp());

class FormApp extends StatefulWidget {
  const FormApp({super.key});

  @override
  State<FormApp> createState() => _FormAppState();
}

class _FormAppState extends State<FormApp> {
  final _formKey = GlobalKey<FormState>();
  String _name = '';
  String _email = '';
  String _password = '';
  int _age = 0;
  bool _terms = false;
  bool _submitted = false;

  void _submit() {
    if (_formKey.currentState!.validate()) {
      _formKey.currentState!.save();
      setState(() => _submitted = true);
    }
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Form Demo',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.green), useMaterial3: true),
      home: Scaffold(
        appBar: AppBar(title: const Text('Registration Form')),
        body: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Form(
            key: _formKey,
            autovalidateMode: AutovalidateMode.onUserInteraction,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                TextFormField(
                  decoration: const InputDecoration(labelText: 'Name', border: OutlineInputBorder()),
                  validator: (v) {
                    if (v == null || v.isEmpty) return 'Name is required';
                    if (v.length < 2) return 'Min 2 characters';
                    return null;
                  },
                  onSaved: (v) => _name = v!,
                ),
                const SizedBox(height: 12),
                TextFormField(
                  decoration: const InputDecoration(labelText: 'Email', border: OutlineInputBorder()),
                  keyboardType: TextInputType.emailAddress,
                  validator: (v) {
                    if (v == null || v.isEmpty) return 'Email is required';
                    if (!RegExp(r'^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$').hasMatch(v)) return 'Invalid email';
                    return null;
                  },
                  onSaved: (v) => _email = v!,
                ),
                const SizedBox(height: 12),
                TextFormField(
                  decoration: const InputDecoration(labelText: 'Password', border: OutlineInputBorder()),
                  obscureText: true,
                  validator: (v) {
                    if (v == null || v.isEmpty) return 'Password required';
                    if (v.length < 6) return 'Min 6 characters';
                    if (!v.contains(RegExp(r'[A-Z]'))) return 'Need uppercase';
                    if (!v.contains(RegExp(r'[0-9]'))) return 'Need number';
                    return null;
                  },
                  onSaved: (v) => _password = v!,
                ),
                const SizedBox(height: 12),
                TextFormField(
                  decoration: const InputDecoration(labelText: 'Age', border: OutlineInputBorder()),
                  keyboardType: TextInputType.number,
                  validator: (v) {
                    if (v == null || v.isEmpty) return 'Age required';
                    final age = int.tryParse(v);
                    if (age == null) return 'Must be number';
                    if (age < 18) return 'Must be 18+';
                    return null;
                  },
                  onSaved: (v) => _age = int.parse(v!),
                ),
                const SizedBox(height: 12),
                CheckboxListTile(
                  title: const Text('I agree to terms'),
                  value: _terms,
                  onChanged: (v) => setState(() => _terms = v!),
                  controlAffinity: ListTileControlAffinity.leading,
                ),
                const SizedBox(height: 16),
                FilledButton.icon(
                  onPressed: _submit,
                  icon: const Icon(Icons.check),
                  label: const Text('Register'),
                ),
                if (_submitted) ...[
                  const SizedBox(height: 16),
                  Card(
                    color: Colors.green[50],
                    child: Padding(
                      padding: const EdgeInsets.all(12),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          const Text('Registration Successful!', style: TextStyle(fontWeight: FontWeight.bold)),
                          Text('Name: $_name'),
                          Text('Email: $_email'),
                          Text('Age: $_age'),
                          Text('Password length: ${_password.length}'),
                        ],
                      ),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}
