-- پروژهٔ جلسه ۱۳ — Pattern Printer
print("=== Triangle ===")
for i = 1, 5 do
  for j = 1, i do
    io.write("* ")
  end
  print()
end

print("\n=== Multiplication Table ===")
for i = 1, 10 do
  for j = 1, 10 do
    io.write(string.format("%4d", i*j))
  end
  print()
end

print("\n=== Even/Odd ===")
print("Even:")
for i = 2, 20, 2 do io.write(i .. " ") end
print("\nOdd:")
for i = 1, 20, 2 do io.write(i .. " ") end
print()

print("\n=== Spiral ===")
local n = 5
local grid = {}
for i = 1, n do grid[i] = {} for j = 1, n do grid[i][j] = 0 end end
local top, bottom, left, right = 1, n, 1, n
local num = 1
while top <= bottom and left <= right do
  for j = left, right do grid[top][j] = num; num = num + 1 end; top = top + 1
  for i = top, bottom do grid[i][right] = num; num = num + 1 end; right = right - 1
  if top <= bottom then for j = right, left, -1 do grid[bottom][j] = num; num = num + 1 end; bottom = bottom - 1 end
  if left <= right then for i = bottom, top, -1 do grid[i][left] = num; num = num + 1 end; left = left + 1 end
end
for i = 1, n do
  for j = 1, n do io.write(string.format("%3d", grid[i][j])) end
  print()
end
