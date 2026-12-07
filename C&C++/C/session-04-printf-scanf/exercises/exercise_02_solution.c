/*
 * راه‌حل تمرین ۲ — نام و سن با fgets و scanf
 * نکته: scanf برای عدد، کاراکتر \n را در بافر می‌گذارد؛ اینجا سن را هم با
 * fgets می‌خوانیم و با sscanf تبدیل می‌کنیم تا مشکل باقی‌ماندهٔ بافر پیش نیاید.
 */

#include <stdio.h>
#include <string.h>

int main(void) {
    char name[64];
    char line[64];
    int age = 0;

    printf("نام: ");
    if (fgets(name, sizeof name, stdin) == NULL) {
        return 1;
    }
    name[strcspn(name, "\n")] = '\0';   /* حذف \n */

    printf("سن: ");
    if (fgets(line, sizeof line, stdin) == NULL) {
        return 1;
    }
    if (sscanf(line, "%d", &age) != 1) {
        fprintf(stderr, "سن نامعتبر است\n");
        return 1;
    }

    printf("سلام %s، سن شما %d است\n", name, age);
    return 0;
}
