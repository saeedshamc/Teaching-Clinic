/*
 * راه‌حل تمرین ۱ — typedef برای struct نقطه
 */
#include <stdio.h>

typedef struct {
    double x;
    double y;
} Point;

int main(void) {
    Point a = {1.5, 2.5};
    Point b = {-3.0, 4.0};

    printf("a = (%.1f, %.1f)\n", a.x, a.y);
    printf("b = (%.1f, %.1f)\n", b.x, b.y);
    printf("مجموع مختصات: (%.1f, %.1f)\n", a.x + b.x, a.y + b.y);
    return 0;
}
