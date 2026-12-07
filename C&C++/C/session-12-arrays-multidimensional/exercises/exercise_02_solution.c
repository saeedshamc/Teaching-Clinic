/*
 * راه‌حل تمرین ۲ — جمع دو ماتریس ۲×۲
 */

#include <stdio.h>

int main(void) {
    int a[2][2] = {{1, 2}, {3, 4}};
    int b[2][2] = {{10, 20}, {30, 40}};
    int sum[2][2];

    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            sum[i][j] = a[i][j] + b[i][j];
        }
    }

    printf("نتیجهٔ جمع:\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 2; j++) {
            printf("%4d", sum[i][j]);
        }
        printf("\n");
    }
    return 0;
}
