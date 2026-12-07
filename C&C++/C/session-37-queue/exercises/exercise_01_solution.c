/*
 * راه‌حل تمرین ۱ — صف حلقوی و گردش نشانگرها
 */
#include <stdio.h>

#define CAPACITY 4

struct Queue {
    int items[CAPACITY];
    int head;
    int tail;
    int count;
};

static int enqueue(struct Queue *q, int value) {
    if (q->count == CAPACITY) {
        return 0;
    }
    q->items[q->tail] = value;
    q->tail = (q->tail + 1) % CAPACITY;      /* برگشت به ابتدا */
    q->count++;
    return 1;
}

static int dequeue(struct Queue *q, int *out) {
    if (q->count == 0) {
        return 0;
    }
    *out = q->items[q->head];
    q->head = (q->head + 1) % CAPACITY;
    q->count--;
    return 1;
}

int main(void) {
    struct Queue q = {{0}, 0, 0, 0};
    int value = 0;

    for (int i = 1; i <= 3; i++) {
        enqueue(&q, i);
    }
    dequeue(&q, &value);
    printf("dequeue: %d (head=%d tail=%d)\n", value, q.head, q.tail);

    enqueue(&q, 4);
    printf("پس از enqueue(4): head=%d tail=%d count=%d\n", q.head, q.tail, q.count);

    printf("محتوا: ");
    while (dequeue(&q, &value)) {
        printf("%d ", value);
    }
    printf("\n");
    return 0;
}
