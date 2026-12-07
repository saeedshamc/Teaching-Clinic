/*
 * راه‌حل تمرین ۲ — بیشینه و کمینهٔ ده عدد
 */

#include <stdio.h>

int main(void) {
    int numbers[10];

    printf("ده عدد وارد کنید: ");
    for (int i = 0; i < 10; i++) {
        if (scanf("%d", &numbers[i]) != 1) {
            fprintf(stderr, "ورودی نامعتبر است\n");
            return 1;
        }
    }

    int max = numbers[0];
    int min = numbers[0];
    for (int i = 1; i < 10; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
        if (numbers[i] < min) {
            min = numbers[i];
        }
    }
    printf("بیشینه: %d\n", max);
    printf("کمینه: %d\n", min);
    return 0;
}
