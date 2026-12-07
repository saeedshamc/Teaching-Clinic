local function clamp(v, min, max)
  return math.max(min, math.min(max, v))
end
local function lerp(a, b, t)
  return a + (b - a) * t
end
local function randomRange(min, max)
  return math.random(min, max)
end

local M = {clamp=clamp, lerp=lerp, randomRange=randomRange}
return M
