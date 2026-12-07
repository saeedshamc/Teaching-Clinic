# جلسه ۲۴ — Closures و Upvalues

## اهداف یادگیری
- closure چیست
- upvalue (متغیر بیرونی در closure)
- lexical scoping در closures
- closure برای encapsulation
- closure pitfalls

## پیش‌نیازها
- جلسه‌های ۱–۲۳

## Closure چیست؟

Closure تابعی است که به متغیرهای بیرونی از scope تعریف خود دسترسی دارد — حتی بعد از اینکه آن scope تمام شده باشد.

```lua
local function counter()
  local count = 0
  return function()
    count = count + 1
    return count
  end
end

local c = counter()
print(c())  -- 1
print(c())  -- 2
print(c())  -- 3
```

`count` یک **upvalue** است — متغیری که در scope بیرونی تعریف شده و closure به آن دسترسی دارد.

## lexical scoping در closures

```lua
local function outer()
  local x = 10
  local function inner()
    return x + 1  -- x upvalue است
  end
  return inner
end

local f = outer()
print(f())  -- 11
```

## Closure برای encapsulation

```lua
local function createAccount(initialBalance)
  local balance = initialBalance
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
    getBalance = function()
      return balance
    end
  }
end

local acc = createAccount(100)
print(acc.getBalance())  -- 100
acc.deposit(50)
print(acc.getBalance())  -- 150
acc.withdraw(30)
print(acc.getBalance())  -- 120
```

## Closure pitfalls

```lua
```lua
-- در Lua 5.4 متغیر loop در هر iteration تازه است —
-- پس این pitfall دیگر وجود ندارد:
local functions = {}
for i = 1, 3 do
  functions[i] = function() return i end
end
-- functions[1]() → 1, functions[2]() → 2, functions[3]() → 3
```

اما اگر closure بیرون از loop ساخته شود و به متغیر بیرونی وابسته باشد،
همچنان باید مراقب scoping باشید:

```lua
local x = 1
local function setX(v) x = v end
local function getX() return x end
setX(42)
print(getX())  -- 42 (x یک upvalue مشترک است)
```

## کد این جلسه

`code/main.lua` closures و upvalues را نشان می‌دهد.

## تمرین و پروژه

به `exercises/EXERCISES.md` و `project/PROJECT.md` مراجعه کنید.
