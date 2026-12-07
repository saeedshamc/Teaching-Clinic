/*
 * راه‌حل تمرین ۱ — رد کردن مضارب ۳ و توقف بعد از ۱۵
 */

#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 20; i++) {
        if (i > 15) {
            break;              /* توقف کامل حلقه */
        }
        if (i % 3 == 0) {
            continue;           /* فقط این دور را رد کن */
        }
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
