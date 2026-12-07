-- جلسه ۱۱ — if / elseif / else

print("=== Basic if ===")
local x = 10
if x > 0 then
  print("positive")
end

print("\n=== if/elseif/else ===")
local age = 25
if age >= 18 then
  print("adult")
elseif age >= 13 then
  print("teenager")
else
  print("child")
end

print("\n=== Nested if ===")
local a, b = 5, -3
if a > 0 then
  if b > 0 then
    print("both positive")
  else
    print("a positive, b negative")
  end
else
  print("a not positive")
end

print("\n=== if with non-boolean ===")
local name = "Saeed"
if name then
  print("name exists:", name)
end

local count = 0
if count then
  print("count is truthy (0 is truthy!)")
end

local nothing = nil
if nothing then
  print("never")
else
  print("nothing is falsy")
end

print("\n=== Ternary-like ===")
local score = 85
local grade = score >= 90 and "A" or score >= 80 and "B" or score >= 70 and "C" or "F"
print("score:", score, "grade:", grade)

local isEven = score % 2 == 0
local parity = isEven and "even" or "odd"
print("parity:", parity)

print("\n=== Early return pattern ===")
local function process(data)
  if not data then return "no data" end
  if type(data) ~= "table" then return "not a table" end
  if #data == 0 then return "empty" end
  return "processing " .. #data .. " items"
end
print(process(nil))
print(process("string"))
print(process({}))
print(process({1,2,3}))
