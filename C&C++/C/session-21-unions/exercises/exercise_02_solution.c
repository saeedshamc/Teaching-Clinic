/*
 * راه‌حل تمرین ۲ — tagged union
 */
#include <stdio.h>

enum ValueKind { VALUE_INT, VALUE_FLOAT };

struct Value {
    enum ValueKind kind;
    union {
        int as_int;
        float as_float;
    } data;
};

static void print_value(const struct Value *value) {
    switch (value->kind) {
        case VALUE_INT:
            printf("int: %d\n", value->data.as_int);
            break;
        case VALUE_FLOAT:
            printf("float: %.2f\n", value->data.as_float);
            break;
    }
}

int main(void) {
    struct Value a = {VALUE_INT, {.as_int = 42}};
    struct Value b = {VALUE_FLOAT, {.as_float = 3.5f}};

    print_value(&a);
    print_value(&b);
    return 0;
}
