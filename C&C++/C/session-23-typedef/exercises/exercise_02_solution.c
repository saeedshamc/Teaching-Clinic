/*
 * راه‌حل تمرین ۲ — Meter و Second و محاسبهٔ سرعت
 */
#include <stdio.h>

typedef double Meter;
typedef double Second;

static double speed_mps(Meter distance, Second time) {
    return (time > 0.0) ? distance / time : 0.0;
}

int main(void) {
    Meter distance = 100.0;
    Second time = 9.58;          /* رکورد جهانی دوی ۱۰۰ متر */

    printf("سرعت: %.2f متر بر ثانیه\n", speed_mps(distance, time));
    printf("سرعت: %.2f کیلومتر بر ساعت\n", speed_mps(distance, time) * 3.6);
    return 0;
}
