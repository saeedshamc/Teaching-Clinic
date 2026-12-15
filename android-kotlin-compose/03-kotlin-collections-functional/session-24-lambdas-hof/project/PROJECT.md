# پروژه جلسه ۲۴ — سیستم پردازش با Lambda

## هدف

یک سیستم ساده برای پردازش داده با lambda بنویسید.

## مراحل

1. `fun process(data: List<Int>, vararg operations: (Int) -> Int): List<Int>`
2. عملیات‌ها را به ترتیب اعمال کنید.
3. `fun pipeline(vararg steps: (List<Int>) -> List<Int>): (List<Int>) -> List<Int>`
4. تست با چند عملیات.

## معیار موفقیت

Pipeline کار کند و lambdaها درست اعمال شوند.
