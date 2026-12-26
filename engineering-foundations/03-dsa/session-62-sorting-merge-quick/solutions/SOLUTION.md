# راه‌حل‌ها — جلسهٔ ۶۲

۱. trace در README آمده — merge sort تقسیم تا اندازهٔ ۱.
۲. partition: i به چپ pre-pivot، j scan — elements < pivot به چپ.
۳. median-of-three: pivot = median(first, mid, last) — از worst case sorted جلوگیری.
۴. merge_k_sorted با merge sort: k-way merge یا pairwise merge.
۵. stress test در `test_*.py` موجود است — sorted مقایسه با sorted builtin.
۶. count_inversions: در merge step وقتی right element اول گرفته می‌شود، `len(left_remaining)` inversion اضافه می‌شود.
۷. DNF: three pointers `low`, `mid`, `high` — 0ها چپ، 2ها راست.
