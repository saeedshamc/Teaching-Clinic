-- جلسه ۸۳ — LÖVE2D Input & Physics (شبیه‌سازی)

print("=== LÖVE2D Input & Physics ===\n")

-- === Input handling ===
print("Input types:")
print("  love.keypressed(key) — یک بار")
print("  love.keyboard.isDown(key) — هر فریم")
print("  love.mousepressed(x,y,button) — کلیک")
print("  love.gamepadpressed(joystick,button) — gamepad")

-- شبیه‌سازی input state
local input = {left=false, right=false, jump=false}
local pressed = {}

local function keypressed(key)
  pressed[key] = true
  if key == "space" then input.jump = true end
  if key == "left" then input.left = true end
  if key == "right" then input.right = true end
end

local function keyreleased(key)
  if key == "left" then input.left = false end
  if key == "right" then input.right = false end
  if key == "space" then input.jump = false end
end

-- === Physics شبیه‌سازی ===
print("\nPhysics (simplified):")
local body = {x=400, y=300, vx=0, vy=0, w=40, h=40, onGround=false}
local gravity = 500
local jumpForce = -300
local ground = {y=550}

local function physicsUpdate(dt)
  -- input → acceleration
  if input.left then body.vx = body.vx - 200 * dt end
  if input.right then body.vx = body.vx + 200 * dt end
  body.vx = math.max(-200, math.min(200, body.vx))
  
  -- gravity
  body.vy = body.vy + gravity * dt
  
  -- jump
  if input.jump and body.onGround then
    body.vy = jumpForce
    body.onGround = false
  end
  
  -- integrate
  body.x = body.x + body.vx * dt
  body.y = body.y + body.vy * dt
  
  -- ground collision
  if body.y + body.h >= ground.y then
    body.y = ground.y - body.h
    body.vy = 0
    body.onGround = true
  else
    body.onGround = false
  end
  
  -- bounds
  body.x = math.max(0, math.min(800-body.w, body.x))
  if body.y < 0 then body.y = 0; body.vy = 0 end
end

-- === Collision detection ===
local function checkCollision(a, b)
  return a.x < b.x + b.w and a.x + a.w > b.x and
         a.y < b.y + b.h and a.y + a.h > b.y
end

-- demo
print("\nSimulating 120 frames...")
keypressed("right")
for i = 1, 60 do
  physicsUpdate(1/60)
  if i == 30 then keyreleased("right"); keypressed("space") end
  if i == 35 then keyreleased("space") end
end
keyreleased("right")

print(string.format("final position: (%.0f, %.0f)", body.x, body.y))
print(string.format("velocity: (%.0f, %.0f) onGround=%s", body.vx, body.vy, tostring(body.onGround)))

-- obstacle collision
local obstacle = {x=body.x, y=body.y-100, w=40, h=40}
print("collision check:", checkCollision(body, obstacle))

print("\n=== love.physics API ===")
print("love.physics.newWorld(gx, gy)")
print("love.physics.newBody(world, x, y, type)")
print("love.physics.newRectangleShape(w, h)")
print("love.physics.newFixture(shape, density, friction, restitution)")
print("body:applyForce(fx, fy)")
print("world:update(dt)")
print("world:setCallbacks(begin, end, preSolve, postSolve)")

print("\nSESSION83-OK")
