# تمرین‌های جلسهٔ ۱۷

## آسان

### ۱. precedence
ترتیب priority location matching را بنویسید.

### ۲. = vs prefix
`location = /health` و `location /health` چه فرقی دارند؟

## متوسط

### ۳. tricky regex
چرا `location /api/` و `location ~ /api/v1` می‌توانند conflict کنند؟

### ۴. nested location
یک nested location بنویسید که فقط برای `/files/` و فقط برای `.jpg` expires بدهد.

## سخت

### ۵. precedence lab
یک config بسازید که ۵ request مختلف را به ۵ location متفاوت بفرستد و رفتار را verify کنید.
