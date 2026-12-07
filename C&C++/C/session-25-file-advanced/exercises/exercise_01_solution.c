/*
 * راه‌حل تمرین ۱ — اندازهٔ فایل با fseek و ftell
 */
#include <stdio.h>

int main(void) {
    const char *path = "exercise_01_50bytes.txt";
    char content[51];

    for (int i = 0; i < 50; i++) {
        content[i] = (char)('A' + i % 26);
    }
    content[50] = '\0';

    FILE *out = fopen(path, "w");
    if (out == NULL) {
        perror("fopen");
        return 1;
    }
    fputs(content, out);
    fclose(out);

    FILE *in = fopen(path, "rb");
    if (in == NULL) {
        perror("fopen");
        return 1;
    }
    if (fseek(in, 0, SEEK_END) != 0) {
        perror("fseek");
        fclose(in);
        return 1;
    }
    long size = ftell(in);
    if (size < 0) {
        perror("ftell");
        fclose(in);
        return 1;
    }
    printf("اندازهٔ فایل: %ld بایت\n", size);
    fclose(in);
    return 0;
}
