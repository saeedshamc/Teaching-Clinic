-- جلسه ۱۲ — while و repeat/until

print("=== while ===")
local i = 1
while i <= 5 do
  print(i)
  i = i + 1
end

print("\n=== while complex ===")
local n = 1
while n < 100 do
  n = n * 2
end
print("n:", n)  -- 128

print("\n=== repeat/until ===")
local j = 0
repeat
  j = j + 1
  print(j)
until j >= 5

print("\n=== break ===")
for k = 1, 10 do
  if k == 5 then break end
  print(k)
end

print("\n=== nested loops ===")
for a = 1, 3 do
  for b = 1, 3 do
    io.write(a .. b .. " ")
  end
  print()
end

print("\n=== flag pattern ===")
local found = false
local m = 1
while not found and m <= 10 do
  if m * m == 25 then
    found = true
    print("found:", m)
  end
  m = m + 1
end

print("\n=== while with multiple conditions ===")
local x, y = 0, 10
while x < 5 and y > 5 do
  print("x:", x, "y:", y)
  x = x + 1
  y = y - 1
end

print("\n=== repeat with break ===")
local count = 0
repeat
  count = count + 1
  if count == 3 then break end
  print("count:", count)
until count > 10
