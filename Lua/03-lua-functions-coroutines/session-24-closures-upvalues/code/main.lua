-- جلسه ۲۴ — Closures و Upvalues

print("=== Basic closure ===")
local function counter()
  local count = 0
  return function()
    count = count + 1
    return count
  end
end
local c = counter()
print(c(), c(), c())

print("\n=== Upvalue ===")
local function outer()
  local x = 10
  local function inner()
    return x + 1
  end
  return inner
end
local f = outer()
print(f())

print("\n=== Encapsulation ===")
local function createAccount(balance)
  return {
    deposit = function(amount)
      balance = balance + amount
      return balance
    end,
    withdraw = function(amount)
      if balance >= amount then
        balance = balance - amount
        return balance
      end
      return nil
    end,
    getBalance = function() return balance end
  }
end
local acc = createAccount(100)
print(acc.getBalance())
acc.deposit(50)
print(acc.getBalance())
acc.withdraw(30)
print(acc.getBalance())

print("\n=== Closure pitfall ===")
local funcs = {}
for i = 1, 3 do
  funcs[i] = function() return i end
end
print("shared i:", funcs[1](), funcs[2](), funcs[3]())  -- همه 4!

local funcs2 = {}
for i = 1, 3 do
  local j = i
  funcs2[i] = function() return j end
end
print("local copy:", funcs2[1](), funcs2[2](), funcs2[3]())  -- 1 2 3

print("\n=== Multiple upvalues ===")
local function makeAdder(a)
  return function(b)
    return function(c)
      return a + b + c
    end
  end
end
local add5 = makeAdder(5)
local add5and3 = add5(3)
print("add5and3(2):", add5and3(2))  -- 10
