-- جلسه ۶۲ — string.format

print("=== basic formats ===")
print(string.format("%d", 42))
print(string.format("%s", "hello"))
print(string.format("%.2f", 3.14159))
print(string.format("%x", 255))
print(string.format("%o", 8))
print(string.format("%%"))

print("\n=== width and alignment ===")
print("[" .. string.format("%5d", 42) .. "]")
print("[" .. string.format("%-5d", 42) .. "]")
print("[" .. string.format("%05d", 42) .. "]")
print("[" .. string.format("%10.2f", 3.14159) .. "]")
print("[" .. string.format("%-10s|", "left") .. "]")

print("\n=== multiple args ===")
print(string.format("%s is %d years old", "Ali", 30))
print(string.format("%s scored %.1f%%", "Sara", 95.5))

print("\n=== table formatting ===")
local users = {
  {name="Ali", age=30, score=95.5},
  {name="Sara", age=25, score=88.2},
  {name="Reza", age=35, score=92.1},
}
print(string.format("%-10s %-5s %8s", "Name", "Age", "Score"))
print(string.rep("-", 30))
for _, u in ipairs(users) do
  print(string.format("%-10s %-5d %8.1f", u.name, u.age, u.score))
end

print("\n=== %q escaping ===")
print(string.format("%q", 'he said "hello"'))
print(string.format("%q", "path\\to\\file"))

print("\n=== date formatting ===")
print(string.format("%04d-%02d-%02d", 2024, 6, 15))

print("\n=== currency ===")
local function formatMoney(cents)
  return string.format("$%.2f", cents / 100)
end
print(formatMoney(12345))
print(formatMoney(999))

print("\n=== progress bar ===")
local function progressBar(current, total, width)
  width = width or 20
  local filled = math.floor((current / total) * width)
  local bar = string.rep("█", filled) .. string.rep("░", width - filled)
  return string.format("[%s] %d%%", bar, math.floor((current/total)*100))
end
for i = 0, 10 do
  print(progressBar(i, 10, 20))
end

print("\nSESSION62-OK")
