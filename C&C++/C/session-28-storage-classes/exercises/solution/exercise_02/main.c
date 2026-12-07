/* main.c — استفاده از متغیر extern
 * ساخت: gcc -std=c17 -Wall -Wextra -Wpedantic main.c counter.c -o extern_demo
 */
#include <stdio.h>

#include "globals.h"

int main(void) {
    for (int i = 0; i < 3; i++) {
        increase_counter();
    }
    printf("shared_counter = %d (تغییر یافته در فایل دیگر)\n", shared_counter);
    return 0;
}
