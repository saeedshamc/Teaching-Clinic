/*
 * راه‌حل تمرین ۲ — بزرگ‌ترین سه عدد از خط فرمان
 */
#include <stdio.h>
#include <stdlib.h>

int main(int argc, char *argv[]) {
    if (argc != 4) {
        fprintf(stderr, "استفاده: %s <a> <b> <c>\n", argv[0]);
        return 1;
    }

    long values[3];
    for (int i = 0; i < 3; i++) {
        char *end = NULL;
        values[i] = strtol(argv[i + 1], &end, 10);
        if (end == argv[i + 1] || *end != '\0') {
            fprintf(stderr, "آرگومان «%s» عدد نیست\n", argv[i + 1]);
            return 1;
        }
    }

    long max = values[0];
    for (int i = 1; i < 3; i++) {
        if (values[i] > max) {
            max = values[i];
        }
    }
    printf("بزرگ‌ترین: %ld\n", max);
    return 0;
}
