/*
 * راه‌حل تمرین ۱ — مجموع آرایه با اشاره‌گر
 */

#include <stdio.h>

int main(void) {
    int numbers[5] = {2, 4, 6, 8, 10};
    int sum = 0;

    for (int *p = numbers; p < numbers + 5; p++) {
        sum += *p;
    }

    printf("مجموع: %d\n", sum);
    return 0;
}
