-- پروژهٔ جلسه ۱۲ — Number Patterns
print("=== 1 to 100 ===")
local i = 1
while i <= 100 do
  io.write(i .. " ")
  if i % 10 == 0 then print() end
  i = i + 1
end

print("\n=== Multiples of 3 ===")
i = 3
while i <= 30 do
  print(i)
  i = i + 3
end

print("\n=== Primes 1-50 ===")
i = 2
while i <= 50 do
  local isPrime = true
  local j = 2
  while j * j <= i do
    if i % j == 0 then isPrime = false break end
    j = j + 1
  end
  if isPrime then io.write(i .. " ") end
  i = i + 1
end
print()

print("\n=== Collatz ===")
local n = 27
local sequence = {}
while n ~= 1 do
  table.insert(sequence, n)
  if n % 2 == 0 then n = n / 2
  else n = 3*n + 1 end
end
table.insert(sequence, 1)
print(table.concat(sequence, " -> "))
