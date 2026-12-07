# پاسخ تمرین‌های جلسه ۱۰۸

## آسان
```lua
engine.component("Rotation", {angle=0})
engine.system("Spin", {"Rotation"}, function(e, rot, dt)
  rot.angle = rot.angle + 360 * dt
end)
```

### ۲. System جدید
```lua
engine.system("Collision", {"Position", "Sprite"}, function(e1, p1, s1)
  for _, e2 in ipairs(scene.entities) do
    if e2 ~= e1 and e2:hasComponent("Position") then
      -- check overlap
    end
  end
end)
```

## سخت
```lua
function Scene:serialize()
  local data = {name=self.name, entities={}}
  for _, e in ipairs(self.entities) do
    table.insert(data.entities, {
      name=e.name,
      components=e.components,
    })
  end
  return data
end
```
