# جلسه ۸۳ — LÖVE2D: Input و Physics

## اهداف یادگیری
- keyboard/mouse/gamepad input
- love.physics (Box2D)
- collision detection
- physics bodies و joints

## پیش‌نیازها
- جلسه‌های ۱ تا ۸۲

## Input

```lua
-- keyboard
function love.keypressed(key)
  if key == "space" then jump() end
  if key == "escape" then love.event.quit() end
end

function love.update(dt)
  if love.keyboard.isDown("right") then moveRight() end
end

-- mouse
function love.mousepressed(x, y, button)
  if button == 1 then shoot(x, y) end
end

-- gamepad
function love.gamepadpressed(joystick, button)
  if button == "a" then jump() end
end
```

## Physics با love.physics

```lua
function love.load()
  world = love.physics.newWorld(0, 9.81*64) -- gravity
  playerBody = love.physics.newBody(world, x, y, "dynamic")
  playerShape = love.physics.newRectangleShape(w, h)
  playerFixture = love.physics.newFixture(playerShape, 1, 0.3, 0)
  playerFixture:setUserData("player")
  playerBody:addFixture(playerFixture)
end

function love.update(dt)
  world:update(dt)
  if love.keyboard.isDown("right") then
    playerBody:applyForce(100, 0)
  end
end

function love.draw()
  love.graphics.polygon("fill", playerBody:getWorldPoints(playerShape:getPoints()))
end
```

## Collision Callbacks

```lua
function beginContact(a, b, coll)
  local dataA = a:getUserData()
  local dataB = b:getUserData()
  if dataA == "player" and dataB == "enemy" then
    gameOver()
  end
end
world:setCallbacks(beginContact, endContact, preSolve, postSolve)
```

## کد این جلسه

`love/main.lua` — input + physics demo.
`code/main.lua` — شبیه‌سازی.
