#ifndef BTREE_H
#define BTREE_H

#include <stddef.h>

#define BT_PAGE  4096
#define BT_MAXK  8       /* حداکثر کلید در هر گره؛ با ۹ کلید تقسیم رخ می‌دهد */

typedef struct BTree BTree;

typedef void (*BTVisit)(int key, long long value, void *ctx);

BTree *bt_open(const char *path);
void   bt_close(BTree *t);

/* 0 = کلید تازه درج شد، 1 = مقدار کلید موجود به‌روز شد، -1 = خطا */
int    bt_insert(BTree *t, int key, long long value);

/* 1 = پیدا شد (مقدار در *out)، 0 = نبود، -1 = خطا */
int    bt_get(BTree *t, int key, long long *out);

/* پیمایش بازهٔ بسته [lo, hi] به ترتیب صعودی؛ تعداد بازدیدشده را برمی‌گرداند. */
size_t bt_scan(BTree *t, int lo, int hi, BTVisit fn, void *ctx);

typedef struct {
    unsigned      pages;
    unsigned      height;
    size_t        keys;
    unsigned long bytes;
} BTStats;

void bt_stats(BTree *t, BTStats *st);

#endif /* BTREE_H */
