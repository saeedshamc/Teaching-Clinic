/*
 * راه‌حل تمرین ۱ — enum ماه‌های بهار
 */
#include <stdio.h>

enum SpringMonth { FARVARDIN = 1, ORDIBEHESHT = 2, KHORDAD = 3 };

int main(void) {
    enum SpringMonth month = ORDIBEHESHT;

    printf("ماه انتخابی: %d\n", month);
    printf("FARVARDIN=%d، ORDIBEHESHT=%d، KHORDAD=%d\n",
           FARVARDIN, ORDIBEHESHT, KHORDAD);
    printf("sizeof(enum) = %zu\n", sizeof(enum SpringMonth));
    return 0;
}
