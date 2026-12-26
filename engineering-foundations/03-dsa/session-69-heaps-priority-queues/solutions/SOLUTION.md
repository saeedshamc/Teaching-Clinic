# راه‌حل‌ها — جلسهٔ ۶۹

۱. sift up/down trace — min-heap property حفظ می‌شود.
۲. heap_sort: heapify → swap max به end → sift down.
۳. merge_k: heap of (val, list_idx, elem_idx) — هر pop کوچک‌ترین.
۴. top_k_frequent: Counter → heap of size k.
۵. kth_largest: min-heap size k، وقتی size>k pop smallest.
۶. median_stream: max-heap برای lower half + min-heap برای upper — balance.
۷. task_scheduler: max-heap برای frequency، cooldown queue برای انتظار.
