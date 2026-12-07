-- پروژهٔ جلسه ۱۰۸ — Complete Game Engine Demo
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. script_dir .. "/?/init.lua;" .. package.path

local Engine = require("engine")

print("=== Complete Game Engine ===")

local engine = Engine.new({width=1024, height=768})

-- components
engine:component("Position", {x=0,y=0})
engine:component("Velocity", {vx=0,vy=0})
engine:component("Health", {hp=100,maxHp=100})
engine:component("Score", {value=0})

-- systems
engine:system("Movement", {"Position","Velocity"}, function(e,p,v,dt)
  p.x = p.x + v.vx * dt
  p.y = p.y + v.vy * dt
end)

engine:system("Bounds", {"Position"}, function(e,p)
  p.x = math.max(0, math.min(engine.width, p.x))
  p.y = math.max(0, math.min(engine.height, p.y))
end)

-- scenes
local menu = engine:scene("Menu")
local game = engine:scene("Game")

-- menu entities
local title = menu:createEntity("Title")
title:addComponent("Position", {x=400, y=100})

-- game entities
local player = game:createEntity("Player")
player:addComponent("Position", {x=100, y=400})
player:addComponent("Velocity", {vx=100, vy=0})
player:addComponent("Health", {hp=100, maxHp=100})
player:addComponent("Score", {value=0})

local coin = game:createEntity("Coin")
coin:addComponent("Position", {x=500, y=400})
coin:addComponent("Score", {value=10})

engine:addScene(menu)
engine:addScene(game)
engine:setScene("Game")

-- simulate
print("\n--- Game Simulation ---")
for i = 1, 120 do
  engine:update(1/60)
  if i % 30 == 0 then
    local p = game:getEntity("Player")
    local pos = p:getComponent("Position")
    print(string.format("t=%.1fs Player: (%.0f, %.0f)", i/60, pos.x, pos.y))
  end
end

print("\nDONE")
