/*
 * راه‌حل تمرین ۱ — سه الگوریتم پایه روی یک آرایه
 */
#include <stdio.h>

static void print_array(const int *arr, int size) {
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

static void copy(int *dst, const int *src, int size) {
    for (int i = 0; i < size; i++) {
        dst[i] = src[i];
    }
}

static void bubble_sort(int *arr, int size) {
    for (int i = 0; i < size - 1; i++) {
        for (int j = 0; j < size - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                int tmp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = tmp;
            }
        }
    }
}

static void selection_sort(int *arr, int size) {
    for (int i = 0; i < size - 1; i++) {
        int min = i;
        for (int j = i + 1; j < size; j++) {
            if (arr[j] < arr[min]) {
                min = j;
            }
        }
        int tmp = arr[i];
        arr[i] = arr[min];
        arr[min] = tmp;
    }
}

static void insertion_sort(int *arr, int size) {
    for (int i = 1; i < size; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main(void) {
    const int original[10] = {9, 4, 7, 1, 8, 2, 6, 3, 5, 0};
    int buffer[10];

    copy(buffer, original, 10);
    bubble_sort(buffer, 10);
    printf("bubble:    ");
    print_array(buffer, 10);

    copy(buffer, original, 10);
    selection_sort(buffer, 10);
    printf("selection: ");
    print_array(buffer, 10);

    copy(buffer, original, 10);
    insertion_sort(buffer, 10);
    printf("insertion: ");
    print_array(buffer, 10);
    return 0;
}
