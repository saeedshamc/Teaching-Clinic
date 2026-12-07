#include "kv.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define KV_BUCKETS 64
#define KV_MAGIC   "KV01"

typedef struct Entry {
    char          *key;
    char          *value;
    size_t         seq;      /* ترتیب درج، برای پیمایش قطعی */
    struct Entry  *next;     /* زنجیرهٔ برخورد */
    int            deleted;
} Entry;

struct KVStore {
    FILE      *log;
    char      *path;
    Entry     *buckets[KV_BUCKETS];
    size_t     next_seq;
    size_t     records;
    size_t     live;
    size_t     bytes;
    size_t     compacted;
};

/* ---------- کمکی ------------------------------------------------------- */

static unsigned long hash_key(const char *s)
{
    unsigned long h = 5381u;

    while (*s != '\0') {
        h = h * 33u + (unsigned char)*s;
        s++;
    }
    return h % KV_BUCKETS;
}

static Entry *find_entry(KVStore *st, const char *key)
{
    Entry *e = st->buckets[hash_key(key)];

    while (e != NULL) {
        if (!e->deleted && strcmp(e->key, key) == 0) {
            return e;
        }
        e = e->next;
    }
    return NULL;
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

static unsigned long checksum(const char *data, size_t len)
{
    unsigned long h = 2166136261u;

    for (size_t i = 0; i < len; i++) {
        h ^= (unsigned char)data[i];
        h *= 16777619u;
    }
    return h;
}

static void file_size(KVStore *st)
{
    long size;

    if (fseek(st->log, 0, SEEK_END) == 0) {
        size = ftell(st->log);
        st->bytes = (size > 0) ? (size_t)size : 0;
    }
}

/* ---------- نوشتن رکورد ------------------------------------------------ */

static int write_record(KVStore *st, char op, const char *key, const char *value)
{
    unsigned int klen = (unsigned int)strlen(key);
    unsigned int vlen = (unsigned int)strlen(value);
    unsigned long sum;

    fwrite(&klen, sizeof klen, 1, st->log);
    fwrite(&vlen, sizeof vlen, 1, st->log);
    fwrite(&op, 1, 1, st->log);
    fwrite(key, 1, klen, st->log);
    fwrite(value, 1, vlen, st->log);
    sum = checksum(key, klen) ^ checksum(value, vlen) ^ (unsigned long)(unsigned char)op;
    fwrite(&sum, sizeof sum, 1, st->log);
    if (fflush(st->log) != 0) {
        return -1;
    }
    st->records++;
    file_size(st);
    return 0;
}

/* ---------- بازپخش فایل ------------------------------------------------ */

static int replay(KVStore *st)
{
    char magic[5] = { 0 };
    unsigned int klen, vlen;
    char op;

    if (fread(magic, 1, 4, st->log) != 4) {
        /* فایل تازه: سرصفحه را می‌نویسیم */
        fwrite(KV_MAGIC, 1, 4, st->log);
        fflush(st->log);
        file_size(st);
        return 0;
    }
    if (memcmp(magic, KV_MAGIC, 4) != 0) {
        return -1;
    }
    for (;;) {
        char         *key;
        char         *value;
        unsigned long sum, want;

        if (fread(&klen, sizeof klen, 1, st->log) != 1) {
            break;
        }
        if (fread(&vlen, sizeof vlen, 1, st->log) != 1) {
            break;
        }
        if (fread(&op, 1, 1, st->log) != 1) {
            break;
        }
        if (klen == 0 || klen > 4096 || vlen > (1u << 20)) {
            break;  /* رکورد خراب: بقیهٔ فایل نادیده گرفته می‌شود */
        }
        key = (char *)malloc(klen + 1);
        value = (char *)malloc((size_t)vlen + 1);
        if (key == NULL || value == NULL) {
            free(key);
            free(value);
            return -1;
        }
        if (fread(key, 1, klen, st->log) != klen ||
            fread(value, 1, vlen, st->log) != vlen ||
            fread(&sum, sizeof sum, 1, st->log) != 1) {
            free(key);
            free(value);
            break;
        }
        key[klen]     = '\0';
        value[vlen]   = '\0';
        want = checksum(key, klen) ^ checksum(value, vlen) ^ (unsigned long)(unsigned char)op;
        if (sum != want) {
            free(key);
            free(value);
            break;
        }
        if (op == 'S') {
            Entry *e = find_entry(st, key);

            if (e != NULL) {
                char *nv = dup_str(value);

                if (nv == NULL) {
                    free(key);
                    free(value);
                    return -1;
                }
                free(e->value);
                e->value = nv;
            } else {
                Entry *ne = (Entry *)malloc(sizeof *ne);

                if (ne == NULL) {
                    free(key);
                    free(value);
                    return -1;
                }
                ne->key     = key;
                ne->value   = value;
                ne->seq     = st->next_seq++;
                ne->deleted = 0;
                ne->next    = st->buckets[hash_key(key)];
                st->buckets[hash_key(key)] = ne;
                st->live++;
                key   = NULL;
                value = NULL;
            }
        } else if (op == 'D') {
            Entry *e = find_entry(st, key);

            if (e != NULL) {
                e->deleted = 1;
                st->live--;
            }
        }
        free(key);
        free(value);
        st->records++;
    }
    clearerr(st->log);
    file_size(st);
    return 0;
}

/* ---------- رابط عمومی -------------------------------------------------- */

KVStore *kv_open(const char *path)
{
    KVStore *st = (KVStore *)calloc(1, sizeof *st);

    if (st == NULL) {
        return NULL;
    }
    st->path = dup_str(path);
    st->log  = fopen(path, "r+b");
    if (st->log == NULL) {
        st->log = fopen(path, "w+b");
    }
    if (st->path == NULL || st->log == NULL) {
        kv_close(st);
        return NULL;
    }
    if (replay(st) != 0) {
        kv_close(st);
        return NULL;
    }
    return st;
}

void kv_close(KVStore *store)
{
    if (store == NULL) {
        return;
    }
    for (int i = 0; i < KV_BUCKETS; i++) {
        Entry *e = store->buckets[i];

        while (e != NULL) {
            Entry *next = e->next;

            free(e->key);
            free(e->value);
            free(e);
            e = next;
        }
    }
    if (store->log != NULL) {
        fclose(store->log);
    }
    free(store->path);
    free(store);
}

int kv_set(KVStore *store, const char *key, const char *value)
{
    Entry *e;

    if (store == NULL || key == NULL || value == NULL) {
        return -1;
    }
    e = find_entry(store, key);
    if (write_record(store, 'S', key, value) != 0) {
        return -1;
    }
    if (e != NULL) {
        char *nv = dup_str(value);

        if (nv == NULL) {
            return -1;
        }
        free(e->value);
        e->value = nv;
        return 0;
    }
    {
        Entry *ne = (Entry *)malloc(sizeof *ne);

        if (ne == NULL) {
            return -1;
        }
        ne->key   = dup_str(key);
        ne->value = dup_str(value);
        if (ne->key == NULL || ne->value == NULL) {
            free(ne->key);
            free(ne->value);
            free(ne);
            return -1;
        }
        ne->seq     = store->next_seq++;
        ne->deleted = 0;
        ne->next    = store->buckets[hash_key(key)];
        store->buckets[hash_key(key)] = ne;
        store->live++;
    }
    return 0;
}

int kv_del(KVStore *store, const char *key)
{
    Entry *e;

    if (store == NULL || key == NULL) {
        return -1;
    }
    e = find_entry(store, key);
    if (e == NULL) {
        return 0;
    }
    if (write_record(store, 'D', key, "") != 0) {
        return -1;
    }
    e->deleted = 1;
    store->live--;
    return 1;
}

const char *kv_get(KVStore *store, const char *key)
{
    Entry *e;

    if (store == NULL || key == NULL) {
        return NULL;
    }
    e = find_entry(store, key);
    return (e != NULL) ? e->value : NULL;
}

static int cmp_seq(const void *a, const void *b)
{
    const Entry *ea = *(const Entry *const *)a;
    const Entry *eb = *(const Entry *const *)b;

    return (ea->seq > eb->seq) - (ea->seq < eb->seq);
}

void kv_visit(KVStore *store, KVVisit fn, void *ctx)
{
    Entry **list;
    size_t  n = 0;

    if (store == NULL || fn == NULL) {
        return;
    }
    list = (Entry **)malloc(sizeof(Entry *) * (store->live + 1));
    if (list == NULL) {
        return;
    }
    for (int i = 0; i < KV_BUCKETS; i++) {
        for (Entry *e = store->buckets[i]; e != NULL; e = e->next) {
            if (!e->deleted) {
                list[n++] = e;
            }
        }
    }
    qsort(list, n, sizeof list[0], cmp_seq);
    for (size_t i = 0; i < n; i++) {
        fn(list[i]->key, list[i]->value, ctx);
    }
    free(list);
}

size_t kv_compact(KVStore *store)
{
    char   tmp[512];
    FILE  *out;
    Entry *list[4096];
    size_t n = 0;

    if (store == NULL) {
        return 0;
    }
    (void)snprintf(tmp, sizeof tmp, "%s.tmp", store->path);
    out = fopen(tmp, "wb");
    if (out == NULL) {
        return 0;
    }
    fwrite(KV_MAGIC, 1, 4, out);
    for (int i = 0; i < KV_BUCKETS; i++) {
        for (Entry *e = store->buckets[i]; e != NULL; e = e->next) {
            if (!e->deleted && n < sizeof list / sizeof list[0]) {
                list[n++] = e;
            }
        }
    }
    qsort(list, n, sizeof list[0], cmp_seq);
    for (size_t i = 0; i < n; i++) {
        unsigned int  klen = (unsigned int)strlen(list[i]->key);
        unsigned int  vlen = (unsigned int)strlen(list[i]->value);
        unsigned long sum  = checksum(list[i]->key, klen)
                           ^ checksum(list[i]->value, vlen)
                           ^ (unsigned long)'S';

        fwrite(&klen, sizeof klen, 1, out);
        fwrite(&vlen, sizeof vlen, 1, out);
        fwrite("S", 1, 1, out);
        fwrite(list[i]->key, 1, klen, out);
        fwrite(list[i]->value, 1, vlen, out);
        fwrite(&sum, sizeof sum, 1, out);
    }
    fclose(out);
    fclose(store->log);
    if (rename(tmp, store->path) != 0) {
        store->log = fopen(store->path, "r+b");
        remove(tmp);
        return 0;
    }
    store->log = fopen(store->path, "r+b");
    store->records = n;
    store->compacted++;
    file_size(store);
    return store->bytes;
}

void kv_stats(KVStore *store, KVStats *out)
{
    if (store == NULL || out == NULL) {
        return;
    }
    out->records   = store->records;
    out->live_keys = store->live;
    out->bytes     = store->bytes;
    out->compacted = store->compacted;
}
