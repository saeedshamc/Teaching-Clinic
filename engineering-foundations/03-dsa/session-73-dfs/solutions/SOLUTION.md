# راه‌حل‌ها — جلسهٔ ۷۳

۱. recursive: call stack؛ iterative: explicit stack — order ممکن است فرق کند.
۲. بدون path → False.
۳. topo: post-order reversed — dependencies قبل از dependents.
۴. self-loop: node خودش را bبیند → GRAY → cycle.
۵. post-order: left, right, root — برای eval کافی است.
۶. N-Queens: DFS با pruning — هر row یک queen، check columns/diagonals.
