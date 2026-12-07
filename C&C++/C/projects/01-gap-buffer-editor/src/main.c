#include "gap_buffer.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* هزینهٔ روش سادهٔ «بازسازی کل رشته»: برای هر عملیات، طول فعلی متن کپی می‌شود. */
static size_t naive_bytes = 0;

static void dump(const GapBuffer *gb, const char *title)
{
    char  *text = gb_to_string(gb);
    size_t i;
    int    line = 1;

    if (text == NULL) {
        printf("حافظه کافی نیست\n");
        return;
    }
    printf("\n--- %s ---\n", title);
    printf("%3d | ", line);
    for (i = 0; i < gb_len(gb); i++) {
        putchar(text[i]);
        if (text[i] == '\n' && text[i + 1] != '\0') {
            line++;
            printf("%3d | ", line);
        }
    }
    if (gb_len(gb) > 0 && text[gb_len(gb) - 1] != '\n') {
        putchar('\n');
    }
    free(text);
}

static void stats(const GapBuffer *gb)
{
    printf("    طول: %zu بایت | ظرفیت: %zu | شکاف: %zu | درج: %zu | حذف: %zu | بایت جابه‌جاشده: %zu | رشد: %zu\n",
           gb_len(gb), gb->capacity, gb_gap_size(gb),
           gb->inserts, gb->deletes, gb->moves, gb->grows);
}

/* موقعیت اولین وقوع needle را برمی‌گرداند؛ اگر نبود (size_t)-1 */
static size_t find(const GapBuffer *gb, const char *needle)
{
    char  *text = gb_to_string(gb);
    char  *hit;
    size_t pos;

    if (text == NULL) {
        return (size_t)-1;
    }
    hit = strstr(text, needle);
    pos = (hit == NULL) ? (size_t)-1 : (size_t)(hit - text);
    free(text);
    return pos;
}

int main(void)
{
    GapBuffer gb;
    size_t    pos;

    if (gb_init(&gb, 8) != GB_OK) {
        printf("مقدارسازی بافر شکست خورد\n");
        return EXIT_FAILURE;
    }
    printf("=== بافر شکاف: ظرفیت اولیه %zu بایت ===\n", gb.capacity);

    printf("\n[۱] درج یک تابع خالی\n");
    naive_bytes += gb_len(&gb);
    gb_insert(&gb, 0, "int main(void)\n{\n    return 0;\n}\n");
    stats(&gb);
    dump(&gb, "پس از درج تابع");

    printf("\n[۲] درج هدر در ابتدای فایل (آرایه بزرگ شد)\n");
    naive_bytes += gb_len(&gb);
    gb_insert(&gb, 0, "#include <stdio.h>\n\n");
    stats(&gb);

    /* «return 0;» → «return 42;» : یک حذف و یک درج در همان نقطه */
    pos = find(&gb, "return 0;");
    if (pos == (size_t)-1) {
        gb_free(&gb);
        return EXIT_FAILURE;
    }
    printf("\n[۳] تغییر مقدار بازگشتی: در بایت %zu («0» حذف، «42» درج)\n", pos + 7);
    naive_bytes += gb_len(&gb);
    gb_delete(&gb, pos + 7, 1);
    naive_bytes += gb_len(&gb);
    gb_insert(&gb, pos + 7, "42");
    stats(&gb);

    /* موقعیت دوباره محاسبه می‌شود، چون ویرایش قبلی طول متن را عوض کرده است */
    pos = find(&gb, "return 42;");
    if (pos == (size_t)-1) {
        gb_free(&gb);
        return EXIT_FAILURE;
    }
    printf("\n[۴] حذف تودرتگی: ۴ فاصلهٔ قبل از «return» (بایت %zu)\n", pos - 4);
    naive_bytes += gb_len(&gb);
    gb_delete(&gb, pos - 4, 4);
    stats(&gb);

    printf("\n[۵] جابه‌جایی شکاف به وسط متن، بدون تغییر محتوا\n");
    gb_move_gap(&gb, gb_len(&gb) / 2);
    printf("    شکاف اکنون %zu بایت است و در بایت %zu قرار دارد\n",
           gb_gap_size(&gb), gb.gap_start);

    dump(&gb, "متن نهایی");

    printf("\n=== جمع‌بندی ===\n");
    printf("  عملیات: %zu درج + %zu حذف = %zu ویرایش\n",
           gb.inserts, gb.deletes, gb.inserts + gb.deletes);
    printf("  بایت‌های جابه‌جاشده با شکاف:      %zu\n", gb.moves);
    printf("  بایت‌های کپی‌شده با بازسازی کامل: %zu\n", naive_bytes);
    printf("  کاهش کار: %.1f%% | رشد آرایه: %zu بار (ظرفیت نهایی %zu)\n",
           naive_bytes ? 100.0 * (1.0 - (double)gb.moves / (double)naive_bytes) : 0.0,
           gb.grows, gb.capacity);

    gb_free(&gb);
    printf("  بافر آزاد شد (بدون نشت).\n");
    return EXIT_SUCCESS;
}
