# تمرین‌های جلسهٔ ۴۳

## آسان

### ۱. Compression comparison
سه method را روی یک model مقایسه کنید — size، decode time.

### ۲. Draco setup
GLTFLoader را با Draco decoder setup کنید.

## متوسط

### ۳. Compression levels
Draco levels 0/5/10 را تست کنید — size vs encode time.

### ۴. Quantization test
quantization bits را تغییر دهید — visual quality را ببینید.

## سخت

### ۵. Pipeline optimization
یک complete pipeline بسازید: simplify → quantize → compress.

### ۶. Meshopt decode
Meshopt decoder را setup کنید — compressed model load.

## خیلی سخت

### ۷. Adaptive compression
بر اساس device capability compression را انتخاب کنید.

### ۸. Compression benchmark
benchmark بسازید — load time، decode time، memory usage.
