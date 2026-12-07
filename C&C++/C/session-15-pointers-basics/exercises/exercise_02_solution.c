/*
 * راه‌حل تمرین ۲ — آدرس، مقدار و اندازهٔ اشاره‌گرها
 * نکته: %p انتظار void * دارد؛ آدرس را به (void *) تبدیل می‌کنیم.
 */

#include <stdio.h>

int main(void) {
    char c = 'A';
    int i = 42;
    double d = 3.5;

    printf("آدرس c = %p، مقدار c = %c\n", (void *)&c, c);
    printf("آدرس i = %p، مقدار i = %d\n", (void *)&i, i);
    printf("آدرس d = %p، مقدار d = %.1f\n", (void *)&d, d);

    printf("sizeof(char *)   = %zu\n", sizeof(char *));
    printf("sizeof(int *)    = %zu\n", sizeof(int *));
    printf("sizeof(double *) = %zu\n", sizeof(double *));
    printf("همهٔ اشاره‌گرها هم‌اندازه‌اند، چون آدرس‌اند نه داده.\n");
    return 0;
}
