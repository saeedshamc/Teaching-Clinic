/*
 * راه‌حل تمرین ۱ — فایل ناموجود و پیام خطای سیستم
 */
#include <errno.h>
#include <stdio.h>
#include <string.h>

int main(void) {
    const char *path = "does_not_exist.txt";
    FILE *file = fopen(path, "r");

    if (file == NULL) {
        fprintf(stderr, "errno = %d\n", errno);
        perror("fopen");                       /* پیام آمادهٔ سیستم */
        fprintf(stderr, "strerror: %s\n", strerror(errno));
        return 1;
    }

    fclose(file);
    return 0;
}
