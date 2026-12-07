#ifndef DARRAY_H
#define DARRAY_H

#include <stddef.h>

/* آرایهٔ پویا از هر نوع: اندازهٔ هر عنصر در زمان ساخت داده می‌شود،
 * داده‌ها در حافظهٔ پیوسته کپی می‌شوند (بدون هیچ وابستگی به نوع). */
typedef struct {
    unsigned char *data;
    size_t         len;
    size_t         cap;
    size_t         elem_size;
} DArray;

int    darray_init(DArray *a, size_t elem_size);
void   darray_free(DArray *a);

int    darray_push(DArray *a, const void *elem);
int    darray_reserve(DArray *a, size_t n);

void  *darray_at(const DArray *a, size_t index);   /* NULL اگر خارج از محدوده */
void   darray_sort(DArray *a, int (*cmp)(const void *, const void *));
size_t darray_len(const DArray *a);
size_t darray_capacity(const DArray *a);

/* جست‌وجوی خطی با مقایسه‌گر؛ اندیس یا (size_t)-1 */
size_t darray_find(const DArray *a, int (*eq)(const void *, const void *), const void *key);

#endif /* DARRAY_H */
