/*
 * راه‌حل تمرین ۲ — نشت در مسیر خطا و رفع آن
 * نسخهٔ نشت‌دار: هر return زودهنگام قبل از free.
 * راه‌حل: یک مسیر پاک‌سازی مشترک (goto cleanup) که همیشه اجرا می‌شود.
 */
#include <stdio.h>
#include <stdlib.h>

static int process(int fail_early) {
    int *buffer = malloc(8 * sizeof *buffer);
    if (buffer == NULL) {
        return -1;
    }

    int status = 0;
    if (fail_early) {
        status = -1;
        goto cleanup;          /* بدون پاک‌سازی، اینجا نشت می‌شد */
    }

    for (int i = 0; i < 8; i++) {
        buffer[i] = i;
    }
    printf("پردازش موفق: buffer[7] = %d\n", buffer[7]);

cleanup:
    free(buffer);
    return status;
}

int main(void) {
    int first = process(0);
    int second = process(1);
    printf("نتیجه: %d و %d\n", first, second);
    return 0;
}
