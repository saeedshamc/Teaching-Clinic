# تمرین‌های جلسه ۳ — اولین اسکریپت

## آسان
1. `code/main.lua` را اجرا کنید و خروجی را ببینید.
2. کامنت `print("hello"` را فعال کنید و خطای syntax را ببینید.

## متوسط
3. یک فایل جدید بسازید و ۵ خط کد مختلف بنویسید.
4. عمداً یک runtime error ایجاد کنید و stack trace را بخوانید.

## سخت
5. `loadfile` را برای تست syntax بدون اجرا استفاده کنید:
   ```lua
   local f, err = loadfile("code/main.lua")
   if f then print("syntax OK") else print("error:", err) end
   ```
6. یک فایل با چند خطای syntax بنویسید و با `luac -p` بررسی کنید.
