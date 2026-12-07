#ifndef GAP_BUFFER_H
#define GAP_BUFFER_H

#include <stddef.h>

/* کدهای خطا ------------------------------------------------------------- */
#define GB_OK          0
#define GB_ERR_INVAL  -1
#define GB_ERR_NOMEM  -2

/* بافر شکاف (gap buffer) -------------------------------------------------
 * متن در یک آرایهٔ پیوسته نگه داشته می‌شود و یک «شکاف» خالی بین دو بخش
 * آن قرار دارد؛ درج و حذف در محل شکاف O(1) است و فقط جابه‌جایی شکاف
 * هزینه دارد. موقعیت‌ها بر حسب بایت هستند.
 */
typedef struct {
    char  *buf;        /* آرایهٔ پیوسته: [0, gap_start) متن، [gap_end, capacity) ادامهٔ متن */
    size_t gap_start;
    size_t gap_end;
    size_t capacity;
    size_t inserts;    /* شمارش عملیات درج */
    size_t deletes;    /* شمارش عملیات حذف */
    size_t moves;      /* تعداد بایت‌های جابه‌جاشده برای حرکت شکاف */
    size_t grows;      /* تعداد بزرگ‌شدن‌های آرایه */
} GapBuffer;

int    gb_init(GapBuffer *gb, size_t capacity);
void   gb_free(GapBuffer *gb);

size_t gb_len(const GapBuffer *gb);
size_t gb_gap_size(const GapBuffer *gb);

int    gb_insert(GapBuffer *gb, size_t pos, const char *text);
int    gb_delete(GapBuffer *gb, size_t pos, size_t count);
void   gb_move_gap(GapBuffer *gb, size_t pos);

/* رشتهٔ تمام‌شده با '\0' از متن؛ آزادکردن با free بر عهدهٔ فراخواننده است. */
char  *gb_to_string(const GapBuffer *gb);

#endif /* GAP_BUFFER_H */
