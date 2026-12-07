-- پروژهٔ جلسه ۱۶ — Array Manager
local function arrayManager()
  local arr = {}
  
  -- add
  table.insert(arr, 10)
  table.insert(arr, 20)
  table.insert(arr, 30)
  print("Array:", table.concat(arr, ", "))
  print("Length:", #arr)
  
  -- iterate
  for i, v in ipairs(arr) do
    print(i, v)
  end
  
  -- stats
  local sum, max, min = 0, arr[1], arr[1]
  for _, v in ipairs(arr) do
    sum = sum + v
    if v > max then max = v end
    if v < min then min = v end
  end
  print("sum:", sum, "max:", max, "min:", min)
  
  -- remove
  table.remove(arr, 2)
  print("After remove:", table.concat(arr, ", "))
end
arrayManager()
