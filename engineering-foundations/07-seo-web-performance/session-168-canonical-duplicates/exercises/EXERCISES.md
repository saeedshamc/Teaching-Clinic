# تمرین‌ها — جلسهٔ ۱۶۸

## آسان
1. `CanonicalExtractor` را برای `rel="alternate"` بدون hreflang (مثل RSS feeds) هم اضافه کنید.
2. `DuplicateContentDetector` را برای case-sensitivity duplicates (`/Page` vs `/page`) هم اضافه کنید.

## متوسط
3. `CanonicalChainResolver` برای follow canonical chains و detect loops بنویسید.
4. `HreflangValidator` برای check reciprocal hreflang links و missing return tags اضافه کنید.

## سخت
5. `ContentSimilarityDetector` برای find near-duplicate content (shingling + Jaccard similarity) بنویسید.
6. `CanonicalMigrationPlanner` برای plan canonical changes با redirect mapping بنویسید.
