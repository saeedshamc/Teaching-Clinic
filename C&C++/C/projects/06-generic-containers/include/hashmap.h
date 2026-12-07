#ifndef HASHMAP_H
#define HASHMAP_H

#include <stddef.h>

/* نگاشت کلید رشته‌ای به مقدار void*، با زنجیرهٔ برخورد و رشد خودکار. */
typedef struct HashMap HashMap;

typedef void (*HMVisit)(const char *key, void *value, void *ctx);

HashMap *hm_new(size_t bucket_count);
void     hm_free(HashMap *map);

/* درج/به‌روزرسانی. مقدار قبلی (اگر بود) در *old قرار می‌گیرد. */
int      hm_put(HashMap *map, const char *key, void *value, void **old);
void    *hm_get(const HashMap *map, const char *key);
int      hm_del(HashMap *map, const char *key, void **old);

size_t   hm_size(const HashMap *map);
size_t   hm_buckets(const HashMap *map);
void     hm_visit(const HashMap *map, HMVisit fn, void *ctx);

#endif /* HASHMAP_H */
