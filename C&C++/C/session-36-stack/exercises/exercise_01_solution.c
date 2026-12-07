/*
 * راه‌حل تمرین ۱ — پشتهٔ آرایه‌ای، push و pop
 */
#include <stdio.h>

#define CAPACITY 8

struct Stack {
    int items[CAPACITY];
    int top;                    /* اندیس اولین خانهٔ آزاد */
};

static int push(struct Stack *stack, int value) {
    if (stack->top >= CAPACITY) {
        return 0;
    }
    stack->items[stack->top++] = value;
    return 1;
}

static int pop(struct Stack *stack, int *out) {
    if (stack->top == 0) {
        return 0;
    }
    *out = stack->items[--stack->top];
    return 1;
}

int main(void) {
    struct Stack stack = {{0}, 0};

    for (int i = 1; i <= 5; i++) {
        if (!push(&stack, i)) {
            printf("پشته پر است\n");
        }
    }

    int value = 0;
    printf("خروجی pop: ");
    while (pop(&stack, &value)) {
        printf("%d ", value);
    }
    printf("\n");
    return 0;
}
