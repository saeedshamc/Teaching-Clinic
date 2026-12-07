/*
 * راه‌حل تمرین ۱ — ماتریس ۳×۳ و مجموع قطر اصلی
 */

#include <stdio.h>

int main(void) {
    int matrix[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9},
    };
    int trace = 0;

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%3d", matrix[i][j]);
        }
        printf("\n");
    }

    for (int i = 0; i < 3; i++) {
        trace += matrix[i][i];
    }
    printf("مجموع قطر اصلی: %d\n", trace);
    return 0;
}
