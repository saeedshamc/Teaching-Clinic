# پروژه جلسه ۳۱ — News Feed با Flow

## هدف

یک news feed بسازید که با Flow اخبار را به‌تدریج emit کند.

## مراحل

1. `data class News(val id: Int, val title: String, val source: String)`
2. `fun newsFeed(): Flow<News>` — با delay بین اخبار
3. `fun filteredFeed(category: String): Flow<News>` — با filter
4. collect و نمایش.

## معیار موفقیت

Flow اخبار را به‌تدریج emit کند و filter کار کند.
