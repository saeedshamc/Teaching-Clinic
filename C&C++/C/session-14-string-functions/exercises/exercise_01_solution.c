/*
 * راه‌حل تمرین ۱ — مقایسهٔ دو رشته با strcmp
 */

#include <stdio.h>
#include <string.h>

int main(void) {
    char first[64];
    char second[64];

    printf("رشتهٔ اول: ");
    if (fgets(first, sizeof first, stdin) == NULL) {
        return 1;
    }
    printf("رشتهٔ دوم: ");
    if (fgets(second, sizeof second, stdin) == NULL) {
        return 1;
    }

    first[strcspn(first, "\n")] = '\0';
    second[strcspn(second, "\n")] = '\0';

    int result = strcmp(first, second);
    if (result < 0) {
        printf("«%s» از «%s» کوچک‌تر است\n", first, second);
    } else if (result > 0) {
        printf("«%s» از «%s» بزرگ‌تر است\n", first, second);
    } else {
        printf("دو رشته برابرند\n");
    }
    return 0;
}
