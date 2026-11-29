# تمرین‌های جلسه ۱۰۴ — پروژهٔ شبکه

## آسان
1. به `Article` فیلد `userId` اضافه کنید و در UI نشان دهید.
2. به‌جای dialog، صفحهٔ جداگانه برای جزئیات مقاله بسازید.

## متوسط
3. `ArticleRepository` را طوری تغییر دهید که هر دو `fetchArticles` و `fetchArticle(int id)` داشته باشد.
4. به `Cache` قابلیت چند key همزمان اضافه کنید و یک `clearAll` بنویسید.

## سخت
5. `ArticleRepository` را با `Stream<Article>` بازنویسی کنید که ابتدا کش را emit کند و بعد دادهٔ تازه را — پیاده‌سازی stale-while-revalidate.
6. `ApiClient` را به یک interface تبدیل کنید تا بتوانید در test یک `FakeApiClient` با دادهٔ ثابت تزریق کنید.
