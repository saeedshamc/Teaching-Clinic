-- جلسه ۸۲ — LÖVE2D Graphics (شبیه‌سازی)

print("=== LÖVE2D Graphics Concepts ===\n")

-- === Color ===
print("Colors: RGB 0-1 range")
local colors = {
  {name="red", r=1, g=0, b=0},
  {name="green", r=0, g=1, b=0},
  {name="blue", r=0, g=0, b=1},
  {name="yellow", r=1, g=1, b=0},
  {name="cyan", r=0, g=1, b=1},
  {name="magenta", r=1, g=0, b=1},
}
for _, c in ipairs(colors) do
  print(string.format("  %s: (%.1f, %.1f, %.1f)", c.name, c.r, c.g, c.b))
end

-- === Shapes ===
print("\nShapes:")
print("  rectangle(mode, x, y, w, h)")
print("  circle(mode, x, y, radius)")
print("  polygon(mode, points...)")
print("  line(points...)")
print("  arc(mode, x, y, radius, a1, a2)")

-- === Transform ===
print("\nTransform:")
print("  push() / pop() — save/restore state")
print("  translate(x, y) — move origin")
print("  rotate(angle) — rotate (radians)")
print("  scale(sx, sy) — scale")

-- شبیه‌سازی draw calls
local drawCalls = {}
local function rect(mode, x, y, w, h, color)
  table.insert(drawCalls, {type="rect", mode=mode, x=x, y=y, w=w, h=h, color=color})
end
local function circle(mode, x, y, r, color)
  table.insert(drawCalls, {type="circle", mode=mode, x=x, y=y, r=r, color=color})
end
local function text(str, x, y, color)
  table.insert(drawCalls, {type="text", str=str, x=x, y=y, color=color})
end

-- demo scene
rect("fill", 0, 0, 800, 600, {0.1, 0.1, 0.15})
rect("fill", 100, 100, 200, 150, {0.2, 0.6, 1})
circle("fill", 400, 300, 50, {1, 0.3, 0.3})
circle("line", 400, 300, 80, {1, 1, 1})
text("Hello LÖVE!", 10, 10, {1, 1, 1})
text("Score: 100", 700, 10, {1, 1, 0})

print("\nDraw calls:")
for _, d in ipairs(drawCalls) do
  if d.type == "rect" then
    print(string.format("  rect %s at (%d,%d) %dx%d", d.mode, d.x, d.y, d.w, d.h))
  elseif d.type == "circle" then
    print(string.format("  circle %s at (%d,%d) r=%d", d.mode, d.x, d.y, d.r))
  else
    print(string.format("  text '%s' at (%d,%d)", d.str, d.x, d.y))
  end
end

print("\n=== LÖVE Graphics API ===")
print("love.graphics.setColor(r,g,b,a)")
print("love.graphics.clear(r,g,b)")
print("love.graphics.rectangle(mode,x,y,w,h)")
print("love.graphics.circle(mode,x,y,r)")
print("love.graphics.print(text,x,y)")
print("love.graphics.draw(image,x,y,rot,sx,sy)")
print("love.graphics.push/pop/translate/rotate/scale")
print("love.graphics.setBlendMode(mode)")

print("\nSESSION82-OK")
