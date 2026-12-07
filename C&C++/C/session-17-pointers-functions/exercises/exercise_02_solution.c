/*
 * راه‌حل تمرین ۲ — مجموع و میانگین با دو خروجی اشاره‌گری
 */

#include <stdio.h>

void stats(const int arr[], int size, int *sum, double *avg);

int main(void) {
    int numbers[5] = {4, 8, 15, 16, 23};
    int sum = 0;
    double avg = 0.0;

    stats(numbers, 5, &sum, &avg);
    printf("مجموع = %d، میانگین = %.2f\n", sum, avg);
    return 0;
}

void stats(const int arr[], int size, int *sum, double *avg) {
    int total = 0;
    for (int i = 0; i < size; i++) {
        total += arr[i];
    }
    *sum = total;
    *avg = (size > 0) ? (double)total / size : 0.0;
}
