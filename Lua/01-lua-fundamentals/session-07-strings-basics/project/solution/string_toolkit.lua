-- پروژهٔ جلسه ۷ — String Toolkit
local function toolkit(s)
  print("Original:", s)
  print("Length:", #s)
  print("Upper:", s:upper())
  print("Lower:", s:lower())
  print("Reversed:", s:reverse())
  
  -- count occurrences
  local char = "l"
  local count = 0
  for i = 1, #s do
    if s:sub(i, i) == char then count = count + 1 end
  end
  print("Count '" .. char .. "':", count)
  
  -- substring
  print("First 3:", s:sub(1, 3))
  print("Last 3:", s:sub(-3))
end

toolkit("Hello Lua")
