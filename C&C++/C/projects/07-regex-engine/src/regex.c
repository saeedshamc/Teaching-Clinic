#include "regex.h"

#include <stdio.h>
#include <string.h>

/* طول یک «عنصر» الگو: یک کاراکتر، یک کلاس [...]، یا یک فرار \x */
static size_t elem_len(const char *p)
{
    if (p[0] == '\\' && p[1] != '\0') {
        return 2;
    }
    if (p[0] == '[') {
        const char *q = p + 1;

        if (*q == '^') {
            q++;
        }
        if (*q == ']') {
            q++;  /* ] در ابتدای کلاس، کاراکتر معمولی است */
        }
        while (*q != '\0' && *q != ']') {
            q++;
        }
        return (size_t)(q - p) + (*q == ']' ? 1u : 0u);
    }
    return 1;
}

static int match_one(const char *p, char c)
{
    if (p[0] == '\\' && p[1] != '\0') {
        return p[1] == c;
    }
    if (p[0] == '.') {
        return 1;
    }
    if (p[0] == '[') {
        const char *q = p + 1;
        int         neg = 0;
        int         found = 0;

        if (*q == '^') {
            neg = 1;
            q++;
        }
        if (*q == ']') {
            found = (c == ']');
            q++;
        }
        while (*q != '\0' && *q != ']') {
            if (q[1] == '-' && q[2] != '\0' && q[2] != ']') {
                if (c >= q[0] && c <= q[2]) {
                    found = 1;
                }
                q += 3;
            } else {
                if (c == q[0]) {
                    found = 1;
                }
                q++;
            }
        }
        return neg ? !found : found;
    }
    return p[0] == c;
}

/* طول بخشی از t که با p مطابقت دارد؛ -1 اگر مطابقت نداشته باشد.
 * عقب‌گرد کامل: برای * و + از بیشترین تعداد شروع می‌کند و کم می‌کند. */
static int match_here(const char *p, const char *t)
{
    size_t el;
    int    r;

    if (p[0] == '\0') {
        return 0;
    }
    if (p[0] == '$' && p[1] == '\0') {
        return (t[0] == '\0') ? 0 : -1;
    }
    el = elem_len(p);
    if (p[el] == '*') {
        size_t max = 0;
        size_t k;

        while (t[max] != '\0' && match_one(p, t[max])) {
            max++;
        }
        for (k = max + 1; k-- > 0;) {
            r = match_here(p + el + 1, t + k);
            if (r >= 0) {
                return (int)k + r;
            }
        }
        return -1;
    }
    if (p[el] == '+') {
        size_t max = 0;
        size_t k;

        while (t[max] != '\0' && match_one(p, t[max])) {
            max++;
        }
        for (k = max + 1; k-- > 1;) {
            r = match_here(p + el + 1, t + k);
            if (r >= 0) {
                return (int)k + r;
            }
        }
        return -1;
    }
    if (p[el] == '?') {
        if (t[0] != '\0' && match_one(p, t[0])) {
            r = match_here(p + el + 1, t + 1);
            if (r >= 0) {
                return 1 + r;
            }
        }
        return match_here(p + el + 1, t);
    }
    if (t[0] != '\0' && match_one(p, t[0])) {
        r = match_here(p + el, t + 1);
        return (r < 0) ? -1 : 1 + r;
    }
    return -1;
}

int re_compile(Regex *re, const char *pattern)
{
    const char *p;

    if (re == NULL || pattern == NULL) {
        return RE_ERR;
    }
    re->pattern = pattern;
    re->ok      = 0;
    re->err[0]  = '\0';
    for (p = pattern; *p != '\0'; p++) {
        if (*p == '\\') {
            if (p[1] == '\0') {
                (void)snprintf(re->err, sizeof re->err, "فرار ناقص در انتهای الگو");
                return RE_ERR;
            }
            p++;
            continue;
        }
        if (*p == '[') {
            const char *q = p + 1;

            if (*q == '^') {
                q++;
            }
            if (*q == ']') {
                q++;
            }
            while (*q != '\0' && *q != ']') {
                q++;
            }
            if (*q != ']') {
                (void)snprintf(re->err, sizeof re->err,
                               "کلاس کاراکتر در ستون %d بسته نشده است",
                               (int)(p - pattern) + 1);
                return RE_ERR;
            }
            p = q;
        }
    }
    re->ok = 1;
    return RE_OK;
}

int re_match(const Regex *re, const char *text)
{
    const char *p;
    int         r;

    if (re == NULL || !re->ok || text == NULL) {
        return 0;
    }
    p = re->pattern;
    if (p[0] == '^') {
        p++;
    }
    r = match_here(p, text);
    return (r >= 0 && (size_t)r == strlen(text)) ? 1 : 0;
}

int re_search(const Regex *re, const char *text, size_t *start, size_t *len)
{
    const char *p;
    int         anchored;

    if (re == NULL || !re->ok || text == NULL) {
        return 0;
    }
    p        = re->pattern;
    anchored = (p[0] == '^');
    if (anchored) {
        p++;
    }
    for (size_t i = 0;; i++) {
        int r = match_here(p, text + i);

        if (r >= 0) {
            if (start != NULL) {
                *start = i;
            }
            if (len != NULL) {
                *len = (size_t)r;
            }
            return 1;
        }
        if (anchored || text[i] == '\0') {
            break;
        }
    }
    return 0;
}
