/*
 * راه‌حل تمرین ۱ — مساحت دایره با ماکرو
 */
#include <stdio.h>

#define PI 3.14159265358979
#define RADIUS 2.5

int main(void) {
    double area = PI * RADIUS * RADIUS;

    printf("شعاع: %.1f\n", RADIUS);
    printf("مساحت دایره: %.4f\n", area);
    return 0;
}
