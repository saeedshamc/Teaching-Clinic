/*
 * راه‌حل تمرین ۱ — sum_to بازگشتی
 */

#include <stdio.h>

int sum_to(int n);

int main(void) {
    printf("sum_to(5) = %d\n", sum_to(5));
    printf("sum_to(10) = %d\n", sum_to(10));
    return 0;
}

int sum_to(int n) {
    if (n <= 0) {
        return 0;               /* شرط پایه */
    }
    return n + sum_to(n - 1);   /* گام بازگشتی */
}
