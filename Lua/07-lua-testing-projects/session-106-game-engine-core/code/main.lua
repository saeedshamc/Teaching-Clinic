-- جلسه ۱۰۸ — Game Engine Demo (headless)
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

print("=== Game Engine Demo ===")

local Engine = require("engine")

-- ساخت engine
local engine = Engine.new({
  width = 800,
  height = 600,
  title = "Demo Game",
})

-- === تعریف Components ===
engine:component("Position", {x=0, y=0})
engine:component("Velocity", {vx=0, vy=0})
engine:component("Sprite", {image="player.png", w=32, h=32})
engine:component("Health", {hp=100, maxHp=100})

-- === تعریف Systems ===
engine:system("Movement", {"Position", "Velocity"}, function(entity, pos, vel, dt)
  pos.x = pos.x + vel.vx * dt
  pos.y = pos.y + vel.vy * dt
end)

engine:system("BoundsCheck", {"Position", "Sprite"}, function(entity, pos, sprite)
  pos.x = math.max(0, math.min(engine.width - sprite.w, pos.x))
  pos.y = math.max(0, math.min(engine.height - sprite.h, pos.y))
end)

-- === ساخت Scene ===
local scene = engine:scene("MainMenu")

-- player entity
local player = scene:createEntity("Player")
player:addComponent("Position", {x=100, y=100})
player:addComponent("Velocity", {vx=50, vy=0})
player:addComponent("Sprite", {image="player.png", w=32, h=32})
player:addComponent("Health", {hp=100, maxHp=100})

-- enemy entity
local enemy = scene:createEntity("Enemy")
enemy:addComponent("Position", {x=400, y=300})
enemy:addComponent("Velocity", {vx=-30, vy=20})
enemy:addComponent("Sprite", {image="enemy.png", w=32, h=32})
enemy:addComponent("Health", {hp=50, maxHp=50})

engine:addScene(scene)
engine:setScene("MainMenu")

-- === شبیه‌سازی game loop ===
print("\n--- Simulation ---")
for frame = 1, 60 do
  engine:update(1/60)
  
  if frame % 20 == 0 then
    local p = scene:getEntity("Player")
    local pos = p:getComponent("Position")
    print(string.format("Frame %d: Player at (%.0f, %.0f)", frame, pos.x, pos.y))
  end
end

print("\n--- Final State ---")
local p = scene:getEntity("Player")
local pos = p:getComponent("Position")
print(string.format("Player: (%.0f, %.0f)", pos.x, pos.y))

local e = scene:getEntity("Enemy")
local epos = e:getComponent("Position")
print(string.format("Enemy: (%.0f, %.0f)", epos.x, epos.y))

print("\nEntities: " .. #scene.entities)
print("Systems: " .. #engine.systems)

print("\nSESSION108-OK")
