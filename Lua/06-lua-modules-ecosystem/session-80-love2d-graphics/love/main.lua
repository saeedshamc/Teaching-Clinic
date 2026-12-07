-- LÖVE2D Graphics Demo
local shapes = {}
local particles = {}

function love.load()
  love.window.setMode(800, 600)
  math.randomseed(os.time())
  
  -- shapes
  table.insert(shapes, {type="rect", x=100, y=100, w=200, h=150, color={0.2,0.6,1}, speed=100})
  table.insert(shapes, {type="circle", x=400, y=300, r=50, color={1,0.3,0.3}, speed=150})
  table.insert(shapes, {type="rect", x=500, y=400, w=100, h=100, color={0.3,1,0.3}, speed=200})
  
  -- particles
  for i = 1, 50 do
    table.insert(particles, {
      x=math.random(800), y=math.random(600),
      vx=(math.random()-0.5)*100, vy=(math.random()-0.5)*100,
      life=1, decay=math.random(50,200)/1000
    })
  end
end

function love.update(dt)
  -- حرکت shapes
  for _, s in ipairs(shapes) do
    s.x = s.x + s.speed * dt * 0.5
    if s.x > 800 then s.x = 0 end
  end
  
  -- particles
  for i = #particles, 1, -1 do
    local p = particles[i]
    p.x = p.x + p.vx * dt
    p.y = p.y + p.vy * dt
    p.life = p.life - p.decay * dt
    if p.life <= 0 then table.remove(particles, i) end
  end
  
  -- spawn
  if math.random() < 0.1 then
    table.insert(particles, {
      x=math.random(800), y=math.random(600),
      vx=(math.random()-0.5)*50, vy=(math.random()-0.5)*50,
      life=1, decay=math.random(50,200)/1000
    })
  end
end

function love.draw()
  -- background
  love.graphics.clear(0.1, 0.1, 0.15)
  
  -- shapes با transform
  for _, s in ipairs(shapes) do
    love.graphics.push()
    love.graphics.translate(s.x + (s.w or s.r*2 or 0)/2, s.y + (s.h or s.r*2 or 0)/2)
    love.graphics.rotate(love.timer.getTime())
    love.graphics.setColor(s.color)
    if s.type == "rect" then
      love.graphics.rectangle("fill", -(s.w or 0)/2, -(s.h or 0)/2, s.w or 0, s.h or 0)
    else
      love.graphics.circle("fill", 0, 0, s.r or 0)
    end
    love.graphics.pop()
  end
  
  -- particles
  love.graphics.setBlendMode("additive")
  for _, p in ipairs(particles) do
    love.graphics.setColor(1, 1, 0, p.life)
    love.graphics.circle("fill", p.x, p.y, 3)
  end
  love.graphics.setBlendMode("alpha")
  
  -- text
  love.graphics.setColor(1, 1, 1)
  love.graphics.print("Graphics Demo", 10, 10)
  love.graphics.print("Shapes: " .. #shapes .. " Particles: " .. #particles, 10, 30)
end
