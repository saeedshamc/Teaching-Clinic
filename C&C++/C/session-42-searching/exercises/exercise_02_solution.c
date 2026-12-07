/*
 * راه‌حل تمرین ۲ — اولین رخداد یک مقدار تکراری
 * وقتی arr[mid] == target، برای پیدا کردن اولین رخداد بازه را به چپ می‌بریم.
 */
#include <stdio.h>

static int first_occurrence(const int *arr, int size, int target) {
    int low = 0;
    int high = size - 1;
    int answer = -1;

    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == target) {
            answer = mid;
            high = mid - 1;
        } else if (arr[mid] < target) {
            low = mid + 1;
        } else {
            high = mid - 1;
        }
    }
    return answer;
}

int main(void) {
    int values[8] = {1, 3, 3, 3, 5, 7, 7, 9};

    printf("اولین 3: اندیس %d\n", first_occurrence(values, 8, 3));
    printf("اولین 7: اندیس %d\n", first_occurrence(values, 8, 7));
    printf("اولین 4: اندیس %d (یعنی نبود)\n", first_occurrence(values, 8, 4));
    return 0;
}
