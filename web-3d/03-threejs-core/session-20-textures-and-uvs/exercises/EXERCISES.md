# تمرین‌های جلسهٔ ۲۰

## آسان

### ۱. Texture offset animation
`tex.offset.x += 0.01` هر frame — texture را بکشید.

### ۲. Mirror wrapping
یک texture با `MirroredRepeatWrapping` بسازید — الگوی it mirror می‌شود.

## متوسط

### ۳. Procedural brick texture
یک canvas texture بسازید که شبیه آجر باشد (rows با offset).

### ۴. Multi-material cube
یک BoxGeometry با ۶ material مختلف (هر face یک رنگ/texture) بسازید.

## سخت

### ۵. UV distortion
یک sphere بسازید و UV آن را دستی تغییر دهید تا یک ناحیه pinched شود — ببینید چطور روی texture اثر می‌گذارد.

### ۶. Texture atlas
یک canvas بزرگ بسازید که ۴ texture کوچک در quadrant های مختلف داشته باشد، بعد UV یک box را طوری تنظیم کنید که هر face یک quadrant را نشان دهد.

## خیلی سخت

### ۷. Triplanar mapping (simplified)
یک shader بنویسید که بدون UV، بر اساس world normal سه texture projection کند (top/side/front).
