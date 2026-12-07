/*
 * راه‌حل تمرین ۱ — ضرب و تقسیم با شیفت
 */
#include <stdio.h>

int main(void) {
    int value = 5;

    printf("مقدار اولیه: %d\n", value);
    printf("%d << 3 = %d (ضرب در ۸)\n", value, value << 3);
    printf("%d >> 2 = %d (تقسیم بر ۴)\n", value, value >> 2);
    return 0;
}
