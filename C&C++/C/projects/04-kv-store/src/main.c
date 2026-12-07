#include "kv.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static void print_pair(const char *key, const char *value, void *ctx)
{
    int *n = (int *)ctx;

    (*n)++;
    printf("  %d. %-10s = %s\n", *n, key, value);
}

int main(void)
{
    const char *path = "store.kv";
    KVStore    *st;
    KVStats     stats;

    printf("=== مخزن کلید/مقدار با لاگ فقط-افزودنی ===\n");
    st = kv_open(path);
    if (st == NULL) {
        printf("باز کردن مخزن شکست خورد\n");
        return EXIT_FAILURE;
    }
    kv_stats(st, &stats);
    printf("پس از باز شدن: %zu کلید زنده، %zu بایت\n", stats.live_keys, stats.bytes);

    printf("\n[۱] درج شش کلید\n");
    (void)kv_set(st, "student", "Sara Ahmadi");
    (void)kv_set(st, "course", "C — 50 sessions");
    (void)kv_set(st, "level", "intermediate");
    (void)kv_set(st, "score", "91");
    (void)kv_set(st, "city", "Tehran");
    (void)kv_set(st, "status", "active");
    kv_stats(st, &stats);
    printf("    کلید زنده: %zu | حجم فایل: %zu بایت\n", stats.live_keys, stats.bytes);

    printf("\n[۲] بازنویسی «score» از 91 به 97\n");
    (void)kv_set(st, "score", "97");
    kv_stats(st, &stats);
    printf("    کلید زنده: %zu (بدون افزایش) | حجم فایل: %zu بایت\n",
           stats.live_keys, stats.bytes);

    printf("\n[۳] حذف «city»\n");
    (void)kv_del(st, "city");
    kv_stats(st, &stats);
    printf("    کلید زنده: %zu | حجم فایل: %zu بایت\n", stats.live_keys, stats.bytes);

    printf("\n[۴] خواندن مستقیم\n");
    printf("    score = %s\n", kv_get(st, "score"));
    printf("    student = %s\n", kv_get(st, "student"));
    printf("    city = %s\n", kv_get(st, "city") ? kv_get(st, "city") : "(حذف شده)");

    printf("\n[۵] پیمایش کلیدهای زنده به ترتیب درج\n");
    {
        int n = 0;
        kv_visit(st, print_pair, &n);
    }
    printf("    حجم پیش از فشرده‌سازی: %zu بایت (%zu رکورد)\n",
           stats.bytes, stats.records);

    printf("\n[۶] فشرده‌سازی\n");
    (void)kv_compact(st);
    kv_stats(st, &stats);
    printf("    حجم پس از فشرده‌سازی: %zu بایت | رکوردهای باقی‌مانده: %zu\n",
           stats.bytes, stats.records);

    kv_close(st);

    printf("\n[۷] باز کردن دوبارهٔ مخزن (بازپخش لاگ از دیسک)\n");
    st = kv_open(path);
    if (st == NULL) {
        printf("باز کردن دوباره شکست خورد\n");
        return EXIT_FAILURE;
    }
    kv_stats(st, &stats);
    printf("    کلید زنده پس از بازپخش: %zu | حجم: %zu بایت\n",
           stats.live_keys, stats.bytes);
    printf("    score = %s | city = %s\n",
           kv_get(st, "score"),
           kv_get(st, "city") ? "بازگشته" : "(نیست)");

    printf("\n[۸] درج پس از بازپخش\n");
    (void)kv_set(st, "status", "archived");
    printf("    status = %s\n", kv_get(st, "status"));

    kv_close(st);
    printf("\n=== پایان ===\n");
    return EXIT_SUCCESS;
}
