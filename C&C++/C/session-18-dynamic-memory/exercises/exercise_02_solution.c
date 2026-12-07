/*
 * راه‌حل تمرین ۲ — بزرگ کردن آرایه با realloc
 * نکته: نتیجهٔ realloc را اول در یک اشاره‌گر موقت می‌گیریم تا در صورت
 * شکست، اشاره‌گر اصلی از دست نرود.
 */

#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n = 0;

    printf("تعداد اولیه: ");
    if (scanf("%d", &n) != 1 || n <= 0) {
        fprintf(stderr, "عدد نامعتبر\n");
        return 1;
    }

    int *numbers = malloc((size_t)n * sizeof *numbers);
    if (numbers == NULL) {
        fprintf(stderr, "تخصیص حافظه شکست خورد\n");
        return 1;
    }
    for (int i = 0; i < n; i++) {
        numbers[i] = i + 1;
    }

    int *bigger = realloc(numbers, (size_t)(2 * n) * sizeof *numbers);
    if (bigger == NULL) {
        free(numbers);       /* دادهٔ قبلی هنوز معتبر است */
        fprintf(stderr, "realloc شکست خورد\n");
        return 1;
    }
    numbers = bigger;
    for (int i = n; i < 2 * n; i++) {
        numbers[i] = i + 1;
    }

    printf("ظرفیت جدید: %d\n", 2 * n);
    for (int i = 0; i < 2 * n; i++) {
        printf("%d ", numbers[i]);
    }
    printf("\n");

    free(numbers);
    return 0;
}
