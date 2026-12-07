-- جلسه ۴۷ — Encapsulation

print("=== closure-based private ===")
local function makeCounter()
  local count = 0
  return {
    increment = function() count = count + 1; return count end,
    decrement = function() count = count - 1; return count end,
    get = function() return count end,
    reset = function() count = 0 end,
  }
end
local c = makeCounter()
c.increment(); c.increment(); c.increment()
print("count:", c.get())
c.decrement()
print("after dec:", c.get())

print("\n=== bank account با encapsulation ===")
local function makeAccount(id, initial)
  local balance = initial or 0
  local transactions = {}
  return {
    id = id,
    deposit = function(amount)
      balance = balance + amount
      table.insert(transactions, {type="deposit", amount=amount, balance=balance})
      return balance
    end,
    withdraw = function(amount)
      if amount > balance then return nil, "insufficient funds" end
      balance = balance - amount
      table.insert(transactions, {type="withdraw", amount=amount, balance=balance})
      return balance
    end,
    getBalance = function() return balance end,
    getHistory = function() return transactions end,
  }
end
local acc = makeAccount(1, 100)
acc.deposit(50)
acc.withdraw(30)
print("balance:", acc.getBalance())
for _, t in ipairs(acc.getHistory()) do
  print(" ", t.type, t.amount, "->", t.balance)
end

print("\n=== _ convention با __newindex ===")
local BankAccount = {}
BankAccount.__index = BankAccount
function BankAccount.new(id, balance)
  return setmetatable({_id=id, _balance=balance or 0, _history={}}, {
    __index = function(t, k)
      if k == "balance" then return rawget(t, "_balance") end
      if k == "id" then return rawget(t, "_id") end
      return BankAccount[k]
    end,
    __newindex = function(t, k, v)
      if k == "balance" or k == "_balance" or k == "_id" or k == "_history" then
        error("field is private")
      end
      rawset(t, k, v)
    end
  })
end
function BankAccount:deposit(amount)
  self._balance = self._balance + amount
  table.insert(self._history, {type="dep", amount=amount})
  return self._balance
end
function BankAccount:getBalance() return self._balance end

local bacc = BankAccount.new(2, 200)
bacc:deposit(100)
print("bacc balance:", bacc:getBalance())
print("bacc.id:", bacc.id)

print("\n=== read-only property ===")
local function makeReadOnly(obj)
  return setmetatable({}, {
    __index = obj,
    __newindex = function() error("read-only") end,
  })
end
local config = makeReadOnly({debug=true, port=8080})
print("config.debug:", config.debug)
print("config.port:", config.port)

print("\n=== encapsulation با metatable ===")
local Secure = {}
Secure.__index = Secure
function Secure.new()
  local secrets = {}
  return setmetatable({_secrets = secrets}, {
    __index = function(t, k)
      if k == "getSecret" then
        return function(key) return secrets[key] end
      end
      return Secure[k]
    end,
    __newindex = function(t, k, v)
      if k == "_secrets" then error("private") end
      rawset(t, k, v)
    end
  })
end
local s = Secure.new()
-- secrets table accessible only through getSecret

print("\nSESSION47-OK")
