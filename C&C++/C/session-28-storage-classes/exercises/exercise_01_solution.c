/*
 * راه‌حل تمرین ۱ — شمارندهٔ static محلی
 * static محلی عمر سراسری دارد ولی دامنهٔ دیدش محدود به همان تابع است.
 */
#include <stdio.h>

static int counter(void) {
    static int calls = 0;
    calls++;
    return calls;
}

int main(void) {
    for (int i = 0; i < 5; i++) {
        printf("فراخوانی %d: counter() = %d\n", i + 1, counter());
    }
    return 0;
}
