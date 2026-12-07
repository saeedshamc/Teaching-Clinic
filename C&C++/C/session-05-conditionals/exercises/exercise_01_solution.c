/*
 * راه‌حل تمرین ۱ — مثبت، منفی یا صفر
 */

#include <stdio.h>

int main(void) {
    int n = 0;

    printf("یک عدد وارد کنید: ");
    if (scanf("%d", &n) != 1) {
        fprintf(stderr, "ورودی نامعتبر است\n");
        return 1;
    }

    if (n > 0) {
        printf("%d مثبت است\n", n);
    } else if (n < 0) {
        printf("%d منفی است\n", n);
    } else {
        printf("عدد صفر است\n");
    }
    return 0;
}
