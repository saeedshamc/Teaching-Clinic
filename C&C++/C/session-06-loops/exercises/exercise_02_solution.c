/*
 * راه‌حل تمرین ۲ — جدول ضرب ۱ تا ۱۰
 * %4d هر عدد را در چهار ستون تراز می‌کند تا جدول مرتب دیده شود.
 */

#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 10; i++) {
        for (int j = 1; j <= 10; j++) {
            printf("%4d", i * j);
        }
        printf("\n");
    }
    return 0;
}
