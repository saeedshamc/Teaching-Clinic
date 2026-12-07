/*
 * راه‌حل تمرین ۱ — طول رشته بدون strlen
 */

#include <stdio.h>

int main(void) {
    char name[64];

    printf("نام: ");
    if (fgets(name, sizeof name, stdin) == NULL) {
        return 1;
    }

    int length = 0;
    while (name[length] != '\0' && name[length] != '\n') {
        length++;
    }
    name[length] = '\0';   /* حذف \n اگر بود */

    printf("سلام %s\n", name);
    printf("طول نام: %d\n", length);
    return 0;
}
