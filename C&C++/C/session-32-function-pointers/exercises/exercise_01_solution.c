/*
 * راه‌حل تمرین ۱ — add/sub/mul با اشاره‌گر تابع
 */
#include <stdio.h>

static int add(int a, int b) { return a + b; }
static int sub(int a, int b) { return a - b; }
static int mul(int a, int b) { return a * b; }

int main(void) {
    int (*ops[3])(int, int) = {add, sub, mul};
    const char *names[3] = {"add", "sub", "mul"};

    for (int i = 0; i < 3; i++) {
        printf("%s(7, 3) = %d\n", names[i], ops[i](7, 3));
    }
    return 0;
}
