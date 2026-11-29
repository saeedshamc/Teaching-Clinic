# جلسه ۱۱۷ — Supabase: جایگزین Firebase

## اهداف یادگیری
- Supabase چیست و چه فرقی با Firebase دارد
- Auth با email/password، OAuth، anonymous
- Database (Postgres) با RLS
- Storage و Realtime
- Migration از Firebase به Supabase

## پیش‌نیازها
- جلسه‌های ۱۱۲–۱۱۶ (Firebase)
- SQL پایه (Postgres)

## مدت زمان پیشنهادی
۶۰ دقیقه

## درس

### Supabase چیست؟
پلتفرم open-source بر پایهٔ PostgreSQL که Auth، Database، Storage، Realtime و Edge Functions ارائه می‌دهد. برخلاف Firebase که NoSQL است، Supabase از SQL relational واقعی استفاده می‌کند.

### Firebase vs Supabase
| ویژگی | Firebase | Supabase |
|---|---|---|
| دیتابیس | Firestore (NoSQL) | Postgres (SQL) |
| Query | Document-based | SQL واقعی |
| Open-source | خیر | بله |
| Self-hosted | محدود | کامل |
| Realtime | بله | بله |
| Edge Functions | Cloud Functions | Deno Edge Functions |

### Setup
```dart
import 'package:supabase_flutter/supabase_flutter.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await Supabase.initialize(
    url: 'https://xxx.supabase.co',
    publishableKey: 'eyJhbGciOi...',
  );
  runApp(MyApp());
}
```

### Auth
```dart
final supabase = Supabase.instance.client;

// Sign up
await supabase.auth.signUp(
  email: 'user@example.com',
  password: 'password123',
);

// Sign in
await supabase.auth.signInWithPassword(
  email: 'user@example.com',
  password: 'password123',
);

// Sign out
await supabase.auth.signOut();

// Current user
final user = supabase.auth.currentUser;
final session = supabase.auth.currentSession;

// Auth state changes
supabase.auth.onAuthStateChange.listen((data) {
  final event = data.event;
  final session = data.session;
  print('Auth event: $event, user: ${session?.user.email}');
});
```

### Database (Postgres)
```dart
// Select
final data = await supabase
    .from('tasks')
    .select()
    .eq('user_id', userId)
    .order('created_at', ascending: false);

// Insert
await supabase.from('tasks').insert({
  'title': 'Buy groceries',
  'completed': false,
});

// Update
await supabase
    .from('tasks')
    .update({'completed': true})
    .eq('id', taskId);

// Delete
await supabase.from('tasks').delete().eq('id', taskId);

// Filter
await supabase
    .from('tasks')
    .select()
    .ilike('title', '%urgent%')
    .gte('priority', 3);
```

### Row Level Security (RLS)
در Postgres برای هر table:
```sql
-- فقط owner بتواند رکوردهای خودش را ببیند
ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own tasks"
  ON tasks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own tasks"
  ON tasks FOR INSERT
  WITH CHECK (auth.uid() = user_id);
```

### Storage
```dart
// Upload
await supabase.storage
    .from('avatars')
    .upload('user_$userId.jpg', fileBytes);

// Get public URL
final url = supabase.storage
    .from('avatars')
    .getPublicUrl('user_$userId.jpg');

// Download
final bytes = await supabase.storage
    .from('avatars')
    .download('user_$userId.jpg');
```

### Realtime
```dart
// Subscribe to changes
final channel = supabase
    .channel('tasks')
    .onPostgresChanges(
      event: PostgresChangeEvent.insert,
      schema: 'public',
      table: 'tasks',
      callback: (payload) {
        print('New task: ${payload.newRecord}');
      },
    )
    .subscribe();

// Unsubscribe
await supabase.removeChannel(channel);
```

## خطاهای رایج
- فراموش کردن RLS → همه می‌توانند همهٔ داده‌ها را ببینند
- `publishableKey` را در client-side بدون RLS استفاده کردن → insecure
- `service_role` key را در Flutter استفاده کردن → هرگز!
- عدم استفاده از `onAuthStateChange` → session persistence مشکل دارد

## کد این جلسه
`lib/main.dart` یک app با Supabase Auth + CRUD روی tasks می‌سازد.

## جمع‌بندی
- Supabase = Postgres + Auth + Storage + Realtime
- SQL واقعی → migration و query پیچیده آسان‌تر
- RLS برای امنیت essential است
- برای پروژه‌های جدی relational، Supabase گزینهٔ بهتری از Firestore است

**جلسه بعد:** جلسه ۱۱۸ — پروژهٔ capstone Firebase/Supabase.
