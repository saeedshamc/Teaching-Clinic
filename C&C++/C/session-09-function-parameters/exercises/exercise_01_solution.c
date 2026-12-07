/*
 * راه‌حل تمرین ۱ — swap_wrong
 * دلیل: پارامترهای تابع کپی مقادیر هستند (pass by value)؛ عوض کردن a و b
 * فقط روی همان کپی‌ها اثر دارد و متغیرهای x و y در main دست‌نخورده می‌مانند.
 */

#include <stdio.h>

void swap_wrong(int a, int b);

int main(void) {
    int x = 3;
    int y = 7;

    printf("قبل: x=%d y=%d\n", x, y);
    swap_wrong(x, y);
    printf("بعد: x=%d y=%d\n", x, y);
    return 0;
}

void swap_wrong(int a, int b) {
    int tmp = a;
    a = b;
    b = tmp;
}
