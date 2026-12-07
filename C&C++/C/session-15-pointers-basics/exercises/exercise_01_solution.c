/*
 * راه‌حل تمرین ۱ — تغییر مقدار از طریق اشاره‌گر
 */

#include <stdio.h>

int main(void) {
    int a = 10;
    int b = 20;

    int *p = &a;
    printf("قبل: a = %d، *p = %d\n", a, *p);

    *p = 99;                      /* تغییر a از راه اشاره‌گر */
    printf("بعد: a = %d، *p = %d\n", a, *p);

    p = &b;                       /* همان اشاره‌گر، متغیر دیگر */
    *p += 5;
    printf("b = %d\n", b);
    return 0;
}
