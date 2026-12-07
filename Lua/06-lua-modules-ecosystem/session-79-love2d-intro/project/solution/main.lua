-- پروژهٔ جلسه ۸۱ — Catch Game
local player = {x=350, y=550, w=60, h=20, speed=300}
local items = {}
local score = 0
local lives = 3
local gameOver = false

function love.load()
  love.window.setMode(800, 600)
  math.randomseed(os.time())
  for i = 1, 5 do
    table.insert(items, {x=math.random(0,740), y=math.random(0,400), w=20, h=20, speed=100+math.random(100)})
  end
end

function love.update(dt)
  if gameOver then return end
  
  if love.keyboard.isDown("left") then player.x = player.x - player.speed*dt end
  if love.keyboard.isDown("right") then player.x = player.x + player.speed*dt end
  player.x = math.max(0, math.min(800-player.w, player.x))
  
  for i = #items, 1, -1 do
    local it = items[i]
    it.y = it.y + it.speed * dt
    
    -- catch
    if it.y + it.h >= player.y and it.y <= player.y + player.h and
       it.x < player.x + player.w and it.x + it.w > player.x then
      table.remove(items, i)
      score = score + 10
    end
    
    -- missed
    if it.y > 600 then
      table.remove(items, i)
      lives = lives - 1
      if lives <= 0 then gameOver = true end
    end
  end
  
  -- spawn new
  if math.random() < 0.02 and #items < 10 then
    table.insert(items, {x=math.random(0,780), y=-20, w=20, h=20, speed=100+math.random(150)})
  end
end

function love.draw()
  love.graphics.clear(0.1, 0.1, 0.15)
  
  if gameOver then
    love.graphics.setColor(1, 0.3, 0.3)
    love.graphics.print("GAME OVER", 350, 280)
    love.graphics.print("Score: " .. score, 370, 310)
    love.graphics.print("Press R to restart", 340, 340)
    return
  end
  
  -- player
  love.graphics.setColor(0.2, 0.8, 0.4)
  love.graphics.rectangle("fill", player.x, player.y, player.w, player.h)
  
  -- items
  love.graphics.setColor(1, 0.8, 0.2)
  for _, it in ipairs(items) do
    love.graphics.rectangle("fill", it.x, it.y, it.w, it.h)
  end
  
  -- HUD
  love.graphics.setColor(1, 1, 1)
  love.graphics.print("Score: " .. score, 10, 10)
  love.graphics.print("Lives: " .. lives, 10, 30)
end

function love.keypressed(key)
  if key == "r" and gameOver then
    score = 0; lives = 3; gameOver = false; items = {}
  end
end
