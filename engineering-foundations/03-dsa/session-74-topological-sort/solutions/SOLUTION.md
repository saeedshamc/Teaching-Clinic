# راه‌حل‌ها — جلسهٔ ۷۴

۱. trace: in_degree=0 nodes اول، decrement تا همه پردازش.
۲. course_schedule: count processed == num_courses → True.
۳. find_cycle: GRAY node دیدن → back edge → reconstruct path.
۴. build order: topo sort مستقیم — dependencies قبل.
۵. levels: Kahn's با level tracking — هر batch یک level.
۶. minimum_build_order: longest path در DAG — DP روی topo order.
