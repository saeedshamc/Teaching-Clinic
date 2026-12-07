/*
 * راه‌حل تمرین ۲ — الحاق امن با strcpy و strcat
 */

#include <stdio.h>
#include <string.h>

int main(void) {
    char first[32];
    char second[32];
    char result[64];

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

    if (strlen(first) + strlen(second) + 1 > sizeof result) {
        fprintf(stderr, "نتیجه در بافر جا نمی‌شود\n");
        return 1;
    }

    strcpy(result, first);
    strcat(result, second);
    printf("نتیجهٔ الحاق: %s\n", result);
    return 0;
}
