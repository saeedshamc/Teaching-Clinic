-- bank_mod.lua — module با private state
local balance = 0
local history = {}
local M = {}
function M.deposit(amount)
  balance = balance + amount
  table.insert(history, {type="deposit", amount=amount, balance=balance})
end
function M.withdraw(amount)
  if amount > balance then return false end
  balance = balance - amount
  table.insert(history, {type="withdraw", amount=amount, balance=balance})
  return true
end
function M.getBalance() return balance end
function M.getHistory() return history end
return M
