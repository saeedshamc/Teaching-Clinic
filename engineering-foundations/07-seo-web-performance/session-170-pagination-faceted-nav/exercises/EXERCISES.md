# تمرین‌ها — جلسهٔ ۱۷۰

## آسان
1. `PaginationParser` را برای custom page param names (`p`, `page_num`) هم پشتیبانی کنید.
2. `FacetedNavAnalyzer` را برای detect AJAX-loaded content (no URL change) هم اضافه کنید.

## متوسط
3. `CrawlBudgetCalculator` برای estimate crawl budget نیاز بر اساس page count و update frequency بنویسید.
4. `InternalLinkAnalyzer` برای check pagination links در HTML (not just rel tags) اضافه کنید.

## سخت
5. `FacetedNavPlanner` برای plan which facets to index based on search volume data بنویسید.
6. `PaginationMigrator` برای convert infinite scroll به paginated URLs با redirects بنویسید.
