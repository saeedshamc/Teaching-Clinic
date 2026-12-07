#include "btree.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define BT_MAGIC 0x42545231u   /* "BTR1" */

typedef struct {
    unsigned short type;                  /* 0 = برگ، 1 = داخلی */
    unsigned short nkeys;
    int            keys[BT_MAXK + 1];     /* +1 برای وضعیت موقت پیش از تقسیم */
    long long      vals[BT_MAXK + 1];
    unsigned int   children[BT_MAXK + 2];
} Node;

typedef struct {
    unsigned int magic;
    unsigned int root;
    unsigned int npages;
} Header;

struct BTree {
    FILE   *fp;
    Header  hdr;
    char    err[96];
};

/* ---------- صفحه ------------------------------------------------------- */

static int read_page(BTree *t, unsigned int page, Node *n)
{
    long off = (long)page * (long)BT_PAGE;

    if (fseek(t->fp, off, SEEK_SET) != 0) {
        return -1;
    }
    if (fread(n, sizeof *n, 1, t->fp) != 1) {
        return -1;
    }
    return 0;
}

static int write_page(BTree *t, unsigned int page, const Node *n)
{
    long off = (long)page * (long)BT_PAGE;

    if (fseek(t->fp, off, SEEK_SET) != 0) {
        return -1;
    }
    if (fwrite(n, sizeof *n, 1, t->fp) != 1) {
        return -1;
    }
    return 0;
}

static int write_header(BTree *t)
{
    if (fseek(t->fp, 0L, SEEK_SET) != 0) {
        return -1;
    }
    return (fwrite(&t->hdr, sizeof t->hdr, 1, t->fp) == 1) ? 0 : -1;
}

static int alloc_page(BTree *t)
{
    return (int)t->hdr.npages++;
}

/* ---------- جست‌وجوی درون گره ------------------------------------------ */

/* نخستین اندیس i که keys[i] >= key */
static int lower_bound(const Node *n, int key)
{
    int i = 0;

    while (i < (int)n->nkeys && n->keys[i] < key) {
        i++;
    }
    return i;
}

/* نخستین اندیس i که keys[i] > key (برای انتخاب فرزند در گرهٔ داخلی) */
static int upper_bound(const Node *n, int key)
{
    int i = 0;

    while (i < (int)n->nkeys && n->keys[i] <= key) {
        i++;
    }
    return i;
}

/* درج (key, val, right) در موقعیت pos؛ برای برگ، right نادیده گرفته می‌شود. */
static void insert_at(Node *n, int pos, int key, long long val, unsigned int right)
{
    for (int i = (int)n->nkeys; i > pos; i--) {
        n->keys[i] = n->keys[i - 1];
        n->vals[i] = n->vals[i - 1];
    }
    if (n->type == 1) {
        for (int i = (int)n->nkeys + 1; i > pos + 1; i--) {
            n->children[i] = n->children[i - 1];
        }
        n->children[pos + 1] = right;
    }
    n->keys[pos] = key;
    n->vals[pos] = val;
    n->nkeys++;
}

/* گرهٔ سرریز‌شده را به دو نیم می‌کند: میانه بیرون می‌آید، نیم راست در صفحهٔ تازه.
 * خود گره (left) در حافظه و سپس روی دیسک به‌روز می‌شود. */
static int split_node(BTree *t, unsigned int page, Node *n,
                      int *up_key, long long *up_val, unsigned int *up_page)
{
    int          total = (int)n->nkeys;
    int          mid   = total / 2;
    Node         right;
    unsigned int right_page = (unsigned int)alloc_page(t);
    int          rn = 0;

    memset(&right, 0, sizeof right);
    right.type  = n->type;
    *up_key     = n->keys[mid];
    *up_val     = n->vals[mid];
    *up_page    = right_page;

    for (int i = mid + 1; i < total; i++) {
        right.keys[rn]  = n->keys[i];
        right.vals[rn]  = n->vals[i];
        if (n->type == 1) {
            right.children[rn] = n->children[i];
        }
        rn++;
    }
    if (n->type == 1) {
        right.children[rn] = n->children[total];
    }
    right.nkeys = (unsigned short)rn;
    n->nkeys    = (unsigned short)mid;

    if (write_page(t, page, n) != 0 || write_page(t, right_page, &right) != 0) {
        return -1;
    }
    return 0;
}

/* ---------- درج بازگشتی ------------------------------------------------ */

/* 0 = بدون تقسیم در این سطح، 1 = تقسیم شد (up_key/up_page پر شد)، -1 = خطا */
static int insert_rec(BTree *t, unsigned int page, int key, long long val,
                      int *up_key, long long *up_val, unsigned int *up_page)
{
    Node n;
    int  pos;

    if (read_page(t, page, &n) != 0) {
        return -1;
    }
    pos = lower_bound(&n, key);

    if (n.type == 0) {
        if (pos < (int)n.nkeys && n.keys[pos] == key) {
            n.vals[pos] = val;
            return (write_page(t, page, &n) == 0) ? 2 : -1;   /* 2 = به‌روزرسانی */
        }
        insert_at(&n, pos, key, val, 0);
        if (n.nkeys <= BT_MAXK) {
            return (write_page(t, page, &n) == 0) ? 0 : -1;
        }
        return (split_node(t, page, &n, up_key, up_val, up_page) == 0) ? 1 : -1;
    }

    {
        int          cpos = upper_bound(&n, key);
        int          rc;
        int          child_key = 0;
        long long    child_val = 0;
        unsigned int child_page = 0;

        rc = insert_rec(t, n.children[cpos], key, val, &child_key, &child_val, &child_page);
        if (rc < 0) {
            return -1;
        }
        if (rc == 0 || rc == 2) {
            return rc;
        }
        /* فرزند تقسیم شد: جداکننده را بالا بیاور */
        if (read_page(t, page, &n) != 0) {
            return -1;
        }
        cpos = upper_bound(&n, key);
        insert_at(&n, cpos, child_key, child_val, child_page);
        if (n.nkeys <= BT_MAXK) {
            return (write_page(t, page, &n) == 0) ? 0 : -1;
        }
        return (split_node(t, page, &n, up_key, up_val, up_page) == 0) ? 1 : -1;
    }
}

/* ---------- رابط عمومی -------------------------------------------------- */

BTree *bt_open(const char *path)
{
    BTree *t = (BTree *)calloc(1, sizeof *t);

    if (t == NULL) {
        return NULL;
    }
    t->fp = fopen(path, "r+b");
    if (t->fp == NULL) {
        t->fp = fopen(path, "w+b");
        if (t->fp == NULL) {
            free(t);
            return NULL;
        }
        memset(&t->hdr, 0, sizeof t->hdr);
        t->hdr.magic  = BT_MAGIC;
        t->hdr.root   = 1;
        t->hdr.npages = 2;      /* صفحهٔ ۰ = سرصفحه، صفحهٔ ۱ = ریشهٔ خالی */
        {
            Node root;

            memset(&root, 0, sizeof root);
            root.type = 0;
            if (write_header(t) != 0 || write_page(t, 1, &root) != 0) {
                bt_close(t);
                return NULL;
            }
        }
        return t;
    }
    if (fread(&t->hdr, sizeof t->hdr, 1, t->fp) != 1 || t->hdr.magic != BT_MAGIC) {
        fclose(t->fp);
        free(t);
        return NULL;
    }
    return t;
}

void bt_close(BTree *t)
{
    if (t == NULL) {
        return;
    }
    if (t->fp != NULL) {
        fflush(t->fp);
        fclose(t->fp);
    }
    free(t);
}

int bt_insert(BTree *t, int key, long long value)
{
    int          up_key = 0;
    long long    up_val = 0;
    unsigned int up_page = 0;
    int          rc;

    if (t == NULL) {
        return -1;
    }
    rc = insert_rec(t, t->hdr.root, key, value, &up_key, &up_val, &up_page);
    if (rc < 0) {
        return -1;
    }
    if (rc == 2) {
        return 1;   /* کلید موجود بود و مقدارش عوض شد */
    }
    if (rc == 1) {
        int          new_root = alloc_page(t);
        Node         node;

        memset(&node, 0, sizeof node);
        node.type       = 1;
        node.nkeys      = 1;
        node.keys[0]    = up_key;
        node.vals[0]    = up_val;
        node.children[0] = t->hdr.root;
        node.children[1] = up_page;
        if (write_page(t, (unsigned int)new_root, &node) != 0) {
            return -1;
        }
        t->hdr.root = (unsigned int)new_root;
    }
    if (write_header(t) != 0) {
        return -1;
    }
    return 0;
}

int bt_get(BTree *t, int key, long long *out)
{
    unsigned int page;

    if (t == NULL) {
        return -1;
    }
    page = t->hdr.root;
    for (int guard = 0; guard < 64; guard++) {
        Node n;
        int  pos;

        if (read_page(t, page, &n) != 0) {
            return -1;
        }
        pos = lower_bound(&n, key);
        if (n.type == 0) {
            if (pos < (int)n.nkeys && n.keys[pos] == key) {
                if (out != NULL) {
                    *out = n.vals[pos];
                }
                return 1;
            }
            return 0;
        }
        if (pos < (int)n.nkeys && n.keys[pos] == key) {
            if (out != NULL) {
                *out = n.vals[pos];
            }
            return 1;
        }
        page = n.children[pos];
    }
    return -1;
}

static size_t scan_rec(BTree *t, unsigned int page, int lo, int hi,
                       BTVisit fn, void *ctx, int depth)
{
    Node   n;
    size_t count = 0;

    if (depth > 64 || read_page(t, page, &n) != 0) {
        return 0;
    }
    if (n.type == 0) {
        for (int i = 0; i < (int)n.nkeys; i++) {
            if (n.keys[i] < lo) {
                continue;
            }
            if (n.keys[i] > hi) {
                break;
            }
            fn(n.keys[i], n.vals[i], ctx);
            count++;
        }
        return count;
    }
    for (int i = 0; i <= (int)n.nkeys; i++) {
        if (i > 0 && n.keys[i - 1] < lo && i < (int)n.nkeys) {
            /* فرزند چپ کلید کوچک‌تر از lo را دارد؛ ولی ممکن است کلیدهایی در
             * بازه داشته باشد، پس پیمایش می‌شود (ساده و درست، نه بهینه). */
        }
        count += scan_rec(t, n.children[i], lo, hi, fn, ctx, depth + 1);
        if (i < (int)n.nkeys && n.keys[i] >= lo && n.keys[i] <= hi) {
            fn(n.keys[i], n.vals[i], ctx);
            count++;
        }
    }
    return count;
}

size_t bt_scan(BTree *t, int lo, int hi, BTVisit fn, void *ctx)
{
    if (t == NULL || fn == NULL || lo > hi) {
        return 0;
    }
    return scan_rec(t, t->hdr.root, lo, hi, fn, ctx, 0);
}

static void count_keys(BTree *t, unsigned int page, size_t *total, int depth)
{
    Node n;

    if (depth > 64 || read_page(t, page, &n) != 0) {
        return;
    }
    if (n.type == 0) {
        *total += n.nkeys;
        return;
    }
    for (int i = 0; i <= (int)n.nkeys; i++) {
        count_keys(t, n.children[i], total, depth + 1);
    }
    *total += n.nkeys;
}

void bt_stats(BTree *t, BTStats *st)
{
    unsigned page;
    unsigned height = 1;

    if (t == NULL || st == NULL) {
        return;
    }
    st->pages  = t->hdr.npages;
    st->keys   = 0;
    st->bytes  = (unsigned long)t->hdr.npages * BT_PAGE;
    page       = t->hdr.root;
    for (int guard = 0; guard < 64; guard++) {
        Node n;

        if (read_page(t, page, &n) != 0 || n.type == 0) {
            break;
        }
        page = n.children[0];
        height++;
    }
    st->height = height;
    count_keys(t, t->hdr.root, &st->keys, 0);
}
