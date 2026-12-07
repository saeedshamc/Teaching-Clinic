/*
 * راه‌حل تمرین ۲ — enum چراغ راهنمایی
 */
#include <stdio.h>

enum TrafficLight { RED, YELLOW, GREEN };

static void show_light(enum TrafficLight light) {
    switch (light) {
        case RED:    printf("قرمز: بایست\n"); break;
        case YELLOW: printf("زرد: آماده شو\n"); break;
        case GREEN:  printf("سبز: حرکت کن\n"); break;
        default:     printf("وضعیت نامعتبر\n"); break;
    }
}

int main(void) {
    show_light(RED);
    show_light(YELLOW);
    show_light(GREEN);
    return 0;
}
