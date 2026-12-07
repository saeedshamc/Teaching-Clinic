/*
 * راه‌حل تمرین ۲ — حذف گره در لیست دوطرفه با به‌روزرسانی head/tail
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

static void append(struct List *list, int value) {
    struct Node *node = malloc(sizeof *node);
    if (node == NULL) {
        return;
    }
    node->value = value;
    node->next = NULL;
    node->prev = list->tail;
    if (list->tail != NULL) {
        list->tail->next = node;
    } else {
        list->head = node;
    }
    list->tail = node;
}

static void delete_node(struct List *list, struct Node *node) {
    if (node == NULL) {
        return;
    }
    if (node->prev != NULL) {
        node->prev->next = node->next;
    } else {
        list->head = node->next;        /* حذف سر */
    }
    if (node->next != NULL) {
        node->next->prev = node->prev;
    } else {
        list->tail = node->prev;        /* حذف ته */
    }
    free(node);
}

static void print(const struct List *list) {
    for (const struct Node *p = list->head; p != NULL; p = p->next) {
        printf("%d ", p->value);
    }
    printf("\n");
}

int main(void) {
    struct List list = {NULL, NULL};
    for (int i = 1; i <= 4; i++) {
        append(&list, i * 10);
    }
    print(&list);

    delete_node(&list, list.head);          /* حذف اولین */
    print(&list);
    delete_node(&list, list.tail);          /* حذف آخرین */
    print(&list);
    return 0;
}
