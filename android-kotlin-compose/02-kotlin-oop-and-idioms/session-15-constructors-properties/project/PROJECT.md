# پروژه جلسه ۱۵ — کلاس Vehicle با چند constructor

## هدف

کلاس `Vehicle` با primary constructor و چند secondary بسازید.

## مراحل

1. Primary: `Vehicle(type, wheels, maxSpeed)`
2. Secondary: `Vehicle(type)` — پیش‌فرض
3. Secondary: `Vehicle()` — sedan پیش‌فرض
4. Property `speed` با setter که از maxSpeed بیشتر نشود.
5. `lateinit var engine` که بعداً set شود.

## معیار موفقیت

هر سه constructor کار کنند و speed validation داشته باشد.
