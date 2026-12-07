/*
 * راه‌حل تمرین ۲ — find_node و delete_value
 */
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

static struct Node *push_back(struct Node *head, int value) {
    struct Node *node = malloc(sizeof *node);
    if (node == NULL) {
        return head;
    }
    node->value = value;
    node->next = NULL;
    if (head == NULL) {
        return node;
    }
    struct Node *tail = head;
    while (tail->next != NULL) {
        tail = tail->next;
    }
    tail->next = node;
    return head;
}

static struct Node *find_node(struct Node *head, int value) {
    for (struct Node *p = head; p != NULL; p = p->next) {
        if (p->value == value) {
            return p;
        }
    }
    return NULL;
}

static struct Node *delete_value(struct Node *head, int value) {
    struct Node **link = &head;
    while (*link != NULL) {
        if ((*link)->value == value) {
            struct Node *victim = *link;
            *link = victim->next;
            free(victim);
            return head;
        }
        link = &(*link)->next;
    }
    return head;
}

static void print_list(const struct Node *head) {
    for (const struct Node *p = head; p != NULL; p = p->next) {
        printf("%d ", p->value);
    }
    printf("\n");
}

int main(void) {
    struct Node *head = NULL;
    for (int i = 1; i <= 5; i++) {
        head = push_back(head, i * 10);
    }
    print_list(head);

    struct Node *found = find_node(head, 30);
    printf("find(30): %s\n", found != NULL ? "پیدا شد" : "نبود");

    head = delete_value(head, 30);
    print_list(head);
    printf("find(30): %s\n", find_node(head, 30) != NULL ? "پیدا شد" : "نبود");

    while (head != NULL) {
        struct Node *next = head->next;
        free(head);
        head = next;
    }
    return 0;
}
