# راه‌حل‌ها — جلسهٔ ۷۱

۱. `Graph()` + `add_edge` — `adj` را dict of lists چاپ کنید.
۲. graph بدون edge بین دو node → `has_path` False.
۳. سه component جدا → `len(comps)==3`.
۴. directed: `A→B` و `B→A` جدا تست — `has_path(A,B)` True ولی شاید `has_path(B,A)` False.
۵. adjacency matrix برای dense بهتر — space O(V²) ولی lookup O(1).
۶. `in_degree` = scan all adj برای count edges به node؛ `out_degree` = len(adj[node]).
