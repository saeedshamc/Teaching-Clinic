#include "darray.h"
#include "hashmap.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ---------- چارچوب آزمون کوچک ----------------------------------------- */

static int checks_run = 0;
static int checks_passed = 0;

#define CHECK(cond, label)                                                   \
    do {                                                                     \
        checks_run++;                                                        \
        if (cond) {                                                          \
            checks_passed++;                                                 \
            printf("  [قبول] %s\n", label);                                   \
        } else {                                                             \
            printf("  [رد]   %s\n", label);                                   \
        }                                                                    \
    } while (0)

/* ---------- انواع نمونه ------------------------------------------------- */

typedef struct {
    char name[16];
    int  age;
} Person;

static int cmp_int_desc(const void *a, const void *b)
{
    int x = *(const int *)a;
    int y = *(const int *)b;

    return (y > x) - (y < x);
}

static int cmp_person_age(const void *a, const void *b)
{
    const Person *pa = (const Person *)a;
    const Person *pb = (const Person *)b;

    return (pa->age > pb->age) - (pa->age < pb->age);
}

typedef struct {
    const char *word;
    int         count;
} WordCount;

static int cmp_count_desc(const void *a, const void *b)
{
    const WordCount *wa = (const WordCount *)a;
    const WordCount *wb = (const WordCount *)b;

    if (wa->count != wb->count) {
        return (wb->count > wa->count) - (wb->count < wa->count);
    }
    return strcmp(wa->word, wb->word);
}

/* ---------- شمارش کلمات -------------------------------------------------- */

static void count_word(const char *key, void *value, void *ctx)
{
    DArray *out = (DArray *)ctx;
    WordCount wc;

    (void)key;
    wc.word  = key;
    wc.count = *(int *)value;
    (void)darray_push(out, &wc);
}

static void free_count(const char *key, void *value, void *ctx)
{
    (void)key;
    (void)ctx;
    free(value);
}

int main(void)
{
    DArray  ints;
    DArray  people;
    HashMap *map;
    int     i;

    printf("=== کانتینرهای جنریک در C ===\n\n");

    /* ---------- آرایهٔ پویا از int ---------- */
    printf("[۱] آرایهٔ پویا از int\n");
    if (darray_init(&ints, sizeof(int)) != 0) {
        return EXIT_FAILURE;
    }
    for (i = 0; i < 7; i++) {
        int v = (i * 37 + 11) % 50;

        (void)darray_push(&ints, &v);
    }
    printf("    تعداد: %zu | ظرفیت: %zu\n", darray_len(&ints), darray_capacity(&ints));
    printf("    پیش از مرتب‌سازی:");
    for (size_t k = 0; k < darray_len(&ints); k++) {
        printf(" %d", *(int *)darray_at(&ints, k));
    }
    printf("\n");
    darray_sort(&ints, cmp_int_desc);
    printf("    نزولی:");
    for (size_t k = 0; k < darray_len(&ints); k++) {
        printf(" %d", *(int *)darray_at(&ints, k));
    }
    printf("\n");

    /* ---------- آرایهٔ پویا از struct ---------- */
    printf("\n[۲] آرایهٔ پویا از struct Person\n");
    if (darray_init(&people, sizeof(Person)) != 0) {
        return EXIT_FAILURE;
    }
    {
        const Person seed[] = {
            { "Sara", 24 }, { "Reza", 31 }, { "Mina", 19 }, { "Ali", 27 }
        };

        for (size_t k = 0; k < sizeof seed / sizeof seed[0]; k++) {
            (void)darray_push(&people, &seed[k]);
        }
    }
    darray_sort(&people, cmp_person_age);
    for (size_t k = 0; k < darray_len(&people); k++) {
        Person *p = (Person *)darray_at(&people, k);

        printf("    %-6s %d\n", p->name, p->age);
    }

    /* ---------- جدول هش ---------- */
    printf("\n[۳] جدول هش: شمارش کلمات\n");
    map = hm_new(8);
    if (map == NULL) {
        return EXIT_FAILURE;
    }
    {
        const char *text =
            "حافظه حافظه اشاره‌گر حافظه کد کد تابع ساختار حافظه تابع اشاره‌گر";

        char   word[64];
        size_t n;
        size_t start = 0;
        size_t len   = strlen(text);

        while (start < len) {
            size_t end = start;

            while (end < len && text[end] != ' ') {
                end++;
            }
            n = end - start;
            if (n > 0 && n < sizeof word) {
                memcpy(word, text + start, n);
                word[n] = '\0';
                {
                    int *slot = (int *)hm_get(map, word);

                    if (slot == NULL) {
                        int *fresh = (int *)calloc(1, sizeof *fresh);

                        if (fresh == NULL) {
                            return EXIT_FAILURE;
                        }
                        *fresh = 1;
                        (void)hm_put(map, word, fresh, NULL);
                    } else {
                        (*slot)++;
                    }
                }
            }
            start = end + 1;
        }
    }
    printf("    کلمات یکتا: %zu | سطل‌ها: %zu\n", hm_size(map), hm_buckets(map));

    {
        DArray sorted;
        int    sum = 0;

        if (darray_init(&sorted, sizeof(WordCount)) != 0) {
            return EXIT_FAILURE;
        }
        hm_visit(map, count_word, &sorted);
        darray_sort(&sorted, cmp_count_desc);
        for (size_t k = 0; k < darray_len(&sorted); k++) {
            WordCount *wc = (WordCount *)darray_at(&sorted, k);

            printf("    %-12s %d\n", wc->word, wc->count);
            sum += wc->count;
        }
        printf("    مجموع شمارش‌ها: %d کلمه\n", sum);
        darray_free(&sorted);
    }

    /* ---------- بررسی‌های واحد ---------- */
    printf("\n[۴] بررسی‌های واحد\n");
    {
        int  a = 5, b = 9;
        int *pa = &a;
        int *pb = &b;
        void *old = NULL;

        CHECK(darray_len(&ints) == 7, "آرایه ۷ عنصر دارد");
        CHECK(*(int *)darray_at(&ints, 0) >= *(int *)darray_at(&ints, 6), "مرتب‌سازی نزولی درست است");
        CHECK(darray_at(&ints, 7) == NULL, "دسترسی خارج از محدوده NULL می‌دهد");
        CHECK(hm_size(map) == 5, "پنج کلمهٔ یکتا شمرده شد");
        CHECK(hm_put(map, "کلید", pa, &old) == 0, "درج کلید تازه مقدار ۰ برمی‌گرداند");
        CHECK(old == NULL, "مقدار قبلی برای کلید تازه NULL است");
        CHECK(hm_put(map, "کلید", pb, &old) == 1, "درج دوباره مقدار ۱ (به‌روزرسانی)");
        CHECK(old == pa, "مقدار قبلی درست برگشت");
        CHECK(hm_get(map, "کلید") == pb, "خواندن مقدار جدید");
        CHECK(hm_get(map, "ناموجود") == NULL, "کلید ناموجود NULL می‌دهد");
        CHECK(hm_del(map, "کلید", &old) == 1 && old == pb, "حذف مقدار قبلی را برمی‌گرداند");
        CHECK(hm_del(map, "کلید", NULL) == 0, "حذف دوباره ۰ برمی‌گرداند");
        CHECK(hm_size(map) == 5, "اندازه پس از حذف و درج یکسان است");
    }

    printf("\n=== نتیجه: %d از %d بررسی موفق ===\n", checks_passed, checks_run);

    darray_free(&ints);
    darray_free(&people);
    /* مقادیر شمارنده‌ها مال همین دمو هستند، پس قبل از آزادکردن جدول آزاد می‌شوند. */
    hm_visit(map, free_count, NULL);
    hm_free(map);
    printf("همهٔ حافظه آزاد شد.\n");
    return (checks_passed == checks_run) ? EXIT_SUCCESS : EXIT_FAILURE;
}
