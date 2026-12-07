/* geometry.c — پیاده‌سازی هندسه (نیازمند -lm) */
#include "geometry.h"

#include <math.h>

double distance_between(struct Point a, struct Point b) {
    double dx = b.x - a.x;
    double dy = b.y - a.y;
    return sqrt(dx * dx + dy * dy);
}
