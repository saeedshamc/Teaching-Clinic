/*
 * راه‌حل تمرین ۲ — qsort روی struct و مرتب‌سازی نزولی نمره
 */
#include <stdio.h>
#include <stdlib.h>

struct Student {
    char name[32];
    double grade;
};

static int compare_grade_desc(const void *a, const void *b) {
    const struct Student *left = a;
    const struct Student *right = b;
    if (left->grade < right->grade) {
        return 1;               /* نزولی: بزرگ‌تر اول */
    }
    if (left->grade > right->grade) {
        return -1;
    }
    return 0;
}

int main(void) {
    struct Student students[4] = {
        {"علی", 15.5},
        {"مریم", 19.25},
        {"رضا", 12.0},
        {"سارا", 17.75},
    };

    qsort(students, 4, sizeof students[0], compare_grade_desc);
    for (int i = 0; i < 4; i++) {
        printf("%d. %-6s %.2f\n", i + 1, students[i].name, students[i].grade);
    }
    return 0;
}
