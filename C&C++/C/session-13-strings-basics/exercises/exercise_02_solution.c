/*
 * راه‌حل تمرین ۲ — شمردن تعداد یک حرف در رشته
 */

#include <stdio.h>

int count_char(const char *text, char target);

int main(void) {
    char text[128];

    printf("یک جمله بنویسید: ");
    if (fgets(text, sizeof text, stdin) == NULL) {
        return 1;
    }

    printf("تعداد حرف 'a': %d\n", count_char(text, 'a'));
    return 0;
}

int count_char(const char *text, char target) {
    int count = 0;
    for (const char *p = text; *p != '\0'; p++) {
        if (*p == target) {
            count++;
        }
    }
    return count;
}
