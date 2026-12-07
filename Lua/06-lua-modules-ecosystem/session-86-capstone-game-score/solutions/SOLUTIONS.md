# پاسخ تمرین‌های جلسه ۸۸

## آسان
```lua
sm:addScore("Player", 1000)
local top = sm:getTopScores(5)
```

### ۲. Statistics
```lua
local stats = sm:getStats()
print(stats.gamesPlayed, stats.bestScore)
```

## متوسط
```lua
-- real JSON: use lua-cjson or json_parser from session-74
local JSON = require("json_parser")
JSON.decode(str)
```

## سخت
```lua
-- save slots: scores_slot1.json, scores_slot2.json
-- leaderboard: HTTP POST to server
```
