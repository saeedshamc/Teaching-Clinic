/*
 * راه‌حل تمرین ۱ — print_any با void *
 * void * نوع را نمی‌داند؛ باید بدانیم چه چیزی در آن است تا cast درست بزنیم.
 */
#include <stdio.h>

enum Kind { KIND_INT, KIND_DOUBLE };

static void print_any(const void *data, enum Kind kind) {
    switch (kind) {
        case KIND_INT:
            printf("int: %d\n", *(const int *)data);
            break;
        case KIND_DOUBLE:
            printf("double: %.2f\n", *(const double *)data);
            break;
    }
}

int main(void) {
    int number = 42;
    double pi = 3.14159;

    print_any(&number, KIND_INT);
    print_any(&pi, KIND_DOUBLE);
    return 0;
}
