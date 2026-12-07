-- پروژهٔ جلسه ۱۵ — Loop Control Master
print("=== break tests ===")
for i = 1, 5 do
  for j = 1, 5 do
    if j == 3 then break end
    io.write(i .. j .. " ")
  end
  print()
end

print("\n=== goto skip ===")
for i = 1, 10 do
  if i % 3 == 0 then goto skip end
  io.write(i .. " ")
  ::skip::
end
print()

print("\n=== State machine ===")
local state = "idle"
local count = 0
::idle::
print("State: idle")
state = "running"
goto running
::running::
count = count + 1
print("State: running, count:", count)
if count < 3 then goto running end
state = "done"
goto done
::done::
print("State: done")
