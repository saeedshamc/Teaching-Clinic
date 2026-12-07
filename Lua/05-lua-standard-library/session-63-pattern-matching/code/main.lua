-- جلسه ۶۳ — Pattern Matching

print("=== string.match ===")
print(("hello 123"):match("(%d+)"))
print(("hello world"):match("(%a+)%s+(%a+)"))
print(("2024-06-15"):match("(%d+)-(%d+)-(%d+)"))

print("\n=== character classes ===")
print(("abc123"):match("%a+"))   -- letters
print(("abc123"):match("%d+"))   -- digits
print(("  hello  "):match("%s*(%a+)%s*"))  -- trim

print("\n=== quantifiers ===")
print(("aaa"):match("a+"))   -- one or more
print(("aaa"):match("a*"))   -- zero or more
print(("<a><b>"):match("<(.-)>", 1))  -- non-greedy
print(("hello"):match("l?"))  -- optional

print("\n=== gmatch ===")
for word in ("hello world lua"):gmatch("%a+") do
  print("word:", word)
end
for k, v in ("a=1,b=2,c=3"):gmatch("(%w+)=(%w+)") do
  print(k, "=", v)
end

print("\n=== gsub ===")
print(("hello world"):gsub("o", "0"))
print(("hello world"):gsub("(%w+)", "<%1>"))
print(("2024-06-15"):gsub("(%d+)-(%d+)-(%d+)", "%3/%2/%1"))

print("\n=== frontier pattern ===")
print(("the cat sat"):match("%f[%a]cat%f[%A]"))
print(("scat category"):match("%f[%a]cat%f[%A]"))

print("\n=== captures ===")
local name, age = ("Ali is 30"):match("(%a+) is (%d+)")
print(name, age)
local _, num = ("abc123def"):match("(%a+)(%d+)")
print("num:", num)

print("\n=== anchors ===")
print(("hello"):match("^h"))
print(("hello"):match("o$"))
print(("hello world"):match("^world"))

print("\n=== practical: parse URL ===")
local url = "https://example.com/path?query=1"
local protocol = url:match("^(%a+)://")
local host = url:match("://([^/]+)")
local path = url:match("//[^/]+(/[^?]*)")
print("protocol:", protocol, "host:", host, "path:", path)

print("\n=== practical: parse CSV line ===")
local line = "Ali,30,Tehran"
for field in line:gmatch("([^,]+)") do
  print("field:", field)
end

print("\n=== practical: extract emails ===")
local text = "Contact: ali@test.com or sara@work.org"
for email in text:gmatch("[%w%.]+@[%w%.]+") do
  print("email:", email)
end

print("\nSESSION63-OK")
