# پروژه جلسه ۳۳ — Producer-Consumer Pipeline

## هدف

یک pipeline بسازید که داده را از چند producer به چند consumer برساند.

## مراحل

1. `produceData()` — تولید اعداد
2. `processData()` — پردازش (دو برابر کردن)
3. `consumeData()` — مصرف و چاپ
4. با Channel بین stageها.

## معیار موفقیت

Pipeline کار کند و backpressure درست باشد.
