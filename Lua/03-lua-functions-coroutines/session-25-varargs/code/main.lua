-- جلسه ۲۵ — Varargs

print("=== Basic varargs ===")
local function sum(...)
  local total = 0
  for _, v in ipairs({...}) do
    total = total + v
  end
  return total
end
print("sum(1,2,3):", sum(1, 2, 3))
print("sum(1,2,3,4):", sum(1, 2, 3, 4))
print("sum():", sum())

print("\n=== select('#', ...) ===")
local function count(...)
  return select('#', ...)
end
print("count(1,2,3):", count(1, 2, 3))
print("count():", count())
print("count('a','b'):", count('a', 'b'))

print("\n=== select(n, ...) ===")
local function second(...)
  return select(2, ...)
end
print("second(10,20,30):", second(10, 20, 30))

print("\n=== table.pack ===")
local function show(...)
  local t = table.pack(...)
  print("n:", t.n)
  for i = 1, t.n do
    print(i, t[i])
  end
end
show("a", "b", "c")

print("\n=== forward varargs ===")
local function logger(...)
  print("LOG:", ...)
end
local function wrapper(...)
  logger(...)
end
wrapper("hello", "world", 42)

print("\n=== varargs in middle ===")
local function middle(first, ...)
  print("first:", first)
  print("rest:", ...)
end
middle(1, 2, 3, 4)

print("\n=== mixed types ===")
local function describe(...)
  local t = table.pack(...)
  for i = 1, t.n do
    print(i, type(t[i]), t[i])
  end
end
describe(1, "two", true, nil, {x=1})
