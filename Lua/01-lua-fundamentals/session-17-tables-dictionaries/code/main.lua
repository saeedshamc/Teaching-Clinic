-- جلسه ۱۷ — Table به‌عنوان Dictionary

print("=== Basic dictionary ===")
local dict = {name = "Saeed", age = 25}
print(dict.name)        -- Saeed
print(dict["name"])     -- Saeed
print(dict.age)         -- 25
print(dict.missing)     -- nil

print("\n=== nil vs false vs missing ===")
local t = {a = 1, b = false}
print("t.a:", t.a)        -- 1
print("t.b:", t.b)        -- false
print("t.c:", t.c)        -- nil
print("t.d:", t.d)        -- nil

-- nil removes key
t.e = nil
print("t.e:", t.e)        -- nil

print("\n=== pairs ===")
local config = {host = "localhost", port = 8080, debug = true}
for k, v in pairs(config) do
  print(k, v)
end

print("\n=== sorted iteration ===")
local keys = {}
for k in pairs(config) do table.insert(keys, k) end
table.sort(keys)
for _, k in ipairs(keys) do
  print(k, config[k])
end

print("\n=== nested dictionaries ===")
local user = {
  name = "Saeed",
  age = 25,
  address = {
    city = "Tehran",
    zip = "12345",
    country = "Iran"
  }
}
print("name:", user.name)
print("city:", user.address.city)
print("zip:", user.address.zip)

print("\n=== mixed keys ===")
local mixed = {1, 2, 3, name = "test", [100] = "hundred"}
print("mixed[1]:", mixed[1])
print("mixed.name:", mixed.name)
print("mixed[100]:", mixed[100])
for k, v in pairs(mixed) do
  print(k, v)
end

print("\n=== key with space ===")
local t2 = {["key with space"] = "value"}
print(t2["key with space"])
