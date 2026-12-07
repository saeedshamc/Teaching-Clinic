-- love/main.lua — Complete Game Framework
local ScoreManager = require("score_manager")

local player = {x=400, y=500, w=40, h=40, speed=200, hp=100}
local enemies = {}
local projectiles = {}
local score = 0
local gameOver = false
local sm = ScoreManager.new(love.filesystem)

function love.load()
  love.window.setMode(800, 600)
  math.randomseed(os.time())
  for i = 1, 5 do
    table.insert(enemies, {x=math.random(100,700), y=math.random(100,300), hp=3, speed=50+math.random(50)})
  end
end

function love.update(dt)
  if gameOver then return end
  
  -- player movement
  if love.keyboard.isDown("left") then player.x = player.x - player.speed*dt end
  if love.keyboard.isDown("right") then player.x = player.x + player.speed*dt end
  if love.keyboard.isDown("up") then player.y = player.y - player.speed*dt end
  if love.keyboard.isDown("down") then player.y = player.y + player.speed*dt end
  player.x = math.max(0, math.min(800-player.w, player.x))
  player.y = math.max(0, math.min(600-player.h, player.y))
  
  -- shoot
  if love.keyboard.isDown("space") then
    table.insert(projectiles, {x=player.x+20, y=player.y, vx=0, vy=-400})
  end
  
  -- update projectiles
  for i = #projectiles, 1, -1 do
    local p = projectiles[i]
    p.y = p.y + p.vy * dt
    if p.y < 0 then table.remove(projectiles, i) end
  end
  
  -- update enemies
  for i = #enemies, 1, -1 do
    local e = enemies[i]
    e.y = e.y + e.speed * dt * 0.3
    if e.y > 600 then table.remove(enemies, i) end
  end
  
  -- collisions
  for i = #projectiles, 1, -1 do
    local p = projectiles[i]
    for j = #enemies, 1, -1 do
      local e = enemies[j]
      if math.abs(p.x - e.x) < 30 and math.abs(p.y - e.y) < 30 then
        e.hp = e.hp - 1
        table.remove(projectiles, i)
        if e.hp <= 0 then
          table.remove(enemies, j)
          score = score + 100
        end
        break
      end
    end
  end
  
  -- player-enemy collision
  for i = #enemies, 1, -1 do
    local e = enemies[i]
    if math.abs(player.x - e.x) < 40 and math.abs(player.y - e.y) < 40 then
      player.hp = player.hp - 10
      table.remove(enemies, i)
      if player.hp <= 0 then
        gameOver = true
        sm:addScore("Player", score, false)
        sm:save()
      end
    end
  end
end

function love.draw()
  love.graphics.clear(0.1, 0.1, 0.15)
  
  if gameOver then
    love.graphics.setColor(1, 0.3, 0.3)
    love.graphics.print("GAME OVER", 350, 280)
    love.graphics.print("Score: " .. score, 370, 310)
    return
  end
  
  -- player
  love.graphics.setColor(0.2, 0.6, 1)
  love.graphics.rectangle("fill", player.x, player.y, player.w, player.h)
  
  -- enemies
  love.graphics.setColor(1, 0.3, 0.3)
  for _, e in ipairs(enemies) do
    love.graphics.rectangle("fill", e.x-15, e.y-15, 30, 30)
  end
  
  -- projectiles
  love.graphics.setColor(1, 1, 0)
  for _, p in ipairs(projectiles) do
    love.graphics.rectangle("fill", p.x-2, p.y-10, 4, 20)
  end
  
  -- HUD
  love.graphics.setColor(1, 1, 1)
  love.graphics.print("Score: " .. score, 10, 10)
  love.graphics.print("HP: " .. player.hp, 10, 30)
end
