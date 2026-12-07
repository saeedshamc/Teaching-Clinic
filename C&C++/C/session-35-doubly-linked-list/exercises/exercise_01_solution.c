/*
 * راه‌حل تمرین ۱ — لیست دوطرفه و پیمایش از هر دو سر
 */
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *prev;
    struct Node *next;
};

struct List {
    struct Node *head;
    struct Node *tail;
};

static void prepend(struct List *list, int value) {
    struct Node *node = malloc(sizeof *node);
    if (node == NULL) {
        return;
    }
    node->value = value;
    node->prev = NULL;
    node->next = list->head;
    if (list->head != NULL) {
        list->head->prev = node;
    } else {
        list->tail = node;
    }
    list->head = node;
}

static void print_forward(const struct List *list) {
    for (const struct Node *p = list->head; p != NULL; p = p->next) {
        printf("%d ", p->value);
    }
    printf("\n");
}

static void print_backward(const struct List *list) {
    for (const struct Node *p = list->tail; p != NULL; p = p->prev) {
        printf("%d ", p->value);
    }
    printf("\n");
}

int main(void) {
    struct List list = {NULL, NULL};
    for (int i = 1; i <= 4; i++) {
        prepend(&list, i);
    }
    printf("از ابتدا: ");
    print_forward(&list);
    printf("از انتها: ");
    print_backward(&list);
    return 0;
}
