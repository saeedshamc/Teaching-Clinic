# پروژهٔ جلسه ۳۷ — Data Processor Service

## صورت پروژه
یک data processor service بسازید که:
- `processData(data)` — process کردن data (simulate heavy computation)
- `processBatch(dataList)` — چند data را parallel process کنید
- `DataProcessor` class که encapsulate کند
- `processImages(imageList)` — image processing simulation
- `processText(textList)` — text processing simulation

نمونه:
```
Processing batch of 5 items...
Item 0: done
Item 1: done
...
Total time: 234ms
```

## پاسخ
`solution/main.dart`
