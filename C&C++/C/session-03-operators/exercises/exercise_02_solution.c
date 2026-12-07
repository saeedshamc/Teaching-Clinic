/*
 * راه‌حل تمرین ۲ — جداسازی ارقام یک عدد سه‌رقمی
 */

#include <stdio.h>

int main(void) {
    int number = 357;
    int hundreds = number / 100;       /* ۳ */
    int tens = (number / 10) % 10;     /* ۵ */
    int units = number % 10;           /* ۷ */

    printf("عدد: %d\n", number);
    printf("صدگان: %d، دهگان: %d، یکان: %d\n", hundreds, tens, units);
    return 0;
}
