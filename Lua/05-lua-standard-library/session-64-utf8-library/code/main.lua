-- جلسه ۶۴ — utf8 library

print("=== utf8 basics ===")
local s = "سلام دنیا"  -- فارسی
print("string:", s)
print("bytes (#s):", #s)
print("chars (utf8.len):", utf8.len(s))

print("\n=== utf8.codes ===")
for i, cp in utf8.codes(s) do
  print("pos", i, "codepoint", cp, utf8.char(cp))
end

print("\n=== utf8.offset ===")
for n = 1, utf8.len(s) do
  local offset = utf8.offset(s, n)
  print("char", n, "at byte", offset)
end

print("\n=== utf8.codepoint ===")
for i = 1, utf8.len(s) do
  local cp = utf8.codepoint(s, utf8.offset(s, i))
  print("char", i, "=", cp)
end

print("\n=== utf8.charpattern ===")
for char in ("aبcد"):gmatch(utf8.charpattern) do
  print("char:", char)
end

print("\n=== mixed ASCII + UTF8 ===")
local mixed = "Hello سلام World"
print("bytes:", #mixed)
print("chars:", utf8.len(mixed))
for i, cp in utf8.codes(mixed) do
  if cp > 127 then
    print("non-ascii at", i, ":", utf8.char(cp))
  end
end

print("\n=== utf8.len با invalid ===")
local bad = "hello\xffworld"
print("len bad:", utf8.len(bad))
local ok, err = pcall(utf8.len, bad)
print("pcall:", ok, err)

print("\n=== charpattern در gmatch ===")
for word in ("hello سلام world"):gmatch("[^%s]+") do
  print("word bytes:", #word, "chars:", utf8.len(word))
end

print("\nSESSION64-OK")
