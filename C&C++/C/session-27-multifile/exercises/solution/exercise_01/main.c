/* main.c — استفاده از utils.h
 * ساخت: gcc -std=c17 -Wall -Wextra -Wpedantic main.c utils.c -o app
 */
#include <stdio.h>

#include "utils.h"

int main(void) {
    for (int n = 1; n <= 5; n++) {
        printf("%d^2 = %d، %d^3 = %d\n", n, square(n), n, cube(n));
    }
    return 0;
}
