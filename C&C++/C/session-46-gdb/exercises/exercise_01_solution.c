/*
 * راه‌حل تمرین ۱ — برنامهٔ هدف gdb
 * دستورها:
 *   gcc -std=c17 -Wall -Wextra -Wpedantic -g -O0 exercise_01_solution.c -o target
 *   gdb ./target
 *   (gdb) break sum
 *   (gdb) run
 *   (gdb) next  ← هر بار total را با print total ببینید
 *   (gdb) print total
 */
#include <stdio.h>

static int sum(int limit) {
    int total = 0;
    for (int i = 1; i <= limit; i++) {
        total += i;
    }
    return total;
}

int main(void) {
    printf("sum(10) = %d\n", sum(10));
    return 0;
}
