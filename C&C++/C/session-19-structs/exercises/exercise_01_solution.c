/*
 * راه‌حل تمرین ۱ — struct کتاب
 */
#include <stdio.h>

struct Book {
    char title[64];
    char author[64];
    int year;
};

int main(void) {
    struct Book book = {"برنامه‌نویسی به زبان C", "کرنیگان و ریچی", 1978};

    printf("عنوان: %s\n", book.title);
    printf("نویسنده: %s\n", book.author);
    printf("سال انتشار: %d\n", book.year);
    return 0;
}
