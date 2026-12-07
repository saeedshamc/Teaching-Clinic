-- پروژهٔ جلسه ۲۴ — Closure Workshop
local function counter(start)
  local n = start or 0
  return {
    inc = function() n = n + 1 return n end,
    dec = function() n = n - 1 return n end,
    get = function() return n end
  }
end

local function account(balance)
  return {
    deposit = function(a) balance = balance + a return balance end,
    withdraw = function(a) if balance >= a then balance = balance - a return balance end return nil end,
    balance = function() return balance end
  }
end

local function memoize(f)
  local cache = {}
  return function(x)
    if cache[x] == nil then cache[x] = f(x) end
    return cache[x]
  end
end

local function range(n)
  local i = 0
  return function()
    i = i + 1
    if i <= n then return i end
  end
end

-- تست
local c = counter(10)
print("counter:", c.inc(), c.inc(), c.get())

local acc = account(100)
print("account:", acc.balance())
acc.deposit(50)
print("after deposit:", acc.balance())

local fib = memoize(function(n)
  if n <= 1 then return n end
  return fib(n-1) + fib(n-2)
end)
print("fib(10):", fib(10))

for i in range(5) do io.write(i .. " ") end
print()
