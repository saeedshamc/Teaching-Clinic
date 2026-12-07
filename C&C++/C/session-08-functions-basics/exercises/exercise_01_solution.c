/*
 * راه‌حل تمرین ۱ — تابع square
 */

#include <stdio.h>

int square(int n);

int main(void) {
    for (int n = 1; n <= 5; n++) {
        printf("%d^2 = %d\n", n, square(n));
    }
    return 0;
}

int square(int n) {
    return n * n;
}
