-- جلسه ۸ — String Library

print("=== byte/char ===")
print(string.byte("A"))
print(string.byte("ABC", 1, 3))
print(string.char(65, 66, 67))
print(string.char(104, 105))

print("\n=== rep/reverse ===")
print(string.rep("ab", 3))
print(string.rep("=", 20))
print(("hello"):reverse())

print("\n=== sub ===")
local s = "hello world"
print(s:sub(1, 5))
print(s:sub(7))
print(s:sub(-5))
print(s:sub(1, -7))

print("\n=== find/match ===")
print(s:find("world"))
print(s:find("o"))
print(s:find("xyz"))
print(s:match("(%w+) (%w+)"))
print(s:match("h(%w+)"))

print("\n=== format ===")
print(string.format("%d", 42))
print(string.format("%5d", 42))
print(string.format("%-5d|", 42))
print(string.format("%05d", 42))
print(string.format("%x", 255))
print(string.format("%X", 255))
print(string.format("%o", 8))
print(string.format("%.2f", 3.14159))
print(string.format("%10.3f", 3.14159))
print(string.format("%s", "hello"))
print(string.format("%q", 'say "hi"'))

print("\n=== gsub ===")
local result, count = s:gsub("o", "0")
print(result, count)
local name = "hello world"
print(name:gsub("(%w+)", string.upper))
