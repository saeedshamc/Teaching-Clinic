#include "hashmap.h"

#include <stdlib.h>
#include <string.h>

typedef struct HMEntry {
    char           *key;
    void           *value;
    struct HMEntry *next;
} HMEntry;

struct HashMap {
    HMEntry **buckets;
    size_t    nbuckets;
    size_t    size;
};

static unsigned long hash_str(const char *s)
{
    unsigned long h = 5381u;

    while (*s != '\0') {
        h = h * 33u + (unsigned char)*s;
        s++;
    }
    return h;
}

static char *dup_str(const char *s)
{
    size_t n = strlen(s) + 1;
    char  *p = (char *)malloc(n);

    if (p != NULL) {
        memcpy(p, s, n);
    }
    return p;
}

HashMap *hm_new(size_t bucket_count)
{
    HashMap *m = (HashMap *)calloc(1, sizeof *m);

    if (m == NULL) {
        return NULL;
    }
    if (bucket_count < 4) {
        bucket_count = 4;
    }
    m->buckets = (HMEntry **)calloc(bucket_count, sizeof *m->buckets);
    if (m->buckets == NULL) {
        free(m);
        return NULL;
    }
    m->nbuckets = bucket_count;
    return m;
}

void hm_free(HashMap *map)
{
    if (map == NULL) {
        return;
    }
    for (size_t i = 0; i < map->nbuckets; i++) {
        HMEntry *e = map->buckets[i];

        while (e != NULL) {
            HMEntry *next = e->next;

            free(e->key);
            free(e);
            e = next;
        }
    }
    free(map->buckets);
    free(map);
}

static HMEntry *find_entry(const HashMap *map, const char *key)
{
    HMEntry *e = map->buckets[hash_str(key) % map->nbuckets];

    while (e != NULL) {
        if (strcmp(e->key, key) == 0) {
            return e;
        }
        e = e->next;
    }
    return NULL;
}

static int grow(HashMap *map)
{
    size_t    nb = map->nbuckets * 2;
    HMEntry **buckets = (HMEntry **)calloc(nb, sizeof *buckets);

    if (buckets == NULL) {
        return -1;
    }
    for (size_t i = 0; i < map->nbuckets; i++) {
        HMEntry *e = map->buckets[i];

        while (e != NULL) {
            HMEntry *next = e->next;
            size_t   idx  = hash_str(e->key) % nb;

            e->next      = buckets[idx];
            buckets[idx] = e;
            e = next;
        }
    }
    free(map->buckets);
    map->buckets = buckets;
    map->nbuckets = nb;
    return 0;
}

int hm_put(HashMap *map, const char *key, void *value, void **old)
{
    HMEntry *e;

    if (old != NULL) {
        *old = NULL;
    }
    if (map == NULL || key == NULL) {
        return -1;
    }
    e = find_entry(map, key);
    if (e != NULL) {
        if (old != NULL) {
            *old = e->value;
        }
        e->value = value;
        return 1;
    }
    if (map->size + 1 > map->nbuckets * 3 / 4) {
        if (grow(map) != 0) {
            return -1;
        }
    }
    {
        size_t   idx = hash_str(key) % map->nbuckets;
        HMEntry *ne  = (HMEntry *)malloc(sizeof *ne);

        if (ne == NULL) {
            return -1;
        }
        ne->key = dup_str(key);
        if (ne->key == NULL) {
            free(ne);
            return -1;
        }
        ne->value    = value;
        ne->next     = map->buckets[idx];
        map->buckets[idx] = ne;
        map->size++;
    }
    return 0;
}

void *hm_get(const HashMap *map, const char *key)
{
    HMEntry *e;

    if (map == NULL || key == NULL) {
        return NULL;
    }
    e = find_entry(map, key);
    return (e != NULL) ? e->value : NULL;
}

int hm_del(HashMap *map, const char *key, void **old)
{
    size_t   idx;
    HMEntry *e;
    HMEntry *prev = NULL;

    if (old != NULL) {
        *old = NULL;
    }
    if (map == NULL || key == NULL) {
        return -1;
    }
    idx = hash_str(key) % map->nbuckets;
    e   = map->buckets[idx];
    while (e != NULL && strcmp(e->key, key) != 0) {
        prev = e;
        e    = e->next;
    }
    if (e == NULL) {
        return 0;
    }
    if (prev == NULL) {
        map->buckets[idx] = e->next;
    } else {
        prev->next = e->next;
    }
    if (old != NULL) {
        *old = e->value;
    }
    free(e->key);
    free(e);
    map->size--;
    return 1;
}

size_t hm_size(const HashMap *map)
{
    return map ? map->size : 0;
}

size_t hm_buckets(const HashMap *map)
{
    return map ? map->nbuckets : 0;
}

void hm_visit(const HashMap *map, HMVisit fn, void *ctx)
{
    if (map == NULL || fn == NULL) {
        return;
    }
    for (size_t i = 0; i < map->nbuckets; i++) {
        for (HMEntry *e = map->buckets[i]; e != NULL; e = e->next) {
            fn(e->key, e->value, ctx);
        }
    }
}
