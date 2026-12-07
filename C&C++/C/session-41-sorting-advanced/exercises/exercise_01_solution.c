/*
 * راه‌حل تمرین ۱ — Quick Sort قبل و بعد
 */
#include <stdio.h>

static void print_array(const char *label, const int *arr, int size) {
    printf("%-6s: ", label);
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

static void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

static int partition(int *arr, int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            swap(&arr[i], &arr[j]);
        }
    }
    swap(&arr[i + 1], &arr[high]);
    return i + 1;
}

static void quick_sort(int *arr, int low, int high) {
    if (low < high) {
        int pivot_index = partition(arr, low, high);
        quick_sort(arr, low, pivot_index - 1);
        quick_sort(arr, pivot_index + 1, high);
    }
}

int main(void) {
    int values[10] = {9, 4, 7, 1, 8, 2, 6, 3, 5, 0};

    print_array("قبل", values, 10);
    quick_sort(values, 0, 9);
    print_array("بعد", values, 10);
    return 0;
}
