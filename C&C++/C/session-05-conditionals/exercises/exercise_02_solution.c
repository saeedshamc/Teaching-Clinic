/*
 * راه‌حل تمرین ۲ — رتبهٔ A/B/C/D/E
 * با تقسیم صحیح score / 5 نمره به پنج دسته تبدیل می‌شود.
 */

#include <stdio.h>

int main(void) {
    int score = 0;

    printf("نمرهٔ ۰ تا ۲۰: ");
    if (scanf("%d", &score) != 1 || score < 0 || score > 20) {
        fprintf(stderr, "نمره باید بین ۰ و ۲۰ باشد\n");
        return 1;
    }

    switch (score / 5) {
        case 4:  printf("رتبه: A\n"); break;   /* ۲۰ */
        case 3:  printf("رتبه: B\n"); break;   /* ۱۵ تا ۱۹ */
        case 2:  printf("رتبه: C\n"); break;   /* ۱۰ تا ۱۴ */
        case 1:  printf("رتبه: D\n"); break;   /* ۵ تا ۹ */
        default: printf("رتبه: E\n"); break;   /* ۰ تا ۴ */
    }
    return 0;
}
