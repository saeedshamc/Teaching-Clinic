/*
 * راه‌حل تمرین ۱ — مجموع و میانگین پنج عدد
 */

#include <stdio.h>

int main(void) {
    int numbers[5];
    int sum = 0;

    printf("پنج عدد وارد کنید: ");
    for (int i = 0; i < 5; i++) {
        if (scanf("%d", &numbers[i]) != 1) {
            fprintf(stderr, "ورودی نامعتبر است\n");
            return 1;
        }
        sum += numbers[i];
    }

    printf("مجموع: %d\n", sum);
    printf("میانگین: %.2f\n", (double)sum / 5.0);
    return 0;
}
