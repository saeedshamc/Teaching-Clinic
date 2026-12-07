/*
 * راه‌حل تمرین ۲ — برگرداندن EINVAL برای ورودی منفی
 */
#include <errno.h>
#include <stdio.h>

static int checked_sqrt_input(int value) {
    if (value < 0) {
        errno = EINVAL;
        return -1;
    }
    return value;
}

int main(void) {
    int inputs[2] = {16, -5};

    for (int i = 0; i < 2; i++) {
        errno = 0;
        int result = checked_sqrt_input(inputs[i]);
        if (result < 0) {
            fprintf(stderr, "%d → خطا: %d (EINVAL=%d)\n",
                    inputs[i], errno, EINVAL);
        } else {
            printf("%d → معتبر\n", result);
        }
    }
    return 0;
}
