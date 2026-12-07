-- پروژهٔ جلسه ۹۴ — تست game loop
local script_dir = arg and arg[0]:match("^(.*)[/\\]") or "."
package.path = script_dir .. "/?.lua;" .. package.path

local GameLoop = require("game_loop")
local Bench = require("benchmark")

print("=== Optimized Game Loop ===")

local game = GameLoop.new()

-- spawn entities
for i = 1, 100 do
  game:spawn(math.random(800), math.random(600),
    (math.random()-0.5)*200, (math.random()-0.5)*200)
end
print("spawned:", game:stats().entities)

-- benchmark
local bench = Bench.new()
bench:run("game loop 1000 frames", 10, function()
  game:run(100)
end)

-- stats
local stats = game:stats()
print("entities:", stats.entities)
print("alive:", stats.alive)
print("pool:", stats.pool)

-- test pool reuse
for i = 1, 50 do
  game:releaseEntity(game.entities[1])
end
print("after release, pool:", #game.pool)

bench:report()
print("\nDONE")
