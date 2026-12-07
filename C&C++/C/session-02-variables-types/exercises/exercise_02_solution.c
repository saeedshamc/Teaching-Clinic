/*
 * راه‌حل تمرین ۲ — اندازهٔ انواع پایه با sizeof
 * %zu مشخص‌کنندهٔ درست برای sizeof است (نوعش size_t است).
 */

#include <stdio.h>

int main(void) {
    printf("char   = %zu بایت\n", sizeof(char));
    printf("int    = %zu بایت\n", sizeof(int));
    printf("float  = %zu بایت\n", sizeof(float));
    printf("double = %zu بایت\n", sizeof(double));
    return 0;
}
