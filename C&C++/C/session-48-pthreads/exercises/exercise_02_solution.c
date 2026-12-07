/*
 * راه‌حل تمرین ۲ — شمارندهٔ مشترک بدون قفل و با قفل
 * بدون قفل، ++ شمارنده اتمیک نیست و نتیجه معمولاً کمتر از ۲٬۰۰۰٬۰۰۰ است؛
 * با mutex نتیجه دقیقاً درست می‌شود.
 * ساخت: gcc -std=c17 -Wall -Wextra -Wpedantic -pthread ...
 */
#include <pthread.h>
#include <stdio.h>

#define ITERATIONS 1000000

static long counter = 0;
static pthread_mutex_t lock = PTHREAD_MUTEX_INITIALIZER;

static void *increment_unlocked(void *arg) {
    (void)arg;
    for (int i = 0; i < ITERATIONS; i++) {
        counter++;
    }
    return NULL;
}

static void *increment_locked(void *arg) {
    (void)arg;
    for (int i = 0; i < ITERATIONS; i++) {
        pthread_mutex_lock(&lock);
        counter++;
        pthread_mutex_unlock(&lock);
    }
    return NULL;
}

static long run(void *(*fn)(void *)) {
    pthread_t a;
    pthread_t b;
    counter = 0;
    pthread_create(&a, NULL, fn, NULL);
    pthread_create(&b, NULL, fn, NULL);
    pthread_join(a, NULL);
    pthread_join(b, NULL);
    return counter;
}

int main(void) {
    printf("بدون قفل: %ld (انتظار ۲٬۰۰۰٬۰۰۰)\n", run(increment_unlocked));
    printf("با قفل:   %ld\n", run(increment_locked));
    return 0;
}
