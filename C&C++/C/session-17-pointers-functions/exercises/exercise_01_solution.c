/*
 * راه‌حل تمرین ۱ — swap واقعی با اشاره‌گر
 */

#include <stdio.h>

void swap(int *a, int *b);

int main(void) {
    int x = 3;
    int y = 7;

    printf("قبل: x=%d y=%d\n", x, y);
    swap(&x, &y);
    printf("بعد: x=%d y=%d\n", x, y);
    return 0;
}

void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}
