#include "gap_buffer.h"

#include <stdlib.h>
#include <string.h>

static size_t gap_size(const GapBuffer *gb)
{
    return gb->gap_end - gb->gap_start;
}

int gb_init(GapBuffer *gb, size_t capacity)
{
    if (gb == NULL || capacity == 0) {
        return GB_ERR_INVAL;
    }
    gb->buf = (char *)malloc(capacity);
    if (gb->buf == NULL) {
        return GB_ERR_NOMEM;
    }
    gb->capacity  = capacity;
    gb->gap_start = 0;
    gb->gap_end   = capacity;
    gb->inserts   = 0;
    gb->deletes   = 0;
    gb->moves     = 0;
    gb->grows     = 0;
    return GB_OK;
}

void gb_free(GapBuffer *gb)
{
    if (gb == NULL) {
        return;
    }
    free(gb->buf);
    gb->buf       = NULL;
    gb->capacity  = 0;
    gb->gap_start = 0;
    gb->gap_end   = 0;
}

size_t gb_len(const GapBuffer *gb)
{
    return gb->capacity - gap_size(gb);
}

size_t gb_gap_size(const GapBuffer *gb)
{
    return gap_size(gb);
}

/* شکاف را طوری جابه‌جا می‌کند که gap_start == pos شود. هر بایت جابه‌جاشده
 * یک واحد در moves اضافه می‌کند تا هزینهٔ واقعی کار معلوم باشد. */
void gb_move_gap(GapBuffer *gb, size_t pos)
{
    size_t len = gb_len(gb);

    if (pos > len) {
        pos = len;
    }
    while (gb->gap_start > pos) {
        gb->gap_start--;
        gb->gap_end--;
        gb->buf[gb->gap_end] = gb->buf[gb->gap_start];
        gb->moves++;
    }
    while (gb->gap_start < pos) {
        gb->buf[gb->gap_start] = gb->buf[gb->gap_end];
        gb->gap_start++;
        gb->gap_end++;
        gb->moves++;
    }
}

/* اگر شکاف به‌اندازهٔ need نباشد، آرایه را بزرگ‌تر می‌کند. متن موجود بدون
 * تغییر ترتیب کپی می‌شود و شکاف جدید در همان موقعیت منطقی باز می‌شود. */
static int ensure_gap(GapBuffer *gb, size_t need)
{
    size_t len, new_cap, tail;
    char  *nb;

    if (gap_size(gb) >= need) {
        return GB_OK;
    }
    len      = gb_len(gb);
    new_cap  = gb->capacity;
    while (new_cap - len < need) {
        new_cap *= 2;
    }
    nb = (char *)malloc(new_cap);
    if (nb == NULL) {
        return GB_ERR_NOMEM;
    }
    tail = gb->capacity - gb->gap_end;
    memcpy(nb, gb->buf, gb->gap_start);
    memcpy(nb + new_cap - tail, gb->buf + gb->gap_end, tail);

    free(gb->buf);
    gb->buf      = nb;
    gb->capacity = new_cap;
    gb->gap_end  = new_cap - tail;
    gb->grows++;
    return GB_OK;
}

int gb_insert(GapBuffer *gb, size_t pos, const char *text)
{
    size_t n;
    int    rc;

    if (gb == NULL || text == NULL) {
        return GB_ERR_INVAL;
    }
    n = strlen(text);
    if (n == 0) {
        return GB_OK;
    }
    if (pos > gb_len(gb)) {
        return GB_ERR_INVAL;
    }
    rc = ensure_gap(gb, n);
    if (rc != GB_OK) {
        return rc;
    }
    gb_move_gap(gb, pos);
    memcpy(gb->buf + gb->gap_start, text, n);
    gb->gap_start += n;
    gb->inserts++;
    return GB_OK;
}

int gb_delete(GapBuffer *gb, size_t pos, size_t count)
{
    size_t len = gb_len(gb);

    if (gb == NULL) {
        return GB_ERR_INVAL;
    }
    if (pos > len) {
        return GB_ERR_INVAL;
    }
    if (count > len - pos) {
        count = len - pos;
    }
    if (count == 0) {
        return GB_OK;
    }
    gb_move_gap(gb, pos);
    gb->gap_end += count;
    gb->deletes++;
    return GB_OK;
}

char *gb_to_string(const GapBuffer *gb)
{
    size_t len  = gb_len(gb);
    size_t tail = gb->capacity - gb->gap_end;
    char  *out  = (char *)malloc(len + 1);

    if (out == NULL) {
        return NULL;
    }
    memcpy(out, gb->buf, gb->gap_start);
    memcpy(out + gb->gap_start, gb->buf + gb->gap_end, tail);
    out[len] = '\0';
    return out;
}
