/*
 * راه‌حل تمرین ۲ — swap جنریک با memcpy
 */
#include <stdio.h>
#include <string.h>

static void swap_bytes(void *a, void *b, size_t size) {
    unsigned char temp[64];              /* برای اندازه‌های کوچک */
    if (size > sizeof temp) {
        return;                          /* در نسخهٔ واقعی از malloc استفاده کنید */
    }
    memcpy(temp, a, size);
    memcpy(a, b, size);
    memcpy(b, temp, size);
}

int main(void) {
    int x = 10;
    int y = 20;
    double m = 1.5;
    double n = 2.5;

    swap_bytes(&x, &y, sizeof x);
    swap_bytes(&m, &n, sizeof m);
    printf("x=%d y=%d، m=%.1f n=%.1f\n", x, y, m, n);
    return 0;
}
