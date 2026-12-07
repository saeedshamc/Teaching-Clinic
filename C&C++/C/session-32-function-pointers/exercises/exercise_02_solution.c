/*
 * راه‌حل تمرین ۲ — apply روی آرایه با دو تبدیل
 */
#include <stdio.h>

typedef int (*Transform)(int);

static void apply(int *arr, int size, Transform fn) {
    for (int i = 0; i < size; i++) {
        arr[i] = fn(arr[i]);
    }
}

static int doubled(int value) { return value * 2; }
static int negated(int value) { return -value; }

static void print_array(const int *arr, int size) {
    for (int i = 0; i < size; i++) {
        printf("%d ", arr[i]);
    }
    printf("\n");
}

int main(void) {
    int numbers[5] = {1, 2, 3, 4, 5};

    print_array(numbers, 5);
    apply(numbers, 5, doubled);
    print_array(numbers, 5);
    apply(numbers, 5, negated);
    print_array(numbers, 5);
    return 0;
}
