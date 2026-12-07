/*
 * راه‌حل تمرین ۲ — ذخیره و بازخوانی struct با fwrite/fread
 */
#include <stdio.h>

struct Student {
    char name[32];
    int age;
};

int main(void) {
    const char *path = "exercise_02_students.bin";
    struct Student students[2] = {
        {"سارا", 22},
        {"امیر", 24},
    };

    FILE *out = fopen(path, "wb");
    if (out == NULL) {
        perror("fopen");
        return 1;
    }
    size_t written = fwrite(students, sizeof students[0], 2, out);
    fclose(out);
    printf("نوشته شد: %zu رکورد\n", written);

    struct Student loaded[2];
    FILE *in = fopen(path, "rb");
    if (in == NULL) {
        perror("fopen");
        return 1;
    }
    size_t read = fread(loaded, sizeof loaded[0], 2, in);
    fclose(in);

    printf("خوانده شد: %zu رکورد\n", read);
    for (size_t i = 0; i < read; i++) {
        printf("- %s (%d سال)\n", loaded[i].name, loaded[i].age);
    }
    return 0;
}
