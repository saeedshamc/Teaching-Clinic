/*
 * راه‌حل تمرین ۲ — اعداد اول ۲ تا ۵۰
 */

#include <stdio.h>

int main(void) {
    for (int n = 2; n <= 50; n++) {
        int is_prime = 1;

        for (int d = 2; d * d <= n; d++) {
            if (n % d == 0) {
                is_prime = 0;
                break;          /* مقسوم‌علیه پیدا شد؛ همین‌جا کافی است */
            }
        }
        if (is_prime) {
            printf("%d ", n);
        }
    }
    printf("\n");
    return 0;
}
