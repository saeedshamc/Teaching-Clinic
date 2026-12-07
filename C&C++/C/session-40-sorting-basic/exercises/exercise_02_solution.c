/*
 * راه‌حل تمرین ۲ — شمارندهٔ مقایسه و جابه‌جایی در bubble sort
 */
#include <stdio.h>

static void bubble_sort_counted(int *arr, int size, long *comparisons, long *swaps) {
    *comparisons = 0;
    *swaps = 0;
    for (int i = 0; i < size - 1; i++) {
        for (int j = 0; j < size - 1 - i; j++) {
            (*comparisons)++;
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
                (*swaps)++;
            }
        }
    }
}

int main(void) {
    int values[10] = {9, 4, 7, 1, 8, 2, 6, 3, 5, 0};
    long comparisons = 0;
    long swaps = 0;

    bubble_sort_counted(values, 10, &comparisons, &swaps);
    printf("مقایسه‌ها: %ld، جابه‌جایی‌ها: %ld\n", comparisons, swaps);
    return 0;
}
