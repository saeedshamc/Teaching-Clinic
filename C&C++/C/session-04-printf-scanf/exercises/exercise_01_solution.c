/*
 * راه‌حل تمرین ۱ — چهار عمل اصلی روی دو عدد
 */

#include <stdio.h>

int main(void) {
    double a = 0.0;
    double b = 0.0;

    printf("دو عدد وارد کنید: ");
    if (scanf("%lf %lf", &a, &b) != 2) {
        fprintf(stderr, "ورودی نامعتبر است\n");
        return 1;
    }

    printf("جمع:    %.2f\n", a + b);
    printf("تفریق:  %.2f\n", a - b);
    printf("ضرب:    %.2f\n", a * b);
    if (b == 0.0) {
        printf("تقسیم:  تقسیم بر صفر مجاز نیست\n");
    } else {
        printf("تقسیم:  %.2f\n", a / b);
    }
    return 0;
}
