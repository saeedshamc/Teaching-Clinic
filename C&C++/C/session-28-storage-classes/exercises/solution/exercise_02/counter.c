/* counter.c — تعریف متغیر سراسری در یک فایل */
#include "globals.h"

int shared_counter = 0;      /* تعریف واقعی، فقط یک‌بار */

void increase_counter(void) {
    shared_counter++;
}
