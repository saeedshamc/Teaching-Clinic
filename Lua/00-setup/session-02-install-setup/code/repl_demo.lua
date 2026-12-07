-- جلسه ۲ — دموی REPL و اجرای فایل
print("این فایل با 'lua code/repl_demo.lua' اجرا می‌شود")
print("برای REPL: دستور 'lua' را بدون آرگومان بزنید")
print("نسخهٔ Lua: " .. _VERSION)

-- آرگومان‌های خط فرمان
print("arg table:", arg)
for i, v in ipairs(arg) do
  print(i, v)
end
