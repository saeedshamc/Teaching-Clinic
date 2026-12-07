/*
 * راه‌حل تمرین ۲ — ماکرو MAX و کامپایل شرطی
 * پرانتزها در ماکرو ضروری‌اند: بدون آن‌ها MAX(a, b + 1) * 2 نتیجهٔ اشتباه می‌دهد.
 */
#include <stdio.h>

#define MAX(a, b) (((a) > (b)) ? (a) : (b))

int main(void) {
    int a = 12, b = 27, c = 19;

    int biggest = MAX(MAX(a, b), c);
    printf("بزرگ‌ترین: %d\n", biggest);

#ifdef DEBUG
    printf("[DEBUG] a=%d b=%d c=%d\n", a, b, c);
#else
    printf("(برای دیدن مقادیر با -DDEBUG کامپایل کنید)\n");
#endif
    return 0;
}
