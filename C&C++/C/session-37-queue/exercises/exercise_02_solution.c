/*
 * راه‌حل تمرین ۲ — صف با لیست پیوندی
 */
#include <stdio.h>
#include <stdlib.h>

struct Node {
    int value;
    struct Node *next;
};

struct Queue {
    struct Node *head;
    struct Node *tail;
};

static void enqueue(struct Queue *q, int value) {
    struct Node *node = malloc(sizeof *node);
    if (node == NULL) {
        return;
    }
    node->value = value;
    node->next = NULL;
    if (q->tail != NULL) {
        q->tail->next = node;
    } else {
        q->head = node;
    }
    q->tail = node;
}

static int dequeue(struct Queue *q, int *out) {
    if (q->head == NULL) {
        return 0;
    }
    struct Node *victim = q->head;
    *out = victim->value;
    q->head = victim->next;
    if (q->head == NULL) {
        q->tail = NULL;
    }
    free(victim);
    return 1;
}

int main(void) {
    struct Queue q = {NULL, NULL};
    int value = 0;

    for (int i = 1; i <= 3; i++) {
        enqueue(&q, i * 100);
    }
    printf("خروجی: ");
    while (dequeue(&q, &value)) {
        printf("%d ", value);
    }
    printf("\n");
    return 0;
}
