# راه‌حل‌ها — جلسهٔ ۵۲

## آسان
۱. `reverse_in_place`: two pointers از دو طرف swap — در `src/python/array_utils.py` موجود است.
۲. رشته immutable است — به list تبدیل کنید، reverse کنید، join کنید.
۳. `dedupe_sorted([1,1,2,3,3,4])` → `[1,2,3,4]` — fast pointer.

## متوسط
۴. three reversals: reverse کل → reverse دو بخش → نتیجه rotate.
۵. `move_zeros`: partition با slow pointer — zeros به انتها.
۶. `is_palindrome`: دو pointer از دو طرف، char compare.

## سخت
۷. `product_except_self`: prefix products چپ و راست، ضرب element-wise.
۸. longest substring بدون تکرار: sliding window + `last_seen` dict.
۹. `trap_water`: two pointers + `max_left`/`max_right` track.
