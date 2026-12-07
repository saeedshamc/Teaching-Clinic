-- جلسه ۹ — Numberها و Math Library

print("=== integer vs float ===")
local a, b, c, d = 10, 10.0, 10/2, 10//2
print(a, math.type(a))  -- integer
print(b, math.type(b))  -- float
print(c, math.type(c))  -- float
print(d, math.type(d))  -- integer

print("\n=== Basic math ===")
print("abs:", math.abs(-5), math.abs(-5.5))
print("floor:", math.floor(3.7), math.floor(-3.7))
print("ceil:", math.ceil(3.2), math.ceil(-3.2))
print("max:", math.max(1, 5, 3), "min:", math.min(1, 5, 3))
print("fmod:", math.fmod(10, 3), math.fmod(-10, 3))
print("modf:", math.modf(3.14))

print("\n=== sqrt/power ===")
print("sqrt(16):", math.sqrt(16))
print("sqrt(2):", math.sqrt(2))
print("2^10:", 2^10)

print("\n=== Trig ===")
print("sin(0):", math.sin(0))
print("cos(0):", math.cos(0))
print("tan(0):", math.tan(0))
print("asin(1):", math.asin(1))
print("pi:", math.pi)

print("\n=== Random ===")
math.randomseed(42)  -- fixed seed for demo
print("random():", math.random())
print("random(10):", math.random(10))
print("random(1,100):", math.random(1, 100))

print("\n=== Special values ===")
print("huge:", math.huge)
print("-huge:", -math.huge)
print("0/0:", 0/0)
print("1/0:", 1/0)

print("\n=== tointeger ===")
print(math.tointeger(3.0))   -- 3
print(math.tointeger(3.5))   -- nil
print(math.tointeger("42"))  -- nil
