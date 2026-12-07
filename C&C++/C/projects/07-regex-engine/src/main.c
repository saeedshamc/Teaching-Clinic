#include "regex.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

typedef struct {
    const char *pattern;
    const char *text;
    int         expected;
    const char *note;
} Case;

static const Case CASES[] = {
    { "abc",            "abc",                1, "تطبیق ساده" },
    { "abc",            "abcd",               0, "رشتهٔ بلندتر از الگو رد می‌شود" },
    { "a.c",            "abc",                1, "نقطه هر کاراکتری" },
    { "a.c",            "ac",                 0, "نقطه دقیقاً یک کاراکتر" },
    { "a*",             "aaa",                1, "ستاره صفر یا بیشتر" },
    { "a*",             "",                   1, "ستاره با صفر تکرار" },
    { "ab+c",           "abbbc",              1, "به‌علاوه یک یا بیشتر" },
    { "ab+c",           "ac",                 0, "به‌علاوه حداقل یک" },
    { "colou?r",        "color",              1, "سؤال صفر تکرار" },
    { "colou?r",        "colour",             1, "سؤال یک تکرار" },
    { "[0-9]+",         "2024",               1, "کلاس بازه‌ای" },
    { "[0-9]+",         "20a4",               0, "کلاس و رشتهٔ کامل" },
    { "[^0-9]+",        "hello",              1, "کلاس منفی" },
    { "[a-z]+@[a-z]+",  "user@mail",          1, "دو کلاس و کاراکتر ثابت" },
    { "^abc$",          "abc",                1, "لنگر شروع و پایان" },
    { "\\.",            ".",                  1, "فرار نقطه" },
    { "\\.",            "x",                  0, "فرار نقطه فقط نقطه" },
};

static const char *const LINES[] = {
    "int x = 42;",
    "printf(\"%d\\n\", x);",
    "no numbers here",
    "year 2024, month 07",
};

int main(void)
{
    Regex re;
    int   passed = 0;
    int   total  = 0;

    printf("=== موتور regex با عقب‌گرد ===\n");
    printf("تطبیق کامل: %zu الگو آزمایش می‌شود\n\n", sizeof CASES / sizeof CASES[0]);

    for (size_t i = 0; i < sizeof CASES / sizeof CASES[0]; i++) {
        int got;

        total++;
        if (re_compile(&re, CASES[i].pattern) != RE_OK) {
            printf("  [خطا] الگوی «%s»: %s\n", CASES[i].pattern, re.err);
            continue;
        }
        got = re_match(&re, CASES[i].text);
        if (got == CASES[i].expected) {
            passed++;
            printf("  [قبول] %-16s / %-14s → %d   (%s)\n",
                   CASES[i].pattern, CASES[i].text, got, CASES[i].note);
        } else {
            printf("  [رد]   %-16s / %-14s → %d (انتظار %d)\n",
                   CASES[i].pattern, CASES[i].text, got, CASES[i].expected);
        }
    }
    printf("\nنتیجهٔ الگوها: %d از %d\n", passed, total);

    printf("\n[۱] جست‌وجوی زیررشته\n");
    if (re_compile(&re, "[0-9]+") == RE_OK) {
        const char *text = "the answer is 42 and 7";
        size_t      start = 0, len = 0;
        size_t      from  = 0;

        while (from <= strlen(text) && re_search(&re, text + from, &start, &len)) {
            printf("    عدد «%.*s» در موقعیت %zu (در کل متن: %zu)\n",
                   (int)len, text + from + start, start, from + start);
            from += start + len;
        }
    }

    printf("\n[۲] grep کوچک روی چند خط\n");
    if (re_compile(&re, "[0-9]+") == RE_OK) {
        for (size_t i = 0; i < sizeof LINES / sizeof LINES[0]; i++) {
            size_t start = 0, len = 0;

            if (re_search(&re, LINES[i], &start, &len)) {
                printf("    %zu: %s   ← عدد «%.*s»\n",
                       i + 1, LINES[i], (int)len, LINES[i] + start);
            }
        }
    }

    printf("\n[۳] لنگر شروع\n");
    if (re_compile(&re, "^int") == RE_OK) {
        for (size_t i = 0; i < sizeof LINES / sizeof LINES[0]; i++) {
            printf("    خط %zu: %s\n", i + 1,
                   re_search(&re, LINES[i], NULL, NULL) ? "با int شروع می‌شود" : "—");
        }
    }

    printf("\n[۴] الگوهای نادرست\n");
    if (re_compile(&re, "[a-z") != RE_OK) {
        printf("    «[a-z» → %s\n", re.err);
    }
    if (re_compile(&re, "abc\\") != RE_OK) {
        printf("    «abc\\» → %s\n", re.err);
    }

    printf("\n=== نتیجه: %d از %d قبول ===\n", passed, total);
    return (passed == total) ? EXIT_SUCCESS : EXIT_FAILURE;
}
