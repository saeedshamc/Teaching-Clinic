-- پروژهٔ جلسه ۸۲ — Particle System
local emitters = {}
local particles = {}

local function newEmitter(x, y, type)
  return {x=x, y=y, type=type, rate=50, acc=0}
end

local function spawnParticle(e)
  local p = {
    x=e.x + (math.random()-0.5)*10,
    y=e.y + (math.random()-0.5)*10,
    life=1, maxLife=1,
    type=e.type
  }
  if e.type == "fire" then
    p.vx=(math.random()-0.5)*50; p.vy=-math.random(50,150)
    p.decay=math.random(80,150)/1000
  elseif e.type == "smoke" then
    p.vx=(math.random()-0.5)*30; p.vy=-math.random(20,60)
    p.decay=math.random(30,80)/1000
  else -- spark
    p.vx=(math.random()-0.5)*200; p.vy=(math.random()-0.5)*200
    p.decay=math.random(150,300)/1000
  end
  table.insert(particles, p)
end

function love.load()
  love.window.setMode(800, 600)
  math.randomseed(os.time())
  table.insert(emitters, newEmitter(200, 400, "fire"))
  table.insert(emitters, newEmitter(400, 400, "smoke"))
  table.insert(emitters, newEmitter(600, 400, "spark"))
end

function love.update(dt)
  -- emit
  for _, e in ipairs(emitters) do
    e.acc = e.acc + e.rate * dt
    while e.acc >= 1 do
      spawnParticle(e)
      e.acc = e.acc - 1
    end
  end
  
  -- update particles
  for i = #particles, 1, -1 do
    local p = particles[i]
    p.x = p.x + p.vx * dt
    p.y = p.y + p.vy * dt
    p.vy = p.vy + 50 * dt  -- gravity
    p.life = p.life - p.decay * dt
    if p.life <= 0 then table.remove(particles, i) end
  end
end

function love.draw()
  love.graphics.clear(0.05, 0.05, 0.08)
  
  love.graphics.setBlendMode("additive")
  for _, p in ipairs(particles) do
    local alpha = p.life / p.maxLife
    if p.type == "fire" then
      love.graphics.setColor(1, alpha*0.8, 0, alpha)
    elseif p.type == "smoke" then
      love.graphics.setColor(0.5, 0.5, 0.5, alpha*0.5)
    else
      love.graphics.setColor(1, 1, alpha, alpha)
    end
    local size = 4 + (1-alpha)*8
    love.graphics.circle("fill", p.x, p.y, size)
  end
  love.graphics.setBlendMode("alpha")
  
  love.graphics.setColor(1, 1, 1)
  love.graphics.print("Particles: " .. #particles, 10, 10)
end
