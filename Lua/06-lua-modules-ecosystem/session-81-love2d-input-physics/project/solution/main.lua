-- پروژهٔ جلسه ۸۳ — Platformer
local world, playerBody, playerShape, playerFixture
local platforms = {}
local coins = {}
local enemies = {}
local score = 0
local lives = 3
local camX = 0

function love.load()
  love.window.setMode(960, 540)
  world = love.physics.newWorld(0, 9.81*64)
  
  -- ground
  local ground = love.physics.newBody(world, 400, 520, "static")
  local gs = love.physics.newRectangleShape(2000, 20)
  ground:addFixture(love.physics.newFixture(gs, 1, 0.8))
  
  -- platforms
  for i = 1, 8 do
    local px = 100 + i * 200
    local py = 400 - math.random(0, 150)
    local b = love.physics.newBody(world, px, py, "static")
    local s = love.physics.newRectangleShape(100, 15)
    b:addFixture(love.physics.newFixture(s, 1, 0.8))
    table.insert(platforms, {body=b, x=px, y=py})
  end
  
  -- player
  playerBody = love.physics.newBody(world, 50, 400, "dynamic")
  playerShape = love.physics.newRectangleShape(30, 40)
  playerFixture = love.physics.newFixture(playerShape, 1, 0.3)
  playerBody:addFixture(playerFixture)
  playerBody:setLinearDamping(0.3)
  
  -- coins
  for i = 1, 10 do
    table.insert(coins, {x=100+i*180, y=300-math.random(0,100), taken=false})
  end
  
  -- enemies
  for i = 1, 5 do
    table.insert(enemies, {x=200+i*150, y=480, w=30, h=30, dir=1, speed=60})
  end
  
  world:setCallbacks(beginContact)
end

function beginContact(a, b, coll)
  -- coin pickup
  local dataA = a:getUserData()
  local dataB = b:getUserData()
end

function love.update(dt)
  -- input
  local force = 0
  if love.keyboard.isDown("left") or love.keyboard.isDown("a") then force = -300 end
  if love.keyboard.isDown("right") or love.keyboard.isDown("d") then force = 300 end
  playerBody:applyForce(force, 0)
  
  if love.keyboard.isDown("up") or love.keyboard.isDown("w") or love.keyboard.isDown("space") then
    playerBody:applyLinearImpulse(0, -200)
  end
  
  world:update(dt)
  
  -- camera follow
  local px = playerBody:getX()
  camX = math.max(0, px - 400)
  
  -- enemies
  for _, e in ipairs(enemies) do
    e.x = e.x + e.dir * e.speed * dt
    if e.x < 50 or e.x > 1900 then e.dir = -e.dir end
  end
  
  -- coin collision
  local px, py = playerBody:getPosition()
  for _, c in ipairs(coins) do
    if not c.taken and math.abs(px-c.x) < 30 and math.abs(py-c.y) < 30 then
      c.taken = true
      score = score + 10
    end
  end
end

function love.draw()
  love.graphics.clear(0.2, 0.3, 0.4)
  love.graphics.push()
  love.graphics.translate(-camX, 0)
  
  -- platforms
  love.graphics.setColor(0.4, 0.6, 0.3)
  for _, p in ipairs(platforms) do
    love.graphics.rectangle("fill", p.x-50, p.y-7, 100, 15)
  end
  
  -- ground
  love.graphics.setColor(0.3, 0.5, 0.2)
  love.graphics.rectangle("fill", 0, 510, 2000, 20)
  
  -- coins
  love.graphics.setColor(1, 0.9, 0.2)
  for _, c in ipairs(coins) do
    if not c.taken then
      love.graphics.circle("fill", c.x, c.y, 10)
    end
  end
  
  -- enemies
  love.graphics.setColor(0.8, 0.2, 0.2)
  for _, e in ipairs(enemies) do
    love.graphics.rectangle("fill", e.x-15, e.y-15, 30, 30)
  end
  
  -- player
  love.graphics.setColor(0.2, 0.6, 1)
  love.graphics.polygon("fill", playerBody:getWorldPoints(playerShape:getPoints()))
  
  love.graphics.pop()
  
  -- HUD
  love.graphics.setColor(1, 1, 1)
  love.graphics.print("Score: " .. score, 10, 10)
end
