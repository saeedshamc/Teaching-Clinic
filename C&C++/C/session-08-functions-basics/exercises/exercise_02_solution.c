/*
 * راه‌حل تمرین ۲ — is_even و فیلتر اعداد ۱ تا ۱۰
 */

#include <stdio.h>

int is_even(int n);

int main(void) {
    for (int n = 1; n <= 10; n++) {
        if (is_even(n)) {
            printf("%d ", n);
        }
    }
    printf("\n");
    return 0;
}

int is_even(int n) {
    return n % 2 == 0;   /* در C نتیجهٔ مقایسه ۰ یا ۱ است */
}
