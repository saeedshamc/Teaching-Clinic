#ifndef REGEX_H
#define REGEX_H

#include <stddef.h>

#define RE_OK       0
#define RE_ERR      -1

typedef struct {
    const char *pattern;
    char        err[96];
    int         ok;
} Regex;

/* نحو پشتیبانی‌شده: . [] [^] * + ? ^ $ \\escape */
int re_compile(Regex *re, const char *pattern);

/* تطبیق کامل رشته با الگو (همهٔ رشته باید مصرف شود). ۱/۰ */
int re_match(const Regex *re, const char *text);

/* اولین جای تطبیق (نه لزوماً کامل). ۱ اگر پیدا شد و start/len پر می‌شود. */
int re_search(const Regex *re, const char *text, size_t *start, size_t *len);

#endif /* REGEX_H */
