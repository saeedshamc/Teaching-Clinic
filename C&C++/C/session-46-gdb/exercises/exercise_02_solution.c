/*
 * راه‌حل تمرین ۲ — برنامهٔ عمداً خراب برای backtrace
 * اجرا: gcc -g -O0 exercise_02_solution.c -o crash && gdb ./crash
 *        (gdb) run  →  SIGSEGV
 *        (gdb) bt   →  فریم main، خط دسترسی خارج از آرایه
 * پس از یافتن، i < 5 را i < 3 کنید.
 */
#include <stdio.h>

int main(void) {
    int values[3] = {10, 20, 30};
    int total = 0;

    for (int i = 0; i <= 3; i++) {       /* باگ: i باید < 3 باشد */
        total += values[i];
    }
    printf("total = %d\n", total);
    return 0;
}
