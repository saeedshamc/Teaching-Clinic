-- جلسه ۱۵ — break و goto

print("=== break ===")
for i = 1, 10 do
  if i == 5 then break end
  io.write(i .. " ")
end
print()

print("\n=== break in nested ===")
for i = 1, 3 do
  for j = 1, 3 do
    if j == 2 then break end
    io.write(i .. j .. " ")
  end
  print()
end

print("\n=== break in while ===")
local n = 1
while true do
  print("n:", n)
  n = n + 1
  if n > 5 then break end
end

print("\n=== goto ===")
local i = 1
::top::
print("i:", i)
i = i + 1
if i <= 5 then goto top end

print("\n=== goto for skip ===")
for j = 1, 10 do
  if j % 2 == 0 then goto continue end
  io.write(j .. " ")
  ::continue::
end
print()

print("\n=== goto for cleanup ===")
local function process(data)
  if not data then
    print("no data")
    goto cleanup
  end
  if type(data) ~= "table" then
    print("not a table")
    goto cleanup
  end
  print("processing", #data, "items")
  ::cleanup::
  print("cleanup done")
end
process(nil)
process("string")
process({1,2,3})

print("\n=== goto forward ===")
local x = 10
if x > 5 then
  goto skip
end
print("never")
::skip::
print("skipped")
