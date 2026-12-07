-- LÖVE2D Input & Physics Demo
local player = {x=350, y=300, w=40, h=40}
local world, body, shape, fixture
local ground
local obstacles = {}

function love.load()
  love.window.setMode(800, 600)
  
  -- physics world
  world = love.physics.newWorld(0, 9.81*64)
  
  -- ground
  ground = love.physics.newBody(world, 400, 580, "static")
  local gs = love.physics.newRectangleShape(800, 20)
  ground:addFixture(love.physics.newFixture(gs, 1, 0.8))
  
  -- player
  body = love.physics.newBody(world, player.x, player.y, "dynamic")
  shape = love.physics.newRectangleShape(player.w, player.h)
  fixture = love.physics.newFixture(shape, 1, 0.3, 0.2)
  fixture:setUserData("player")
  body:addFixture(fixture)
  body:setLinearDamping(0.5)
  
  -- obstacles
  for i = 1, 3 do
    local b = love.physics.newBody(world, math.random(100,700), math.random(100,300), "static")
    local s = love.physics.newRectangleShape(30, 30)
    local f = love.physics.newFixture(s, 1, 0.5)
    f:setUserData("obstacle")
    b:addFixture(f)
    table.insert(obstacles, b)
  end
  
  -- collision callback
  world:setCallbacks(beginContact)
end

function beginContact(a, b, coll)
  local dataA = a:getUserData()
  local dataB = b:getUserData()
  if (dataA == "player" and dataB == "obstacle") or
     (dataA == "obstacle" and dataB == "player") then
    print("collision with obstacle!")
  end
end

function love.update(dt)
  -- input
  local force = 0
  if love.keyboard.isDown("left") then force = -200 end
  if love.keyboard.isDown("right") then force = 200 end
  body:applyForce(force, 0)
  
  if love.keyboard.isDown("up") then
    body:applyLinearImpulse(0, -150)
  end
  
  world:update(dt)
end

function love.draw()
  love.graphics.clear(0.15, 0.15, 0.2)
  
  -- ground
  love.graphics.setColor(0.3, 0.5, 0.3)
  love.graphics.rectangle("fill", 0, 570, 800, 30)
  
  -- obstacles
  love.graphics.setColor(1, 0.4, 0.4)
  for _, b in ipairs(obstacles) do
    love.graphics.polygon("fill", b:getWorldPoints(love.physics.newRectangleShape(30,30):getPoints()))
  end
  
  -- player
  love.graphics.setColor(0.2, 0.6, 1)
  love.graphics.polygon("fill", body:getWorldPoints(shape:getPoints()))
  
  -- info
  love.graphics.setColor(1, 1, 1)
  local x, y = body:getPosition()
  love.graphics.print(string.format("pos: %.0f, %.0f", x, y), 10, 10)
  love.graphics.print("Arrows: move | Up: jump", 10, 30)
end
