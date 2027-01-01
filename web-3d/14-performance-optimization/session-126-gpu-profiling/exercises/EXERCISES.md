# تمرین‌های جلسهٔ ۱۲۶

## آسان

### ۱. Frame analysis
یک frame با cpuTime=10, gpuTime=5 بسازید — bottleneck چیست؟

### ۲. Renderer info
یک mock `renderer.info` بسازید و `parseRendererInfo()` را تست کنید.

## متوسط

### ۳. Sequence analysis
۱۰ frame با cpu/gpu متفاوت بسازید — `analyzeFrames()` چه می‌گوید؟

### ۴. Stutter detection
یک frame sequence با یک spike بزرگ بسازید — آیا detect می‌شود؟

## سخت

### ۵. Histogram
frame timeهای واقعی‌گونه (بیشتر ~16ms، بعضی ~33ms) بسازید — histogram رسم کنید.

### ۶. Bottleneck switch
یک sequence که از cpu-bound به gpu-bound تغییر می‌کند — آیا detection درست کار می‌کند؟

## خیلی سخت

### ۷. Real profiler
یک class بنویسید که `requestAnimationFrame` loop را instrument کند و metrics جمع کند.

### ۸. Spector integration
یک wrapper بنویسید که WebGL calls را log کند — برای Spector-style analysis.
