#ifndef HTTP_H
#define HTTP_H

#include <stddef.h>

#define HTTP_MAX_PATH 512
#define HTTP_MAX_REQ  8192
#define HTTP_MAX_FILE (1u << 20)

typedef struct {
    int    total;
    int    ok;
    int    not_found;
    int    forbidden;
    int    bad_request;
    int    method_not_allowed;
    size_t bytes;
} HttpStats;

/* سوکت گوش‌دهنده روی 127.0.0.1:port؛ -1 در صورت خطا. */
int  http_listen(const char *addr, int port);

/* تا max_requests درخواست سرو می‌کند (تک‌نخی، ترتیبی). تعداد سروشده را برمی‌گرداند. */
int  http_serve(int listen_fd, int max_requests, HttpStats *stats);

/* کلاینت آزمون: فهرست درخواست‌ها را می‌فرستد و خلاصهٔ پاسخ‌ها را چاپ می‌کند. */
int  http_client(const char *addr, int port, const char *const *requests, int count);

const char *http_mime_type(const char *path);

#endif /* HTTP_H */
