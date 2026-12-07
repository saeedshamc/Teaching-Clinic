/*
 * راه‌حل تمرین ۱ — جدول هش با زنجیره‌سازی
 */
#include <stdio.h>
#include <stdlib.h>

#define BUCKETS 7

struct Entry {
    int key;
    int value;
    struct Entry *next;
};

static unsigned int hash_int(int key) {
    return (unsigned int)(key % BUCKETS);
}

static int put(struct Entry **table, int key, int value) {
    unsigned int index = hash_int(key);
    for (struct Entry *e = table[index]; e != NULL; e = e->next) {
        if (e->key == key) {
            e->value = value;
            return 1;
        }
    }
    struct Entry *entry = malloc(sizeof *entry);
    if (entry == NULL) {
        return 0;
    }
    entry->key = key;
    entry->value = value;
    entry->next = table[index];
    table[index] = entry;
    return 1;
}

static struct Entry *get(struct Entry **table, int key) {
    for (struct Entry *e = table[hash_int(key)]; e != NULL; e = e->next) {
        if (e->key == key) {
            return e;
        }
    }
    return NULL;
}

int main(void) {
    struct Entry *table[BUCKETS] = {NULL};
    int keys[5] = {10, 24, 17, 31, 3};

    for (int i = 0; i < 5; i++) {
        put(table, keys[i], keys[i] * 10);
    }

    struct Entry *found = get(table, 17);
    if (found != NULL) {
        printf("کلید 17 → مقدار %d (باکت %u)\n", found->value, hash_int(17));
    }
    printf("کلید 99 → %s\n", get(table, 99) != NULL ? "پیدا شد" : "پیدا نشد");
    return 0;
}
