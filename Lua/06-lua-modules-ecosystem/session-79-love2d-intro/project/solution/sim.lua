-- پروژهٔ جلسه ۸۱ — شبیه‌سازی Catch Game بدون LÖVE
local player = {x=350, w=60, h=20, speed=300}
local items = {}
local score, lives = 0, 3
local gameOver = false

for i = 1, 5 do
  table.insert(items, {x=math.random(0,740), y=math.random(0,400), w=20, h=20, speed=150})
end

local dt = 1/60
for frame = 1, 600 do
  if gameOver then break end
  
  -- شبیه‌سازی حرکت
  player.x = player.x + player.speed * dt * 0.5
  if player.x > 740 then player.x = 0 end
  
  for i = #items, 1, -1 do
    local it = items[i]
    it.y = it.y + it.speed * dt
    if it.y > 580 then
      table.remove(items, i); lives = lives - 1
      if lives <= 0 then gameOver = true end
    end
  end
  
  if frame % 120 == 0 then
    print(string.format("frame %d: score=%d lives=%d items=%d", frame, score, lives, #items))
  end
end

print(string.format("\nfinal: score=%d lives=%d gameOver=%s", score, lives, tostring(gameOver)))
print("DONE")
