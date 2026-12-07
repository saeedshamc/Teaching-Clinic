/* main.c — استفاده از geometry
 * ساخت: gcc -std=c17 -Wall -Wextra -Wpedantic main.c geometry.c -o dist -lm
 */
#include <stdio.h>

#include "geometry.h"

int main(void) {
    struct Point a = {0.0, 0.0};
    struct Point b = {3.0, 4.0};
    printf("فاصله: %.2f\n", distance_between(a, b));
    return 0;
}
