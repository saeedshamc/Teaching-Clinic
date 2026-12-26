# راه‌حل‌ها — جلسهٔ ۱۷۸

۱. render HTML با LCP element, issues, recommendations.
۲. parse HTML → find LCP image → generate preload link tag.
۳. parse CSS → identify above-fold styles → inline → defer rest.
۴. score resources by type/size → reorder link/script tags.
۵. compare current vs baseline LCP → fail if > threshold.
۶. check Accept header → serve WebP/AVIF/JPEG fallback.
