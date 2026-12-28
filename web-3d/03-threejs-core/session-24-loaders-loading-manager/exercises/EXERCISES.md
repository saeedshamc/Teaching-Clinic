# تمرین‌های جلسهٔ ۲۴

## آسان

### ۱. Loading percentage
یک progress bar بسازید که درصد دقیق را نشان دهد.

### ۲. Multiple models
۳ model مختلف را parallel load کنید و در یک row بچینید.

## متوسط

### ۳. Retry logic
برای failed loads، ۳ بار retry کنید با exponential backoff.

### ۴. Lazy loading
یک button اضافه کنید که فقط وقتی کلیک شد، model را load کند.

## سخت

### ۵. Asset manifest
یک JSON file بسازید که لیست assetها را داشته باشد — loader آن را بخواند و همه را load کند.

### ۶. Priority loading
critical assets را اول load کنید، decorative ones را با `requestIdleCallback`.

## خیلی سخت

### ۷. Streaming loader
یک chunked loader بسازید که assetهای بزرگ را به parts تقسیم کند و progressive load کند.
