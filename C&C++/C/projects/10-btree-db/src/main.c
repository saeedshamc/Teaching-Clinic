#include "btree.h"

#include <stdio.h>
#include <stdlib.h>

#define N_KEYS 200

static void print_pair(int key, long long value, void *ctx)
{
    int *n = (int *)ctx;

    (*n)++;
    printf("    %3d → %lld\n", key, value);
}

typedef struct {
    int count;
    int prev;
    int ordered;
    int first;
    int last;
} OrderCheck;

static void check_order(int key, long long value, void *ctx)
{
    OrderCheck *oc = (OrderCheck *)ctx;

    (void)value;
    if (oc->count == 0) {
        oc->first = key;
    }
    if (oc->prev >= 0 && key <= oc->prev) {
        oc->ordered = 0;
    }
    oc->prev = key;
    oc->last = key;
    oc->count++;
}

int main(void)
{
    BTree   *t;
    BTStats  st;
    long long v = 0;
    int      inserted = 0;
    int      updated = 0;
    int      found = 0;
    int      missing = 0;
    long long checksum = 0;

    printf("=== درخت B روی دیسک: صفحه‌های ۴ کیلوبایتی ===\n");
    (void)remove("btree.db");
    t = bt_open("btree.db");
    if (t == NULL) {
        printf("باز کردن پایگاه شکست خورد\n");
        return EXIT_FAILURE;
    }

    printf("\n[۱] درج %d کلید به ترتیب شبه‌تصادفی (k = (i*37+11) %% 200)\n", N_KEYS);
    for (int i = 0; i < N_KEYS; i++) {
        int k = (i * 37 + 11) % N_KEYS;

        if (bt_insert(t, k, (long long)k * 3 + 1) == 0) {
            inserted++;
        }
    }
    bt_stats(t, &st);
    printf("    درج موفق: %d | کلیدهای گره‌ها: %zu | صفحه‌ها: %u | ارتفاع: %u | حجم: %lu بایت\n",
           inserted, st.keys, st.pages, st.height, st.bytes);

    printf("\n[۲] خواندن هر %d کلید\n", N_KEYS);
    for (int k = 0; k < N_KEYS; k++) {
        if (bt_get(t, k, &v) == 1) {
            found++;
            checksum += v * (long long)(k + 1);
        }
    }
    printf("    پیدا شد: %d از %d | checksum مقادیر: %lld\n", found, N_KEYS, checksum);
    printf("    مقدار نمونه (key=42): %lld (انتظار %d)\n",
           bt_get(t, 42, &v) == 1 ? v : -1, 42 * 3 + 1);

    printf("\n[۳] جست‌وجوی کلیدهای ناموجود (۲۰۰ تا ۲۳۹)\n");
    for (int k = N_KEYS; k < N_KEYS + 40; k++) {
        if (bt_get(t, k, &v) == 0) {
            missing++;
        }
    }
    printf("    درست غایب: %d از 40\n", missing);

    printf("\n[۴] به‌روزرسانی مقدار کلید ۴۲ به 999\n");
    {
        int rc = bt_insert(t, 42, 999);

        if (rc == 1) {
            updated++;
        }
        printf("    کد بازگشتی: %d %s\n", rc, rc == 1 ? "(کلید موجود بود → به‌روزرسانی)" : "(کلید تازه)");
        printf("    کلیدها پس از به‌روزرسانی: %zu (نباید زیاد شود)\n",
               (bt_stats(t, &st), st.keys));
    }
    printf("    مقدار فعلی: %lld\n", bt_get(t, 42, &v) == 1 ? v : -1);

    printf("\n[۵] پیمایش بازهٔ [50, 60]\n");
    {
        int    n = 0;
        size_t c = bt_scan(t, 50, 60, print_pair, &n);

        printf("    کلیدهای بازه: %zu\n", c);
    }

    printf("\n[۶] پیمایش کل درخت و بررسی ترتیب صعودی\n");
    {
        OrderCheck oc = { 0, -1, 1, 0, 0 };
        size_t     c  = bt_scan(t, -100000, 100000, check_order, &oc);

        printf("    کلیدهای پیمایش‌شده: %zu | مرتب صعودی: %s | اولین %d، آخرین %d\n",
               c, oc.ordered ? "بله" : "نه", oc.first, oc.last);
    }

    bt_stats(t, &st);
    printf("\n[۷] آمار نهایی\n");
    printf("    صفحه‌ها: %u | کلیدها: %zu | ارتفاع: %u | حجم فایل: %lu بایت\n",
           st.pages, st.keys, st.height, st.bytes);
    printf("    میانگین کلید در هر صفحه: %.1f\n",
           st.pages > 1 ? (double)st.keys / (double)(st.pages - 1) : 0.0);

    bt_close(t);
    printf("\n[۸] بستن و باز کردن دوباره (پایداری روی دیسک)\n");
    t = bt_open("btree.db");
    if (t == NULL) {
        printf("باز کردن دوباره شکست خورد\n");
        return EXIT_FAILURE;
    }
    printf("    key=42 → %lld (باید 999 باشد)\n", bt_get(t, 42, &v) == 1 ? v : -1);
    printf("    key=7  → %lld\n", bt_get(t, 7, &v) == 1 ? v : -1);
    bt_stats(t, &st);
    printf("    ارتفاع پس از بازگشایی: %u | کلیدها: %zu\n", st.height, st.keys);
    bt_close(t);

    printf("\n=== پایان: %d درج، %d خواندن موفق، %d غایب درست ===\n",
           inserted, found, missing);
    return EXIT_SUCCESS;
}
