/*
 * راه‌حل تمرین ۲ — پرچم‌های دسترسی با بیت
 */
#include <stdio.h>

#define READ  0x1u
#define WRITE 0x2u
#define EXEC  0x4u

int main(void) {
    unsigned int perms = 0;

    perms |= READ;                       /* ست کردن */
    printf("after set READ:   %u\n", perms);
    printf("has WRITE?        %s\n", (perms & WRITE) ? "yes" : "no");

    perms |= WRITE | EXEC;               /* چند پرچم هم‌زمان */
    printf("after add:        %u\n", perms);

    perms &= ~WRITE;                     /* پاک کردن */
    printf("after clear WR:   %u\n", perms);

    perms ^= EXEC;                       /* toggle */
    printf("after toggle EXEC:%u\n", perms);
    return 0;
}
