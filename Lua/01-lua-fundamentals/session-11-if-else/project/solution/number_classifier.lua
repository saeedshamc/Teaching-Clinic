-- پروژهٔ جلسه ۱۱ — Number Classifier
local function classify(n)
  local parts = {}
  
  -- sign
  if n > 0 then table.insert(parts, "positive")
  elseif n < 0 then table.insert(parts, "negative")
  else table.insert(parts, "zero") end
  
  -- parity
  if n % 2 == 0 then table.insert(parts, "even")
  else table.insert(parts, "odd") end
  
  -- prime check
  if n < 2 then table.insert(parts, "not prime")
  else
    local isPrime = true
    for i = 2, math.sqrt(n) do
      if n % i == 0 then isPrime = false break end
    end
    table.insert(parts, isPrime and "prime" or "composite")
  end
  
  return table.concat(parts, ", ")
end

for _, n in ipairs({-7, -4, 0, 1, 2, 7, 12, 97}) do
  print(n .. ": " .. classify(n))
end
