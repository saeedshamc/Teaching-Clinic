/*
 * راه‌حل تمرین ۲ — آرایهٔ دانشجوها و میانگین معدل‌ها
 */
#include <stdio.h>

struct Student {
    char name[48];
    double gpa;
};

int main(void) {
    struct Student students[3] = {
        {"علی", 17.5},
        {"مریم", 19.0},
        {"رضا", 15.25},
    };

    double sum = 0.0;
    for (int i = 0; i < 3; i++) {
        printf("%-6s معدل: %.2f\n", students[i].name, students[i].gpa);
        sum += students[i].gpa;
    }
    printf("میانگین معدل‌ها: %.2f\n", sum / 3.0);
    return 0;
}
