# راه‌حل‌ها — جلسهٔ ۶۳

۱. counting_sort: count هر مقدار → prefix sum → place. O(n+k).
۲. radix_sort: هر رقم (LSD) با counting sort stable sort — از کم‌معنادارترین رقم.
۳. shell_sort: gap = n//2 تا ۱، insertion sort روی هر gap.
۴. bucket_sort: n buckets، توزیع، sort هر bucket، concat.
۵. benchmark در README جدول دارد — counting/radix برای integer محدود.
۶. external_sort: chunk فایل به اندازهٔ memory، sort هر chunk، k-way merge با heap.
۷. tim_sort = merge sort با run detection + galloping — برای partially sorted عالی.
