/*
 * راه‌حل تمرین ۲ — بررسی تعادل پرانتزها با پشته
 */
#include <stdio.h>
#include <string.h>

static int is_balanced(const char *text) {
    char stack[128];
    int top = 0;

    for (const char *p = text; *p != '\0'; p++) {
        if (*p == '(' || *p == '[' || *p == '{') {
            stack[top++] = *p;
        } else if (*p == ')' || *p == ']' || *p == '}') {
            if (top == 0) {
                return 0;
            }
            char open = stack[--top];
            if ((*p == ')' && open != '(') ||
                (*p == ']' && open != '[') ||
                (*p == '}' && open != '{')) {
                return 0;
            }
        }
    }
    return top == 0;
}

int main(void) {
    const char *tests[] = {
        "{[()]}",
        "(a + b) * (c - d)",
        "([)]",
        "(((",
    };

    for (size_t i = 0; i < sizeof tests / sizeof tests[0]; i++) {
        printf("%-22s → %s\n", tests[i],
               is_balanced(tests[i]) ? "متوازن" : "نامتوازن");
    }
    return 0;
}
