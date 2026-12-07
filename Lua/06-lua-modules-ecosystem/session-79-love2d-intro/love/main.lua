-- LÖVE2D main.lua — session 81
-- اجرا: love . (در پوشهٔ love/)

local player = {x=100, y=100, speed=200, size=32, color={0.2, 0.6, 1}}
local enemies = {}
local score = 0

function love.load()
  love.window.setTitle("LÖVE Intro")
  love.window.setMode(800, 600)
  math.randomseed(os.time())
  for i = 1, 5 do
    table.insert(enemies, {
      x=math.random(0,768), y=math.random(0,568),
      size=24, speed=50+math.random(0,100),
      color={1, 0.3, 0.3}
    })
  end
end

function love.update(dt)
  -- حرکت با کیبورد
  if love.keyboard.isDown("up") then player.y = player.y - player.speed * dt end
  if love.keyboard.isDown("down") then player.y = player.y + player.speed * dt end
  if love.keyboard.isDown("left") then player.x = player.x - player.speed * dt end
  if love.keyboard.isDown("right") then player.x = player.x + player.speed * dt end
  player.x = math.max(0, math.min(800-player.size, player.x))
  player.y = math.max(0, math.min(600-player.size, player.y))
  
  -- حرکت enemies
  for _, e in ipairs(enemies) do
    e.x = e.x + e.speed * dt * 0.2
    if e.x > 800 then e.x = 0 end
  end
  
  -- collision
  for i = #enemies, 1, -1 do
    local e = enemies[i]
    if math.abs(player.x - e.x) < 30 and math.abs(player.y - e.y) < 30 then
      table.remove(enemies, i)
      score = score + 10
    end
  end
  
  if score >= 50 then love.event.quit() end
end

function love.draw()
  love.graphics.clear(0.1, 0.1, 0.15)
  
  -- player
  love.graphics.setColor(player.color)
  love.graphics.rectangle("fill", player.x, player.y, player.size, player.size)
  
  -- enemies
  for _, e in ipairs(enemies) do
    love.graphics.setColor(e.color)
    love.graphics.rectangle("fill", e.x, e.y, e.size, e.size)
  end
  
  -- score
  love.graphics.setColor(1, 1, 1)
  love.graphics.print("Score: " .. score, 10, 10)
  love.graphics.print("Enemies: " .. #enemies, 10, 30)
end
