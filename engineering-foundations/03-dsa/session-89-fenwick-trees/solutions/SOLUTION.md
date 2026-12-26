# راه‌حل‌ها — جلسهٔ ۸۹

۱. prefix sums: query(0)=1, query(4)=15.
۲. update: add delta → prefix sums به‌روز.
۳. range_query(1,3) = query(3) - query(0) = 12-3=9? یا direct.
۴. 2D: nested BIT — jj reset مهم.
۵. inversions: coordinate compress → BIT برای count less-than.
۶. frequency: BIT با counts به‌جای sums.
