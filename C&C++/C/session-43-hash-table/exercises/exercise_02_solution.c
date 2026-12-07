/*
 * راه‌حل تمرین ۲ — شمارش تکرار کلمات
 * برای سادگی از آرایهٔ ثابت کلمات و جدول هش کوچک استفاده شده است.
 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BUCKETS 16

struct Word {
    char text[16];
    int count;
    struct Word *next;
};

static unsigned int hash_word(const char *word) {
    unsigned int hash = 5381;
    for (const char *p = word; *p != '\0'; p++) {
        hash = hash * 33u + (unsigned char)*p;
    }
    return hash % BUCKETS;
}

static void add_word(struct Word **table, const char *word) {
    unsigned int index = hash_word(word);
    for (struct Word *w = table[index]; w != NULL; w = w->next) {
        if (strcmp(w->text, word) == 0) {
            w->count++;
            return;
        }
    }
    struct Word *entry = calloc(1, sizeof *entry);
    if (entry == NULL) {
        return;
    }
    snprintf(entry->text, sizeof entry->text, "%s", word);
    entry->count = 1;
    entry->next = table[index];
    table[index] = entry;
}

int main(void) {
    const char *sentence = "the quick brown fox jumps over the lazy dog the end";
    struct Word *table[BUCKETS] = {NULL};
    char buffer[16];

    const char *p = sentence;
    while (sscanf(p, "%15s", buffer) == 1) {
        add_word(table, buffer);
        p += strlen(buffer);
        while (*p == ' ') {
            p++;
        }
    }

    for (unsigned int i = 0; i < BUCKETS; i++) {
        for (struct Word *w = table[i]; w != NULL; w = w->next) {
            printf("%-6s %d\n", w->text, w->count);
        }
    }
    return 0;
}
