/*
 * راه‌حل تمرین ۱ — چهار نخ و join
 * ساخت: gcc -std=c17 -Wall -Wextra -Wpedantic -pthread ...
 */
#include <pthread.h>
#include <stdint.h>
#include <stdio.h>

static void *worker(void *arg) {
    intptr_t id = (intptr_t)arg;
    printf("نخ %ld در حال اجرا\n", (long)id);
    return NULL;
}

int main(void) {
    pthread_t threads[4];

    for (intptr_t i = 0; i < 4; i++) {
        if (pthread_create(&threads[i], NULL, worker, (void *)i) != 0) {
            fprintf(stderr, "ساخت نخ %ld شکست خورد\n", (long)i);
            return 1;
        }
    }

    for (int i = 0; i < 4; i++) {
        pthread_join(threads[i], NULL);
    }
    printf("همهٔ نخ‌ها تمام شدند\n");
    return 0;
}
