# پروژه جلسه ۱۱۷ — Supabase Notes App

## صورت پروژه
یک اپ یادداشت بسازید که:
1. Supabase Auth (email/password)
2. CRUD روی جدول `notes` (title, content, created_at)
3. RLS policy که فقط owner ببیند
4. Realtime: وقتی note جدید اضافه شد، لیست به‌روز شود
5. Delete با swipe

## پکیج‌ها
```yaml
dependencies:
  supabase_flutter: ^2.x
```

## ساختار دیتابیس
```sql
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) NOT NULL,
  title TEXT NOT NULL,
  content TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own notes" ON notes
  FOR ALL USING (auth.uid() = user_id);
```
