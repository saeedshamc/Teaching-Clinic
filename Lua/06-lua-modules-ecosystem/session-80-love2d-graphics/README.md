# جلسه ۸۲ — LÖVE2D: Graphics و Drawing

## اهداف یادگیری
- love.graphics primitives
- color، transform، stencil
- images و sprites
- text rendering
- shaders مقدمه

## پیش‌نیازها
- جلسه‌های ۱ تا ۸۱

## Graphics Primitives

```lua
-- رنگ
love.graphics.setColor(r, g, b, a)  -- 0-1 range
love.graphics.clear(r, g, b)

-- اشکال
love.graphics.rectangle("fill"/"line", x, y, w, h)
love.graphics.circle("fill"/"line", x, y, radius)
love.graphics.polygon("fill", x1,y1, x2,y2, ...)
love.graphics.line(x1,y1, x2,y2, ...)
love.graphics.arc(mode, x, y, radius, arc1, arc2)

-- متن
love.graphics.print(text, x, y)
love.graphics.printf(text, x, y, limit, align)

-- تصویر
local img = love.graphics.newImage("player.png")
love.graphics.draw(img, x, y)
love.graphics.draw(img, x, y, rot, sx, sy)  -- rotation, scale
```

## Transform

```lua
love.graphics.push()
love.graphics.translate(x, y)
love.graphics.rotate(angle)
love.graphics.scale(sx, sy)
-- draw...
love.graphics.pop()
```

## Blend Modes

```lua
love.graphics.setBlendMode("alpha")   -- پیش‌فرض
love.graphics.setBlendMode("additive")
love.graphics.setBlendMode("multiply")
```

## کد این جلسه

`love/main.lua` — نمونهٔ graphics.
`code/main.lua` — شبیه‌سازی بدون LÖVE.
