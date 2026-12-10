# پاسخ‌ها

## آسان
1. `setInterval(()=>{const m=performance.memory; draw(m.usedJSHeapSize)},1000)` با canvas.
2. `metrics.filter(m=>m.type==='GPU')` — GPU process memory در metrics هست.

## متوسط
3. `performance.measureMemory()` یا DevTools Protocol `HeapProfiler.takeHeapSnapshot`.
4. `win.webContents.getProcessId()` + `app.getAppMetrics().find(m=>m.pid===pid)`

## سخت
5. `let lastHeap=0, growthCount=0; setInterval(()=>{if(heap>lastHeap*1.2)growthCount++;else growthCount=0;if(growthCount>5)alert('possible leak')},60000)`
6. `worker.resourceLimits` یا `worker.performance` — worker memory در app metrics جدا نیست؛ باید از داخل worker اندازه بگیرید.
