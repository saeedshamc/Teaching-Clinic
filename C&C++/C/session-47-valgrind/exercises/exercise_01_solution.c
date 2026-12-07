/*
 * راه‌حل تمرین ۱ — نسخهٔ بدون نشتِ examples/02_leaky.c
 * بررسی: gcc -g exercise_01_solution.c -o clean && valgrind --leak-check=full ./clean
 */
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *numbers = malloc(10 * sizeof *numbers);
    if (numbers == NULL) {
        return 1;
    }
    for (int i = 0; i < 10; i++) {
        numbers[i] = i * i;
    }
    printf("numbers[9] = %d\n", numbers[9]);

    free(numbers);         /* همان خطی که در نسخهٔ نشت‌دار نبود */
    return 0;
}
