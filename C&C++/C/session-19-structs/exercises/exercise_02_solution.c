/*
 * راه‌حل تمرین ۲ — فاصلهٔ دو نقطه
 * کامپایل: gcc -std=c17 -Wall -Wextra -Wpedantic -o dist ... -lm
 */
#include <math.h>
#include <stdio.h>

struct Point {
    double x;
    double y;
};

static double distance(struct Point a, struct Point b) {
    double dx = b.x - a.x;
    double dy = b.y - a.y;
    return sqrt(dx * dx + dy * dy);
}

int main(void) {
    struct Point p = {0.0, 0.0};
    struct Point q = {3.0, 4.0};

    printf("فاصلهٔ (%.1f,%.1f) و (%.1f,%.1f) = %.2f\n", p.x, p.y, q.x, q.y,
           distance(p, q));
    return 0;
}
