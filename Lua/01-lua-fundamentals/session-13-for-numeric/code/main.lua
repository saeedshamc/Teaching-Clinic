-- جلسه ۱۳ — for عددی

print("=== Basic for ===")
for i = 1, 5 do
  print(i)
end

print("\n=== Countdown ===")
for i = 10, 1, -1 do
  io.write(i .. " ")
end
print()

print("\n=== Step ===")
for i = 0, 10, 2 do
  io.write(i .. " ")
end
print()

print("\n=== Float step ===")
for i = 0, 1, 0.25 do
  io.write(string.format("%.2f ", i))
end
print()

print("\n=== Edge cases ===")
for i = 1, 0 do
  print("never")
end
print("1 to 0: no iterations")

for i = 5, 1, -1 do
  io.write(i .. " ")
end
print()

print("\n=== Nested for ===")
for i = 1, 3 do
  for j = 1, 3 do
    io.write(string.format("%d%d ", i, j))
  end
  print()
end

print("\n=== Loop variable scope ===")
for i = 1, 3 do
  print("i:", i)
end
-- print(i)  -- ERROR: i is nil

print("\n=== Complex calculation ===")
local sum = 0
for i = 1, 100 do
  sum = sum + i
end
print("Sum 1-100:", sum)  -- 5050

print("\n=== Float accumulation ===")
local total = 0
for i = 1, 10 do
  total = total + 0.1
end
print("0.1 * 10 =", total)  -- 0.9999999999999999 (float error)
