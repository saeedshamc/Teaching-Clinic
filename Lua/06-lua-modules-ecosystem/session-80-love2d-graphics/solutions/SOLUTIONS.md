# پاسخ تمرین‌های جلسه ۸۲

## آسان
```lua
love.graphics.setColor(1, 0, 0) -- قرمز
```

### ۲. Particle
```lua
p.life = p.life - dt * decay
```

## متوسط
```lua
love.graphics.push()
love.graphics.translate(x, y)
love.graphics.rotate(angle)
love.graphics.pop()
```

## سخت
```lua
-- sprite: newImage + newQuad
-- shader: love.graphics.newShader("glsl code")
```
