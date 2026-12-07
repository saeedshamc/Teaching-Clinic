/*
 * راه‌حل تمرین ۲ — گرفتن دو نتیجه با اشاره‌گر
 */

#include <stdio.h>

void get_sum_and_product(int a, int b, int *sum, int *product);

int main(void) {
    int s = 0;
    int p = 0;

    get_sum_and_product(4, 6, &s, &p);
    printf("جمع=%d حاصل‌ضرب=%d\n", s, p);
    return 0;
}

void get_sum_and_product(int a, int b, int *sum, int *product) {
    if (sum != NULL) {
        *sum = a + b;
    }
    if (product != NULL) {
        *product = a * b;
    }
}
