-- جلسه ۶ — عملگرها

print("=== Arithmetic ===")
print(10 + 5, 10 - 5, 10 * 5)
print(10 / 5, 10 // 5, 10 % 5, 10 ^ 5)
print(-10, -10.5)

print("\n=== Comparison ===")
print(1 == 1, 1 ~= 2, 1 < 2, 1 <= 2, 2 > 1, 2 >= 1)
print("1 == '1':", 1 == "1")  -- false (type matters)

print("\n=== Logical ===")
print(true and false, true or false, not true)
print("1 and 2:", 1 and 2)           -- 2
print("nil or 5:", nil or 5)         -- 5
print("false or 'x':", false or "x") -- x
print("nil and 5:", nil and 5)       -- nil

print("\n=== String ===")
local a, b = "hello", "world"
print(a .. " " .. b, #a)

print("\n=== Bitwise ===")
print("5 & 3:", 5 & 3)    -- 1
print("5 | 3:", 5 | 3)    -- 7
print("5 ~ 3:", 5 ~ 3)    -- 6
print("~5:", ~5)          -- -6
print("1 << 4:", 1 << 4)  -- 16
print("16 >> 2:", 16 >> 2) -- 4

print("\n=== Precedence ===")
print(2 + 3 * 4)      -- 14 (not 20)
print((2 + 3) * 4)    -- 20
print(2 ^ 3 ^ 2)      -- 512 (right assoc)
print(-2 ^ 2)         -- -4 (unary binds tighter than ^)
print(not true == false)  -- true

print("\n=== Special ===")
local t = {1, 2, 3}
print("#t:", #t)
print("t[1] + t[2]:", t[1] + t[2])
print("concat:", "a" .. 1 .. "b" .. tostring(true))
