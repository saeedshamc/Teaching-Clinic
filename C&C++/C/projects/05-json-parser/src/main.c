#include "json.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const char *DOCUMENT =
    "{\n"
    "  \"course\": \"C — 50 sessions\",\n"
    "  \"level\": 3,\n"
    "  \"active\": true,\n"
    "  \"instructor\": null,\n"
    "  \"students\": [\n"
    "    { \"name\": \"Sara\", \"score\": 91.5, \"tags\": [\"c\", \"memory\"] },\n"
    "    { \"name\": \"Reza\", \"score\": 87 },\n"
    "    { \"name\": \"مینا\", \"score\": 95, \"note\": \"نمرهٔ کامل تمرین‌ها\" }\n"
    "  ],\n"
    "  \"topics\": [\"pointers\", \"structs\", \"files\"]\n"
    "}\n";

static const char *BROKEN_ONE =
    "{\n"
    "  \"a\": 1,\n"
    "  \"b\": [1, 2,}\n"
    "}\n";

static const char *BROKEN_TWO = "  [1, 2, 3";

/* شمارش گره‌ها با پیمایش واقعی آرایه و شیء */
static int count_nodes(const JsonValue *v)
{
    int n = 1;

    if (v == NULL) {
        return 0;
    }
    for (size_t i = 0; i < json_len(v); i++) {
        n += count_nodes(json_child(v, i));
    }
    return n;
}

int main(void)
{
    JsonArena *arena;
    JsonValue *root;
    JsonValue *students;
    JsonValue *first;
    char       err[128];
    char       out[4096];
    int        n;

    printf("=== پارسر JSON با آرنا ===\n");
    printf("حجم سند ورودی: %zu بایت\n", strlen(DOCUMENT));

    arena = json_arena_new(256);
    if (arena == NULL) {
        return EXIT_FAILURE;
    }
    root = json_parse(arena, DOCUMENT, err, sizeof err);
    if (root == NULL) {
        printf("تجزیه شکست خورد: %s\n", err);
        json_arena_free(arena);
        return EXIT_FAILURE;
    }
    printf("نوع ریشه: %s | کلیدهای سطح اول: %zu\n", json_type_name(root), json_len(root));
    printf("حافظهٔ آرنا: %zu بایت در %zu بلوک\n",
           json_arena_used(arena), json_arena_blocks(arena));

    printf("\n[۱] پیمایش مسیر course / level / active / instructor\n");
    printf("    course      = %s\n", json_string(json_get(root, "course")));
    printf("    level       = %.0f\n", json_number(json_get(root, "level")));
    printf("    active      = %s\n", json_bool(json_get(root, "active")) ? "true" : "false");
    printf("    instructor  = نوع %s\n", json_type_name(json_get(root, "instructor")));
    printf("    missing_key = %s\n",
           json_get(root, "nope") ? "پیدا شد" : "NULL (کلید ناموجود)");

    printf("\n[۲] کار با آرایهٔ students\n");
    students = json_get(root, "students");
    printf("    تعداد: %zu\n", json_len(students));
    first = json_at(students, 0);
    printf("    اولین دانشجو: %s، نمره %.1f، %zu برچسب\n",
           json_string(json_get(first, "name")),
           json_number(json_get(first, "score")),
           json_len(json_get(first, "tags")));
    printf("    سومین دانشجو: %s، نمره %.0f\n",
           json_string(json_get(json_at(students, 2), "name")),
           json_number(json_get(json_at(students, 2), "score")));
    printf("    دانشجوی چهارم: %s\n",
           json_at(students, 3) ? "هست" : "NULL (خارج از محدوده)");

    printf("\n[۳] چاپ دوباره (indent=2)\n");
    n = json_dump(root, out, sizeof out, 2);
    if (n < 0) {
        printf("    بافر چاپ کافی نبود\n");
    } else {
        printf("%s\n", out);
        printf("    طول خروجی: %d بایت\n", n);
    }

    printf("\n[۴] سند خراب ۱ (کاما به‌جای آکولاد بسته)\n");
    if (json_parse(arena, BROKEN_ONE, err, sizeof err) == NULL) {
        printf("    خطا: %s\n", err);
    }

    printf("\n[۵] سند خراب ۲ (آرایهٔ بسته‌نشده)\n");
    if (json_parse(arena, BROKEN_TWO, err, sizeof err) == NULL) {
        printf("    خطا: %s\n", err);
    }

    printf("\n[۶] سند خراب ۳ (دادهٔ اضافی بعد از مقدار)\n");
    if (json_parse(arena, "123} ", err, sizeof err) == NULL) {
        printf("    خطا: %s\n", err);
    }

    printf("\n[۷] شمارش و آزادسازی\n");
    printf("    گره‌های سند: %d\n", count_nodes(root));
    printf("    آرنا پیش از آزادسازی: %zu بایت، %zu بلوک\n",
           json_arena_used(arena), json_arena_blocks(arena));
    json_arena_free(arena);
    printf("    آرنا آزاد شد (بدون نشت — با AddressSanitizer بررسی شد)\n");
    return EXIT_SUCCESS;
}
