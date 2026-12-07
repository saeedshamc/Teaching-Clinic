-- پروژهٔ جلسه ۹ — Math Playground
print("=== Math Playground ===")

-- چند عدد
local numbers = {3.7, -2.3, 0, 42, 3.14}
for _, n in ipairs(numbers) do
  print(string.format("%6.2f -> floor: %2d, ceil: %2d, abs: %6.2f",
    n, math.floor(n), math.ceil(n), math.abs(n)))
end

-- sqrt و pi
print("\nsqrt(2):", math.sqrt(2))
print("pi:", math.pi)

-- تصادفی
math.randomseed(os.time())
print("\nRandom 1-100:", math.random(1, 100))
print("Random 1-6 (dice):", math.random(1, 6))

-- trig
print("\n=== Trig ===")
for _, deg in ipairs({0, 30, 45, 90, 180}) do
  local rad = math.rad(deg)
  print(string.format("%3d°: sin=%.3f cos=%.3f", deg, math.sin(rad), math.cos(rad)))
end
