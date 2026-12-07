#ifndef _POSIX_C_SOURCE
#define _POSIX_C_SOURCE 200809L
#endif

#include "http.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/types.h>
#include <sys/wait.h>
#include <time.h>
#include <unistd.h>

static const char *const REQUESTS[] = {
    "GET /index.html HTTP/1.1",
    "GET /data.txt HTTP/1.1",
    "GET /style.css HTTP/1.1",
    "GET /missing.txt HTTP/1.1",
    "GET /../Makefile HTTP/1.1",
    "POST /index.html HTTP/1.1",
    "HEAD /style.css HTTP/1.1",
};

int main(int argc, char **argv)
{
    const char *addr = "127.0.0.1";
    int         port = 8087;
    int         listen_fd;
    HttpStats   stats;
    pid_t       client;
    int         count = (int)(sizeof REQUESTS / sizeof REQUESTS[0]);
    int         status = 0;

    for (int i = 1; i < argc; i++) {
        if (strcmp(argv[i], "--port") == 0 && i + 1 < argc) {
            port = atoi(argv[++i]);
        }
    }
    memset(&stats, 0, sizeof stats);
    listen_fd = http_listen(addr, port);
    if (listen_fd < 0) {
        perror("listen");
        return EXIT_FAILURE;
    }
    printf("=== سرور HTTP: %s:%d، ریشه: ./www ===\n", addr, port);
    printf("درخواست‌های آزمون: %d\n", count);
    fflush(stdout);

    client = fork();
    if (client < 0) {
        perror("fork");
        close(listen_fd);
        return EXIT_FAILURE;
    }
    if (client == 0) {
        int rc;

        /* کمی صبر تا والد در accept باشد (به‌جای SLEEP تصادفی، یک عقب‌نشینی کوتاه) */
        struct timespec ts = { 0, 20000000L };
        (void)nanosleep(&ts, NULL);
        rc = http_client(addr, port, REQUESTS, count);
        exit(rc == 0 ? EXIT_SUCCESS : EXIT_FAILURE);
    }
    (void)http_serve(listen_fd, count, &stats);
    close(listen_fd);
    (void)waitpid(client, &status, 0);

    printf("\n=== آمار سرویس‌دهی ===\n");
    printf("  کل درخواست: %d\n", stats.total);
    printf("  200 OK: %d | 404: %d | 403: %d | 405: %d | 400: %d\n",
           stats.ok, stats.not_found, stats.forbidden,
           stats.method_not_allowed, stats.bad_request);
    printf("  بایت بدنهٔ ارسالی: %zu\n", stats.bytes);
    printf("  وضعیت کلاینت آزمون: %d\n", WIFEXITED(status) ? WEXITSTATUS(status) : -1);
    return EXIT_SUCCESS;
}
