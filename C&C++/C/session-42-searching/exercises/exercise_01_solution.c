/*
 * راه‌حل تمرین ۱ — جستجوی دودویی روی آرایهٔ مرتب ۱۲ عنصری
 */
#include <stdio.h>

static int binary_search(const int *arr, int size, int target) {
    int low = 0;
    int high = size - 1;

    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            return mid;
        }
        if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return -1;
}

int main(void) {
    int values[12] = {2, 5, 8, 11, 14, 17, 20, 23, 26, 29, 32, 35};
    int targets[3] = {14, 35, 21};

    for (int i = 0; i < 3; i++) {
        int index = binary_search(values, 12, targets[i]);
        if (index >= 0) {
            printf("%d در اندیس %d پیدا شد\n", targets[i], index);
        } else {
            printf("%d پیدا نشد\n", targets[i]);
        }
    }
    return 0;
}
