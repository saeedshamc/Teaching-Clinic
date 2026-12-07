#ifndef KV_H
#define KV_H

#include <stddef.h>

typedef struct KVStore KVStore;

typedef struct {
    size_t records;    /* رکوردهای خوانده‌شده از فایل */
    size_t live_keys;  /* کلیدهای زنده */
    size_t bytes;      /* حجم فایل */
    size_t compacted;  /* تعداد فشرده‌سازی‌ها */
} KVStats;

typedef void (*KVVisit)(const char *key, const char *value, void *ctx);

/* اگر فایل نباشد، ساخته می‌شود. NULL در صورت خطا. */
KVStore *kv_open(const char *path);
void     kv_close(KVStore *store);

int         kv_set(KVStore *store, const char *key, const char *value);
int         kv_del(KVStore *store, const char *key);
const char *kv_get(KVStore *store, const char *key);

/* رکوردهای مرده را حذف می‌کند؛ حجم فایل را برمی‌گرداند (۰ = خطا). */
size_t kv_compact(KVStore *store);

void kv_stats(KVStore *store, KVStats *out);

/* پیمایش کلیدها به ترتیب درج (قطعی و تکرارپذیر). */
void kv_visit(KVStore *store, KVVisit fn, void *ctx);

#endif /* KV_H */
