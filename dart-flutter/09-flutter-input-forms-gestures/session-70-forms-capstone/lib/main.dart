// جلسه ۷۰ — Contact Manager Capstone
// اجرا: flutter run
import 'package:flutter/material.dart';

void main() => runApp(const ContactApp());

class Contact {
  final String id;
  final String name;
  final String email;
  final String phone;
  final String category; // Family, Work, Friends
  Contact({required this.id, required this.name, required this.email, required this.phone, required this.category});
}

class ContactApp extends StatefulWidget {
  const ContactApp({super.key});

  @override
  State<ContactApp> createState() => _ContactAppState();
}

class _ContactAppState extends State<ContactApp> {
  final List<Contact> _contacts = [
    Contact(id: '1', name: 'Alice Smith', email: 'alice@email.com', phone: '09120000001', category: 'Work'),
    Contact(id: '2', name: 'Bob Johnson', email: 'bob@email.com', phone: '09120000002', category: 'Family'),
    Contact(id: '3', name: 'Carol Williams', email: 'carol@email.com', phone: '09120000003', category: 'Friends'),
  ];
  int _nextId = 4;

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Contact Manager',
      theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue), useMaterial3: true),
      home: ContactListPage(
        contacts: _contacts,
        onAdd: (contact) => setState(() {
          contact = Contact(id: '${_nextId++}', name: contact.name, email: contact.email, phone: contact.phone, category: contact.category);
          _contacts.add(contact);
        }),
        onEdit: (index, contact) => setState(() {
          _contacts[index] = Contact(id: contact.id, name: contact.name, email: contact.email, phone: contact.phone, category: contact.category);
        }),
        onDelete: (index) => setState(() => _contacts.removeAt(index)),
      ),
    );
  }
}

class ContactListPage extends StatefulWidget {
  final List<Contact> contacts;
  final void Function(Contact) onAdd;
  final void Function(int, Contact) onEdit;
  final void Function(int) onDelete;
  const ContactListPage({super.key, required this.contacts, required this.onAdd, required this.onEdit, required this.onDelete});

  @override
  State<ContactListPage> createState() => _ContactListPageState();
}

class _ContactListPageState extends State<ContactListPage> {
  String _search = '';
  String _filter = 'All';
  final _searchController = TextEditingController();

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  List<Contact> get _filtered {
    return widget.contacts.where((c) {
      final matchesFilter = _filter == 'All' || c.category == _filter;
      final matchesSearch = _search.isEmpty || c.name.toLowerCase().contains(_search.toLowerCase());
      return matchesFilter && matchesSearch;
    }).toList();
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Contacts'),
        actions: [
          IconButton(
            icon: const Icon(Icons.person_add),
            onPressed: () async {
              final result = await Navigator.push<Contact>(
                context,
                MaterialPageRoute(builder: (_) => const ContactFormPage()),
              );
              if (result != null) widget.onAdd(result);
            },
          ),
        ],
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(100),
          child: Column(
            children: [
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 16),
                child: TextField(
                  controller: _searchController,
                  decoration: InputDecoration(
                    hintText: 'Search contacts...',
                    prefixIcon: const Icon(Icons.search),
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(8)),
                    contentPadding: const EdgeInsets.symmetric(vertical: 8),
                  ),
                  onChanged: (v) => setState(() => _search = v),
                ),
              ),
              const SizedBox(height: 8),
              SizedBox(
                height: 40,
                child: ListView(
                  scrollDirection: Axis.horizontal,
                  padding: const EdgeInsets.symmetric(horizontal: 16),
                  children: ['All', 'Work', 'Family', 'Friends'].map((f) => Padding(
                    padding: const EdgeInsets.only(right: 8),
                    child: ChoiceChip(label: Text(f), selected: _filter == f, onSelected: (_) => setState(() => _filter = f)),
                  )).toList(),
                ),
              ),
            ],
          ),
        ),
      ),
      body: _filtered.isEmpty
          ? const Center(child: Text('No contacts found'))
          : ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: _filtered.length,
              itemBuilder: (context, i) {
                final contact = _filtered[i];
                final index = widget.contacts.indexOf(contact);
                return ContactTile(
                  contact: contact,
                  onTap: () => _showDetail(contact, index),
                  onDelete: () => widget.onDelete(index),
                );
              },
            ),
    );
  }

  void _showDetail(Contact contact, int index) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => ContactDetailPage(
          contact: contact,
          onEdit: () async {
            final result = await Navigator.push<Contact>(
              context,
              MaterialPageRoute(builder: (_) => ContactFormPage(contact: contact)),
            );
            if (result != null) widget.onEdit(index, result);
          },
          onDelete: () {
            widget.onDelete(index);
            Navigator.pop(context);
          },
        ),
      ),
    );
  }
}

class ContactTile extends StatelessWidget {
  final Contact contact;
  final VoidCallback onTap;
  final VoidCallback onDelete;
  const ContactTile({super.key, required this.contact, required this.onTap, required this.onDelete});

  Color get _avatarColor => switch (contact.category) {
        'Work' => Colors.blue,
        'Family' => Colors.green,
        'Friends' => Colors.purple,
        _ => Colors.grey,
      };

  @override
  Widget build(BuildContext context) {
    return Dismissible(
      key: Key(contact.id),
      direction: DismissDirection.endToStart,
      background: Container(color: Colors.red, child: const Icon(Icons.delete, color: Colors.white)),
      onDismissed: (_) => onDelete(),
      child: Card(
        margin: const EdgeInsets.only(bottom: 8),
        child: ListTile(
          leading: CircleAvatar(
            backgroundColor: _avatarColor,
            child: Text(contact.name[0].toUpperCase(), style: const TextStyle(color: Colors.white)),
          ),
          title: Text(contact.name),
          subtitle: Text('${contact.phone} • ${contact.category}'),
          trailing: const Icon(Icons.chevron_right),
          onTap: onTap,
        ),
      ),
    );
  }
}

class ContactFormPage extends StatefulWidget {
  final Contact? contact;
  const ContactFormPage({super.key, this.contact});

  @override
  State<ContactFormPage> createState() => _ContactFormPageState();
}

class _ContactFormPageState extends State<ContactFormPage> {
  final _formKey = GlobalKey<FormState>();
  late final TextEditingController _nameController;
  late final TextEditingController _emailController;
  late final TextEditingController _phoneController;
  late String _category;

  @override
  void initState() {
    super.initState();
    _nameController = TextEditingController(text: widget.contact?.name ?? '');
    _emailController = TextEditingController(text: widget.contact?.email ?? '');
    _phoneController = TextEditingController(text: widget.contact?.phone ?? '');
    _category = widget.contact?.category ?? 'Work';
  }

  @override
  void dispose() {
    _nameController.dispose();
    _emailController.dispose();
    _phoneController.dispose();
    super.dispose();
  }

  void _save() {
    if (_formKey.currentState!.validate()) {
      _formKey.currentState!.save();
      Navigator.pop(context, Contact(
        id: widget.contact?.id ?? '',
        name: _nameController.text.trim(),
        email: _emailController.text.trim(),
        phone: _phoneController.text.trim(),
        category: _category,
      ));
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(widget.contact == null ? 'Add Contact' : 'Edit Contact'),
        actions: [IconButton(icon: const Icon(Icons.check), onPressed: _save)],
      ),
      body: Form(
        key: _formKey,
        child: ListView(
          padding: const EdgeInsets.all(16),
          children: [
            TextFormField(
              controller: _nameController,
              decoration: const InputDecoration(labelText: 'Name', border: OutlineInputBorder()),
              validator: (v) => (v == null || v.isEmpty) ? 'Name required' : null,
            ),
            const SizedBox(height: 12),
            TextFormField(
              controller: _emailController,
              decoration: const InputDecoration(labelText: 'Email', border: OutlineInputBorder()),
              keyboardType: TextInputType.emailAddress,
              validator: (v) => (v == null || !v.contains('@')) ? 'Invalid email' : null,
            ),
            const SizedBox(height: 12),
            TextFormField(
              controller: _phoneController,
              decoration: const InputDecoration(labelText: 'Phone', border: OutlineInputBorder()),
              keyboardType: TextInputType.phone,
              validator: (v) => (v == null || v.length < 10) ? 'Invalid phone' : null,
            ),
            const SizedBox(height: 12),
            DropdownButtonFormField<String>(
              initialValue: _category,
              decoration: const InputDecoration(labelText: 'Category', border: OutlineInputBorder()),
              items: ['Work', 'Family', 'Friends'].map((c) => DropdownMenuItem(value: c, child: Text(c))).toList(),
              onChanged: (v) => setState(() => _category = v!),
            ),
          ],
        ),
      ),
    );
  }
}

class ContactDetailPage extends StatelessWidget {
  final Contact contact;
  final VoidCallback onEdit;
  final VoidCallback onDelete;
  const ContactDetailPage({super.key, required this.contact, required this.onEdit, required this.onDelete});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(contact.name),
        actions: [
          IconButton(icon: const Icon(Icons.edit), onPressed: onEdit),
          IconButton(icon: const Icon(Icons.delete), onPressed: onDelete),
        ],
      ),
      body: Padding(
        padding: const EdgeInsets.all(24),
        child: Column(
          children: [
            CircleAvatar(
              radius: 50,
              child: Text(contact.name[0].toUpperCase(), style: const TextStyle(fontSize: 40)),
            ),
            const SizedBox(height: 24),
            Text(contact.name, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
            const SizedBox(height: 8),
            Text(contact.category, style: TextStyle(color: Colors.grey[600])),
            const SizedBox(height: 24),
            _InfoRow(icon: Icons.email, text: contact.email),
            _InfoRow(icon: Icons.phone, text: contact.phone),
            const Spacer(),
            Row(
              children: [
                Expanded(child: FilledButton.icon(icon: const Icon(Icons.email), label: const Text('Email'), onPressed: () {})),
                const SizedBox(width: 12),
                Expanded(child: FilledButton.icon(icon: const Icon(Icons.phone), label: const Text('Call'), onPressed: () {})),
                const SizedBox(width: 12),
                Expanded(child: FilledButton.icon(icon: const Icon(Icons.message), label: const Text('Message'), onPressed: () {})),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

class _InfoRow extends StatelessWidget {
  final IconData icon;
  final String text;
  const _InfoRow({required this.icon, required this.text});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        children: [
          Icon(icon, color: Colors.grey[600]),
          const SizedBox(width: 12),
          Text(text),
        ],
      ),
    );
  }
}
