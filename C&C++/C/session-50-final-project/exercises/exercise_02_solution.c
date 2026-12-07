/*
 * راه‌حل تمرین ۲ — دستور search روی پایگاه‌دادهٔ فایلی
 * ساخت: gcc -std=c17 -Wall -Wextra -Wpedantic exercise_02_solution.c -o db
 * اجرا: ./db add "علی 23" / ./db search علی / ./db list
 */
#include <stdio.h>
#include <string.h>

#define PATH "exercise_02_db.txt"
#define MAX_LINE 128

static int add_record(const char *record) {
    FILE *file = fopen(PATH, "a");
    if (file == NULL) {
        perror("fopen");
        return 0;
    }
    fprintf(file, "%s\n", record);
    fclose(file);
    return 1;
}

static int search_records(const char *needle) {
    FILE *file = fopen(PATH, "r");
    if (file == NULL) {
        perror("fopen");
        return 0;
    }
    char line[MAX_LINE];
    int matches = 0;
    while (fgets(line, sizeof line, file) != NULL) {
        if (strstr(line, needle) != NULL) {
            printf("%s", line);
            matches++;
        }
    }
    fclose(file);
    printf("تعداد نتایج: %d\n", matches);
    return 1;
}

int main(int argc, char *argv[]) {
    if (argc < 2) {
        fprintf(stderr, "استفاده: %s add <record> | search <word> | list\n", argv[0]);
        return 1;
    }

    if (strcmp(argv[1], "add") == 0 && argc == 3) {
        return add_record(argv[2]) ? 0 : 1;
    }
    if (strcmp(argv[1], "search") == 0 && argc == 3) {
        return search_records(argv[2]) ? 0 : 1;
    }
    if (strcmp(argv[1], "list") == 0) {
        return search_records("") ? 0 : 1;
    }

    fprintf(stderr, "دستور نامعتبر\n");
    return 1;
}
