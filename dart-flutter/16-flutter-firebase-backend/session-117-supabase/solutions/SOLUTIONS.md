# پاسخ تمرین‌های جلسه ۱۱۷

## آسان

### ۱. Sign up / Sign in UI
```dart
// Login page
TextField(controller: _emailCtrl, decoration: InputDecoration(labelText: 'Email')),
TextField(controller: _passCtrl, obscureText: true, decoration: InputDecoration(labelText: 'Password')),
FilledButton(
  onPressed: () async {
    await Supabase.instance.client.auth.signInWithPassword(
      email: _emailCtrl.text,
      password: _passCtrl.text,
    );
  },
  child: Text('Sign In'),
),
TextButton(
  onPressed: () async {
    await Supabase.instance.client.auth.signUp(
      email: _emailCtrl.text,
      password: _passCtrl.text,
    );
  },
  child: Text('Sign Up'),
),
```

### ۲. Auth state
```dart
_supabase.auth.onAuthStateChange.listen((data) {
  setState(() {
    _isLoggedIn = data.session != null;
    _userEmail = data.session?.user.email;
  });
});
```

## متوسط

### ۳. Search
```dart
final data = await supabase
    .from('tasks')
    .select()
    .ilike('title', '%$_searchQuery%')
    .eq('user_id', userId);
```

### ۴. RLS policy
```sql
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own tasks" ON tasks
  FOR ALL USING (auth.uid() = user_id);
```

## سخت

### ۵. Realtime
```dart
final channel = supabase
    .channel('tasks_channel')
    .onPostgresChanges(
      event: PostgresChangeEvent.all,
      schema: 'public',
      table: 'tasks',
      callback: (_) => _loadTasks(),
    )
    .subscribe();
```

### ۶. Storage avatar
```dart
final bytes = await imagePicker.pickImage(source: ImageSource.gallery)
    .then((x) => x!.readAsBytes());
await supabase.storage.from('avatars').upload(
  '$userId.jpg', bytes,
  fileOptions: const FileOptions(upsert: true),
);
final url = supabase.storage.from('avatars').getPublicUrl('$userId.jpg');
```

### ۷. Edge Function
```typescript
// supabase/functions/task-notify/index.ts
import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
serve(async (req) => {
  const { task } = await req.json()
  // Send notification logic
  return new Response(JSON.stringify({ ok: true }))
})
```
```dart
await supabase.functions.invoke('task-notify', body: {'task': task});
```
