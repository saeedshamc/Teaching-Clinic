# پاسخ تمرین‌های جلسه ۸۳

## آسان
```bash
love path/to/love/
# Arrow keys برای حرکت
```

### ۲. Variable jump
```lua
if love.keyboard.isDown("up") then
  body:applyForce(0, -jumpForce * dt)
end
-- یا impulse-based با coyote time
```

## متوسط
```lua
-- collision callback
function beginContact(a, b, coll)
  -- response
end
```

## سخت
```lua
-- gamepad
function love.gamepadpressed(joystick, button)
  if button == "a" then jump() end
end
```
