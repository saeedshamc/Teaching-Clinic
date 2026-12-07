-- cart.lua — Shopping Cart
local Cart = {}
Cart.__index = Cart

function Cart.new()
  return setmetatable({items = {}, discounts = {}}, Cart)
end

function Cart:add(id, name, price, qty)
  qty = qty or 1
  if self.items[id] then
    self.items[id].qty = self.items[id].qty + qty
  else
    self.items[id] = {name=name, price=price, qty=qty}
  end
end

function Cart:remove(id, qty)
  qty = qty or 1
  local item = self.items[id]
  if not item then return false end
  item.qty = item.qty - qty
  if item.qty <= 0 then self.items[id] = nil end
  return true
end

function Cart:setQty(id, qty)
  if qty <= 0 then self.items[id] = nil return end
  if self.items[id] then self.items[id].qty = qty end
end

function Cart:get(id) return self.items[id] end

function Cart:subtotal()
  local total = 0
  for _, item in pairs(self.items) do
    total = total + item.price * item.qty
  end
  return total
end

function Cart:addDiscount(code, percent)
  self.discounts[code] = percent
end

function Cart:total(discountCode)
  local sub = self:subtotal()
  if discountCode and self.discounts[discountCode] then
    return sub * (1 - self.discounts[discountCode]/100)
  end
  return sub
end

function Cart:itemCount()
  local n = 0
  for _, item in pairs(self.items) do n = n + item.qty end
  return n
end

function Cart:isEmpty() return next(self.items) == nil end

return Cart
