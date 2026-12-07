/*
 * راه‌حل تمرین ۲ — ذخیرهٔ نام و سن چند نفر و نمایش دوباره
 * برای قطعی بودن، ورودی نمونه در آرایه آمده است؛ در نسخهٔ تعاملی
 * همین ساختار را با fgets/sscanf از کاربر پر کنید.
 */
#include <stdio.h>

struct Person {
    char name[48];
    int age;
};

int main(void) {
    const char *path = "exercise_02_people.txt";
    struct Person people[3] = {
        {"علی", 23},
        {"مریم", 31},
        {"رضا", 19},
    };

    FILE *out = fopen(path, "w");
    if (out == NULL) {
        perror("fopen");
        return 1;
    }
    for (int i = 0; i < 3; i++) {
        fprintf(out, "%s %d\n", people[i].name, people[i].age);
    }
    fclose(out);

    FILE *in = fopen(path, "r");
    if (in == NULL) {
        perror("fopen");
        return 1;
    }
    char name[48];
    int age = 0;
    printf("محتوای فایل:\n");
    while (fscanf(in, "%47s %d", name, &age) == 2) {
        printf("- %s (%d سال)\n", name, age);
    }
    fclose(in);
    return 0;
}
