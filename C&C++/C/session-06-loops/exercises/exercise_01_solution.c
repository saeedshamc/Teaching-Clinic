/*
 * راه‌حل تمرین ۱ — چاپ ۱ تا ۱۰ با for و مجموع با while
 */

#include <stdio.h>

int main(void) {
    int sum = 0;
    int i = 1;

    for (int n = 1; n <= 10; n++) {
        printf("%d ", n);
    }
    printf("\n");

    while (i <= 10) {
        sum += i;
        i++;
    }
    printf("مجموع ۱ تا ۱۰: %d\n", sum);
    return 0;
}
