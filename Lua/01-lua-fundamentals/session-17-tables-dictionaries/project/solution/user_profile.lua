-- پروژهٔ جلسه ۱۷ — User Profile
local user = {
  name = "Saeed",
  age = 25,
  email = "saeed@example.com",
  address = {
    city = "Tehran",
    zip = "12345",
    country = "Iran"
  }
}

print("=== User Profile ===")
for k, v in pairs(user) do
  if type(v) == "table" then
    print(k .. ":")
    for k2, v2 in pairs(v) do
      print("  " .. k2 .. ": " .. tostring(v2))
    end
  else
    print(k .. ": " .. tostring(v))
  end
end

print("\n=== Sorted keys ===")
local keys = {}
for k in pairs(user) do table.insert(keys, k) end
table.sort(keys)
for _, k in ipairs(keys) do
  print(k)
end
