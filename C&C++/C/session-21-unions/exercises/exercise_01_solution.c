/*
 * راه‌حل تمرین ۱ — union با int و char
 * اعضا روی یک ناحیهٔ حافظه قرار می‌گیرند؛ خواندن char فقط بایت اول را
 * می‌بیند. مقدار آن به endianness سیستم بستگی دارد (روی x86 کم‌ارزش‌ترین بایت).
 */
#include <stdio.h>

union Value {
    int number;
    char first_byte;
};

int main(void) {
    union Value value;
    value.number = 65;          /* 'A' در ASCII */

    printf("number = %d\n", value.number);
    printf("first_byte = %c (کد %d)\n", value.first_byte, value.first_byte);
    printf("sizeof(union) = %zu (به اندازهٔ بزرگ‌ترین عضو)\n", sizeof value);
    return 0;
}
