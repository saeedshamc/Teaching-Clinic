-- جلسه ۱۰۰ — Tower Defense (شبیه‌سازی)

print("=== Tower Defense Simulation ===\n")

-- === Game State ===
local game = {
  gold = 200,
  lives = 20,
  wave = 0,
  score = 0,
  towers = {},
  enemies = {},
  projectiles = {},
  waveActive = false,
}

-- === Map ===
local map = {
  width = 20,
  height = 15,
  path = {
    {x=0,y=7}, {x=5,y=7}, {x=5,y=3}, {x=10,y=3},
    {x=10,y=11}, {x=15,y=11}, {x=15,y=7}, {x=20,y=7}
  },
  towerSlots = {
    {x=3,y=5}, {x=7,y=5}, {x=7,y=9}, {x=12,y=5},
    {x=12,y=13}, {x=17,y=5}, {x=17,y=9}, {x=3,y=11}
  }
}

-- === Towers ===
local towerTypes = {
  archer = {cost=50, damage=10, range=3, fireRate=1.0, name="Archer"},
  cannon = {cost=100, damage=25, range=2, fireRate=0.5, name="Cannon"},
  ice = {cost=75, damage=5, range=2.5, fireRate=0.8, slow=0.5, name="Ice"},
}

local function placeTower(slotIndex, towerType)
  local slot = map.towerSlots[slotIndex]
  if not slot then return false, "invalid slot" end
  if game.towers[slotIndex] then return false, "slot occupied" end
  
  local type = towerTypes[towerType]
  if not type then return false, "invalid type" end
  if game.gold < type.cost then return false, "not enough gold" end
  
  game.gold = game.gold - type.cost
  game.towers[slotIndex] = {
    x = slot.x, y = slot.y,
    type = towerType,
    damage = type.damage,
    range = type.range,
    fireRate = type.fireRate,
    cooldown = 0,
    level = 1,
  }
  print("placed " .. type.name .. " at slot " .. slotIndex)
  return true
end

-- === Enemies ===
local enemyTypes = {
  fast = {hp=30, speed=3.0, reward=10, damage=1, name="Fast"},
  normal = {hp=60, speed=1.5, reward=15, damage=1, name="Normal"},
  tank = {hp=200, speed=0.8, reward=30, damage=2, name="Tank"},
}

local function spawnEnemy(type)
  local e = enemyTypes[type]
  table.insert(game.enemies, {
    type = type,
    hp = e.hp, maxHp = e.hp,
    x = map.path[1].x, y = map.path[1].y,
    pathIndex = 2,
    speed = e.speed,
    reward = e.reward,
    damage = e.damage,
    slowTimer = 0,
  })
end

local function spawnWave(waveNum)
  game.wave = waveNum
  game.waveActive = true
  local count = 3 + waveNum * 2
  local types = {"fast", "normal", "tank"}
  
  for i = 1, count do
    local type = types[math.random(1, math.min(3, math.floor(waveNum/3)+1))]
    spawnEnemy(type)
  end
  print("wave " .. waveNum .. ": spawned " .. count .. " enemies")
end

-- === Update ===
local function update(dt)
  -- move enemies
  for i = #game.enemies, 1, -1 do
    local e = game.enemies[i]
    
    -- slow effect
    local speed = e.speed
    if e.slowTimer > 0 then
      speed = speed * 0.5
      e.slowTimer = e.slowTimer - dt
    end
    
    -- move along path
    local target = map.path[e.pathIndex]
    local dx = target.x - e.x
    local dy = target.y - e.y
    local dist = math.sqrt(dx*dx + dy*dy)
    
    if dist < 0.5 then
      e.pathIndex = e.pathIndex + 1
      if e.pathIndex > #map.path then
        -- reached end
        game.lives = game.lives - e.damage
        table.remove(game.enemies, i)
        print("enemy reached end! lives=" .. game.lives)
        if game.lives <= 0 then
          print("GAME OVER")
          return false
        end
      end
    else
      e.x = e.x + (dx/dist) * speed * dt
      e.y = e.y + (dy/dist) * speed * dt
    end
  end
  
  -- towers fire
  for slotIdx, tower in pairs(game.towers) do
    tower.cooldown = tower.cooldown - dt
    if tower.cooldown <= 0 then
      -- find target
      local target = nil
      local minDist = tower.range
      for _, e in ipairs(game.enemies) do
        local dx = e.x - tower.x
        local dy = e.y - tower.y
        local dist = math.sqrt(dx*dx + dy*dy)
        if dist < minDist then
          minDist = dist
          target = e
        end
      end
      
      if target then
        target.hp = target.hp - tower.damage
        tower.cooldown = tower.fireRate
        
        if tower.type == "ice" then
          target.slowTimer = 2.0
        end
        
        if target.hp <= 0 then
          game.gold = game.gold + target.reward
          game.score = game.score + target.reward * 10
          -- remove enemy
          for j, e in ipairs(game.enemies) do
            if e == target then table.remove(game.enemies, j) break end
          end
          print("enemy killed! +" .. target.reward .. " gold")
        end
      end
    end
  end
  
  -- check wave end
  if game.waveActive and #game.enemies == 0 then
    game.waveActive = false
    game.gold = game.gold + 50  -- wave bonus
    print("wave " .. game.wave .. " complete! +50 gold")
  end
  
  return true
end

-- === Simulation ===
print("Initial state: gold=" .. game.gold .. " lives=" .. game.lives)

-- place towers
placeTower(1, "archer")
placeTower(2, "cannon")
placeTower(4, "ice")
placeTower(6, "archer")

-- run waves
for wave = 1, 5 do
  spawnWave(wave)
  local frames = 0
  while game.waveActive and frames < 600 do
    update(1/60)
    frames = frames + 1
  end
  print("wave " .. wave .. " done. gold=" .. game.gold .. " lives=" .. game.lives)
end

print("\nFinal: score=" .. game.score .. " gold=" .. game.gold .. " lives=" .. game.lives)
print("SESSION100-OK")
