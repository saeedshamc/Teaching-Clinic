-- جلسه ۸۱ — LÖVE2D intro (شبیه‌سازی بدون love)
-- این فایل ساختار game loop را بدون نیاز به LÖVE نشان می‌دهد

print("=== LÖVE2D — Game Loop Simulation ===\n")

-- === State ===
local player = {x=100, y=100, speed=200, color={1,0,0}}
local enemies = {}
local score = 0
local running = true

-- === love.load ===
local function load()
  print("load: initializing game...")
  for i = 1, 5 do
    table.insert(enemies, {
      x=math.random(0,800), y=math.random(0,600),
      w=20, h=20, speed=50+math.random(0,100)
    })
  end
  print("  spawned " .. #enemies .. " enemies")
end

-- === love.update ===
local function update(dt)
  -- حرکت player با کیبورد (شبیه‌سازی)
  local keys = {up=true, right=true}
  if keys.up then player.y = player.y - player.speed * dt end
  if keys.right then player.x = player.x + player.speed * dt end
  player.x = math.max(0, math.min(800, player.x))
  player.y = math.max(0, math.min(600, player.y))
  
  -- حرکت enemies
  for _, e in ipairs(enemies) do
    e.x = e.x + e.speed * dt * 0.1
    if e.x > 800 then e.x = 0 end
  end
  
  -- collision detection (ساده)
  for i = #enemies, 1, -1 do
    local e = enemies[i]
    if math.abs(player.x - e.x) < 30 and math.abs(player.y - e.y) < 30 then
      table.remove(enemies, i)
      score = score + 10
      print("  collision! score=" .. score)
    end
  end
  
  if score >= 50 then running = false end
end

-- === love.draw ===
local function draw(frame)
  -- در LÖVE واقعی: love.graphics.rectangle, print, etc.
  -- اینجا فقط خلاصه می‌کنیم
  if frame % 30 == 0 then
    print(string.format("draw: player=(%.0f,%.0f) enemies=%d score=%d",
      player.x, player.y, #enemies, score))
  end
end

-- === main loop ===
load()
local dt = 1/60
local frame = 0
while running and frame < 600 do
  update(dt)
  draw(frame)
  frame = frame + 1
end

print(string.format("\ngame over: score=%d frames=%d enemies_left=%d",
  score, frame, #enemies))

print("\n=== LÖVE Callbacks ===")
print("love.load()      — init")
print("love.update(dt)  — logic")
print("love.draw()      — render")
print("love.keypressed()— input")
print("love.mousepressed()— mouse")
print("\nSESSION81-OK")
