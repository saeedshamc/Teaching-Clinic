# تمرین‌های جلسهٔ ۸ — WebGL vs WebGPU و Render Loop

## آسان

### ۱. FPS calculator
یک تابع بنویسید که با گرفتن آرایه‌ای از frame timeها (میلی‌ثانیه)، میانگین fps را برگرداند.

**راهنما:** `fps = 1000 / avg(frameTime)`

## متوسط

### ۲. Pause/resume loop
کلاس `AnimationClock` را طوری گسترش دهید که متد `pause()` و `resume()` داشته باشد. وقتی pause است، `tick` صفر برگرداند و delta انباشته نشود.

### ۳. Slow-motion mode
به `AnimationClock` یک `timeScale` اضافه کنید (مثلاً ۰٫۵ = نصف سرعت). delta ضربدر timeScale شود.

## سخت

### ۴. Spiral of death detector
در `FixedTimestepLoop`، اگر accumulator پیوسته maxSteps را بزند (یعنی فریم‌ها آن‌قدر کُندند که فیزیک عقب می‌افتد)، یک callback `onSpiralOfDeath()` صدا بزنید که FPS را نصف کند یا کیفیت را کم کند.

**راهنما:** اگر `steps === maxSteps` و accumulator هنوز > fixedDt است، spiral در حال رخ دادن است.

## خیلی سخت

### ۵. Adaptive quality manager
یک کلاس `AdaptiveQuality` بسازید که با استفاده از `AnimationClock.stats` هر ثانیه fps را نمونه بگیرد و بر اساس آن:
- fps > ۵۵ → pixelRatio را ۲x کنید
- fps < ۳۰ → pixelRatio را ۱x کنید
- fps < ۲۰ → pixelRatio را ۰٫۷۵x کنید و هشدار بدهید

state machine ساده با hysteresis (برای جلوگیری از نوسان) پیاده کنید.
