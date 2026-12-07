/*
 * راه‌حل تمرین ۱ — struct تودرتو (Address داخل Person)
 */
#include <stdio.h>

struct Address {
    char street[64];
    char city[32];
    char postal_code[16];
};

struct Person {
    char name[48];
    int age;
    struct Address address;
};

int main(void) {
    struct Person person = {
        "سارا احمدی", 29,
        {"خیابان ولیعصر، پلاک ۱۲", "تهران", "1234567890"}
    };

    printf("نام: %s (%d سال)\n", person.name, person.age);
    printf("شهر: %s\n", person.address.city);
    printf("خیابان: %s\n", person.address.street);
    printf("کدپستی: %s\n", person.address.postal_code);
    return 0;
}
