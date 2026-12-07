/*
 * راه‌حل تمرین ۲ — power بازگشتی
 */

#include <stdio.h>

long long power(int base, int exp);

int main(void) {
    printf("2^10 = %lld\n", power(2, 10));
    printf("3^4  = %lld\n", power(3, 4));
    return 0;
}

long long power(int base, int exp) {
    if (exp == 0) {
        return 1;                       /* شرط پایه */
    }
    if (exp % 2 == 0) {
        long long half = power(base, exp / 2);
        return half * half;             /* توان سریع */
    }
    return base * power(base, exp - 1);
}
