-- پروژهٔ جلسه ۱۰۰ — Tower Defense (LÖVE)
-- ساختار کامل — در love/ پوشه قرار می‌گیرد

local game = {
  gold = 200, lives = 20, wave = 0, score = 0,
  towers = {}, enemies = {}, projectiles = {},
  selectedTower = nil, waveActive = false,
}

local map = {
  width = 960, height = 640,
  path = {
    {x=0,y=320}, {x=240,y=320}, {x=240,y=180}, {x=480,y=180},
    {x=480,y=460}, {x=720,y=460}, {x=720,y=320}, {x=960,y=320}
  },
  towerSlots = {
    {x=120,y=220}, {x=120,y=420}, {x=360,y=100}, {x=360,y=540},
    {x=600,y=100}, {x=600,y=540}, {x=840,y=220}, {x=840,y=420}
  }
}

local towerTypes = {
  archer = {cost=50, damage=15, range=120, fireRate=0.8, color={0.2,0.8,0.2}},
  cannon = {cost=100, damage=35, range=100, fireRate=0.4, color={0.8,0.4,0.2}},
  ice = {cost=75, damage=8, range=140, fireRate=0.6, slow=0.5, color={0.3,0.6,1}},
}

local enemyTypes = {
  fast = {hp=40, speed=120, reward=10, damage=1, color={1,0.8,0.2}},
  normal = {hp=80, speed=60, reward=15, damage=1, color={0.8,0.3,0.3}},
  tank = {hp=250, speed=30, reward=30, damage=2, color={0.5,0.1,0.1}},
}

function love.load()
  love.window.setMode(960, 640)
  math.randomseed(os.time())
end

function love.update(dt)
  -- towers fire
  for _, tower in pairs(game.towers) do
    tower.cooldown = tower.cooldown - dt
    if tower.cooldown <= 0 then
      local target = nil
      local minDist = tower.range
      for _, e in ipairs(game.enemies) do
        local dx = e.x - tower.x
        local dy = e.y - tower.y
        local dist = math.sqrt(dx*dx + dy*dy)
        if dist < minDist then minDist = dist; target = e end
      end
      if target then
        target.hp = target.hp - tower.damage
        tower.cooldown = tower.fireRate
        if tower.type == "ice" then target.slowTimer = 2 end
        if target.hp <= 0 then
          game.gold = game.gold + target.reward
          game.score = game.score + target.reward * 10
          for j, e in ipairs(game.enemies) do
            if e == target then table.remove(game.enemies, j) break end
          end
        end
      end
    end
  end
  
  -- enemies move
  for i = #game.enemies, 1, -1 do
    local e = game.enemies[i]
    local speed = e.speed
    if e.slowTimer > 0 then speed = speed * 0.5; e.slowTimer = e.slowTimer - dt end
    
    local target = map.path[e.pathIndex]
    local dx = target.x - e.x
    local dy = target.y - e.y
    local dist = math.sqrt(dx*dx + dy*dy)
    
    if dist < 5 then
      e.pathIndex = e.pathIndex + 1
      if e.pathIndex > #map.path then
        game.lives = game.lives - e.damage
        table.remove(game.enemies, i)
      end
    else
      e.x = e.x + (dx/dist) * speed * dt
      e.y = e.y + (dy/dist) * speed * dt
    end
  end
end

function love.draw()
  love.graphics.clear(0.1, 0.1, 0.15)
  
  -- draw path
  love.graphics.setColor(0.3, 0.3, 0.3)
  for i = 1, #map.path - 1 do
    local p1, p2 = map.path[i], map.path[i+1]
    love.graphics.line(p1.x, p1.y, p2.x, p2.y)
  end
  
  -- draw tower slots
  for i, slot in ipairs(map.towerSlots) do
    if not game.towers[i] then
      love.graphics.setColor(0.2, 0.2, 0.2)
      love.graphics.rectangle("line", slot.x-20, slot.y-20, 40, 40)
    end
  end
  
  -- draw towers
  for i, tower in pairs(game.towers) do
    local type = towerTypes[tower.type]
    love.graphics.setColor(type.color)
    love.graphics.rectangle("fill", tower.x-15, tower.y-15, 30, 30)
    love.graphics.setColor(1, 1, 1)
    love.graphics.print(tower.level or 1, tower.x-5, tower.y-5)
  end
  
  -- draw enemies
  for _, e in ipairs(game.enemies) do
    local type = enemyTypes[e.type]
    love.graphics.setColor(type.color)
    love.graphics.circle("fill", e.x, e.y, 10)
    -- health bar
    love.graphics.setColor(0, 0, 0)
    love.graphics.rectangle("fill", e.x-15, e.y-20, 30, 4)
    love.graphics.setColor(0, 1, 0)
    love.graphics.rectangle("fill", e.x-15, e.y-20, 30 * (e.hp/e.maxHp), 4)
  end
  
  -- HUD
  love.graphics.setColor(1, 1, 1)
  love.graphics.print("Gold: " .. game.gold, 10, 10)
  love.graphics.print("Lives: " .. game.lives, 10, 30)
  love.graphics.print("Wave: " .. game.wave, 10, 50)
  love.graphics.print("Score: " .. game.score, 10, 70)
end

function love.mousepressed(x, y, button)
  if button == 1 then
    -- check tower slots
    for i, slot in ipairs(map.towerSlots) do
      if math.abs(x - slot.x) < 20 and math.abs(y - slot.y) < 20 then
        if not game.towers[i] and game.gold >= 50 then
          game.gold = game.gold - 50
          game.towers[i] = {
            x = slot.x, y = slot.y,
            type = "archer", damage = 15, range = 120,
            fireRate = 0.8, cooldown = 0, level = 1
          }
        end
        return
      end
    end
  end
end

function love.keypressed(key)
  if key == "space" and not game.waveActive then
    game.wave = game.wave + 1
    game.waveActive = true
    local count = 3 + game.wave * 2
    for i = 1, count do
      local types = {"fast", "normal", "tank"}
      local type = types[math.random(1, math.min(3, math.floor(game.wave/3)+1))]
      local e = enemyTypes[type]
      table.insert(game.enemies, {
        type = type, hp = e.hp, maxHp = e.hp,
        x = map.path[1].x, y = map.path[1].y,
        pathIndex = 2, speed = e.speed,
        reward = e.reward, damage = e.damage, slowTimer = 0
      })
    end
  end
end
