/*
 * راه‌حل تمرین ۲ — تابع sum_array
 */

#include <stdio.h>

int sum_array(const int *arr, int size);

int main(void) {
    int numbers[6] = {1, 2, 3, 4, 5, 6};
    printf("مجموع: %d\n", sum_array(numbers, 6));
    return 0;
}

int sum_array(const int *arr, int size) {
    int sum = 0;
    for (int i = 0; i < size; i++) {
        sum += *(arr + i);      /* همان arr[i] */
    }
    return sum;
}
