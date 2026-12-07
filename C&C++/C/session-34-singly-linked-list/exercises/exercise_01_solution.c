/*
 * راه‌حل تمرین ۱ — پنج prepend و چاپ معکوس
 */
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

static struct Node *prepend(struct Node *head, int value) {
    struct Node *node = malloc(sizeof *node);
    if (node == NULL) {
        return head;
    }
    node->value = value;
    node->next = head;
    return node;
}

static void print_list(const struct Node *head) {
    for (const struct Node *p = head; p != NULL; p = p->next) {
        printf("%d ", p->value);
    }
    printf("\n");
}

static void free_list(struct Node *head) {
    while (head != NULL) {
        struct Node *next = head->next;
        free(head);
        head = next;
    }
}

int main(void) {
    struct Node *head = NULL;
    for (int i = 1; i <= 5; i++) {
        head = prepend(head, i);
    }
    print_list(head);        /* 5 4 3 2 1 */
    free_list(head);
    return 0;
}
