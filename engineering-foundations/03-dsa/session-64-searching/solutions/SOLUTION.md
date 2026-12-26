# راه‌حل‌ها — جلسهٔ ۶۴

۱. linear O(n) scan؛ binary O(log n) با mid و دو pointer half.
۲. rotated search: هر بار مشخص کنید کدام half sorted است و target در آن است یا نه.
۳. find_min_rotated: binary search برای smallest element.
۴. staircase: از top-right شروع، left/down — O(m+n).
۵. first/last occurrence: binary search سپس expand به لبه.
۶. median_of_two_sorted: partition binary search روی آرایهٔ کوچک‌تر.
۷. exponential: 1,2,4,8,... برای یافتن بازه، سپس binary.
