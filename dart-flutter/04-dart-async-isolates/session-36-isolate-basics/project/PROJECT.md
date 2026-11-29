# پروژهٔ جلسه ۳۶ — Parallel Image Processor

## صورت پروژه
یک image processor بسازید که:
- `processImage(imageData)` — simulate heavy processing (loop)
- چند image را parallel process کنید با isolate‌ها
- `ImageProcessor` class که encapsulate کند
- `processBatch(images)` — همه را parallel
- نتیجه: processed images + time taken

نمونه:
```
Processing 4 images...
Image 0: done in 123ms
Image 1: done in 456ms
...
Total time: 500ms (parallel)
```

## پاسخ
`solution/main.dart`
