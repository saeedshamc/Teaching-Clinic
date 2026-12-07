#include "darray.h"

#include <stdlib.h>
#include <string.h>

int darray_init(DArray *a, size_t elem_size)
{
    if (a == NULL || elem_size == 0) {
        return -1;
    }
    a->data      = NULL;
    a->len       = 0;
    a->cap       = 0;
    a->elem_size = elem_size;
    return 0;
}

void darray_free(DArray *a)
{
    if (a == NULL) {
        return;
    }
    free(a->data);
    a->data = NULL;
    a->len  = 0;
    a->cap  = 0;
}

int darray_reserve(DArray *a, size_t n)
{
    unsigned char *grown;

    if (a == NULL) {
        return -1;
    }
    if (n <= a->cap) {
        return 0;
    }
    grown = (unsigned char *)realloc(a->data, n * a->elem_size);
    if (grown == NULL) {
        return -1;
    }
    a->data = grown;
    a->cap  = n;
    return 0;
}

int darray_push(DArray *a, const void *elem)
{
    if (a == NULL || elem == NULL) {
        return -1;
    }
    if (a->len == a->cap) {
        size_t next = (a->cap == 0) ? 8 : a->cap * 2;

        if (darray_reserve(a, next) != 0) {
            return -1;
        }
    }
    memcpy(a->data + a->len * a->elem_size, elem, a->elem_size);
    a->len++;
    return 0;
}

void *darray_at(const DArray *a, size_t index)
{
    if (a == NULL || index >= a->len) {
        return NULL;
    }
    return a->data + index * a->elem_size;
}

void darray_sort(DArray *a, int (*cmp)(const void *, const void *))
{
    if (a != NULL && a->len > 1 && cmp != NULL) {
        qsort(a->data, a->len, a->elem_size, cmp);
    }
}

size_t darray_len(const DArray *a)
{
    return a ? a->len : 0;
}

size_t darray_capacity(const DArray *a)
{
    return a ? a->cap : 0;
}

size_t darray_find(const DArray *a, int (*eq)(const void *, const void *), const void *key)
{
    if (a == NULL || eq == NULL) {
        return (size_t)-1;
    }
    for (size_t i = 0; i < a->len; i++) {
        if (eq(a->data + i * a->elem_size, key)) {
            return i;
        }
    }
    return (size_t)-1;
}
