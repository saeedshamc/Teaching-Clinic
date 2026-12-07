/* پرچم POSIX داخل خود منبع، تا کامپایل مستقیم با gcc هم کار کند. */
#ifndef _POSIX_C_SOURCE
#define _POSIX_C_SOURCE 200809L
#endif

#include "http.h"

#include <arpa/inet.h>
#include <errno.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <strings.h>
#include <sys/socket.h>
#include <sys/stat.h>
#include <sys/time.h>
#include <sys/types.h>
#include <unistd.h>

#define WWW_ROOT "www"

static const char *reason_phrase(int code)
{
    switch (code) {
    case 200: return "OK";
    case 400: return "Bad Request";
    case 403: return "Forbidden";
    case 404: return "Not Found";
    case 405: return "Method Not Allowed";
    case 500: return "Internal Server Error";
    default:  return "Unknown";
    }
}

const char *http_mime_type(const char *path)
{
    const char *dot = strrchr(path, '.');

    if (dot == NULL) {
        return "application/octet-stream";
    }
    if (strcasecmp(dot, ".html") == 0 || strcasecmp(dot, ".htm") == 0) {
        return "text/html; charset=utf-8";
    }
    if (strcasecmp(dot, ".css") == 0) {
        return "text/css; charset=utf-8";
    }
    if (strcasecmp(dot, ".txt") == 0) {
        return "text/plain; charset=utf-8";
    }
    if (strcasecmp(dot, ".json") == 0) {
        return "application/json; charset=utf-8";
    }
    if (strcasecmp(dot, ".png") == 0) {
        return "image/png";
    }
    if (strcasecmp(dot, ".svg") == 0) {
        return "image/svg+xml";
    }
    return "application/octet-stream";
}

static int send_all(int fd, const void *buf, size_t len)
{
    const char *p = (const char *)buf;
    size_t      off = 0;

    while (off < len) {
        ssize_t w = write(fd, p + off, len - off);
        if (w < 0) {
            if (errno == EINTR) {
                continue;
            }
            return -1;
        }
        if (w == 0) {
            return -1;
        }
        off += (size_t)w;
    }
    return 0;
}

static int send_headers(int fd, int code, const char *ctype, size_t len)
{
    char head[512];
    int  n = snprintf(head, sizeof head,
                      "HTTP/1.1 %d %s\r\n"
                      "Content-Type: %s\r\n"
                      "Content-Length: %zu\r\n"
                      "Connection: close\r\n"
                      "\r\n",
                      code, reason_phrase(code), ctype, len);

    if (n < 0 || (size_t)n >= sizeof head) {
        return -1;
    }
    return send_all(fd, head, (size_t)n);
}

static int send_error(int fd, int code, int head_only)
{
    char body[256];
    int  n;

    if (code == 405) {
        const char *msg = "HTTP/1.1 405 Method Not Allowed\r\n"
                          "Allow: GET, HEAD\r\n"
                          "Content-Type: text/plain; charset=utf-8\r\n"
                          "Content-Length: 19\r\n"
                          "Connection: close\r\n\r\n"
                          "فقط GET و HEAD مجاز است\n";
        if (head_only) {
            const char *sep = strstr(msg, "\r\n\r\n");
            size_t      hl  = (sep != NULL) ? (size_t)(sep - msg) + 4 : strlen(msg);
            return send_all(fd, msg, hl);
        }
        return send_all(fd, msg, strlen(msg));
    }
    n = snprintf(body, sizeof body,
                 "HTTP/1.1 %d %s\r\n"
                 "Content-Type: text/plain; charset=utf-8\r\n"
                 "Content-Length: 12\r\n"
                 "Connection: close\r\n\r\n"
                 "خطای %d\n",
                 code, reason_phrase(code), code);
    if (n < 0 || (size_t)n >= sizeof body) {
        return -1;
    }
    return send_all(fd, body, head_only ? (size_t)n - 8 : (size_t)n);
}

static int load_file(const char *path, char **data, size_t *len)
{
    FILE *fp;
    long  size;
    char *buf;
    size_t got;

    *data = NULL;
    *len  = 0;
    fp = fopen(path, "rb");
    if (fp == NULL) {
        return -1;
    }
    if (fseek(fp, 0, SEEK_END) != 0) {
        fclose(fp);
        return -1;
    }
    size = ftell(fp);
    if (size < 0 || (unsigned long)size > HTTP_MAX_FILE) {
        fclose(fp);
        return -1;
    }
    rewind(fp);
    buf = (char *)malloc((size_t)size + 1);
    if (buf == NULL) {
        fclose(fp);
        return -1;
    }
    got = fread(buf, 1, (size_t)size, fp);
    fclose(fp);
    buf[got] = '\0';
    *data = buf;
    *len  = got;
    return 0;
}

static int read_request(int fd, char *buf, size_t cap)
{
    size_t used = 0;

    while (used + 1 < cap) {
        ssize_t n = read(fd, buf + used, cap - 1 - used);

        if (n < 0) {
            if (errno == EINTR) {
                continue;
            }
            return -1;
        }
        if (n == 0) {
            break;
        }
        used += (size_t)n;
        buf[used] = '\0';
        if (strstr(buf, "\r\n\r\n") != NULL || strstr(buf, "\n\n") != NULL) {
            break;
        }
    }
    return (int)used;
}

/* یک درخواست را می‌خواند، سرو می‌کند و خط گزارش چاپ می‌کند. */
static void handle_connection(int fd, HttpStats *st)
{
    char  req[HTTP_MAX_REQ];
    char  method[8];
    char  target[HTTP_MAX_PATH];
    char  version[16];
    char  full[HTTP_MAX_PATH + 32];
    char *body = NULL;
    size_t body_len = 0;
    int    is_head = 0;
    int    code = 200;
    int    n;

    st->total++;
    n = read_request(fd, req, sizeof req);
    if (n <= 0 || sscanf(req, "%7s %511s %15s", method, target, version) != 3) {
        send_error(fd, 400, 0);
        st->bad_request++;
        printf("[server] درخواست نامعتبر\n");
        fflush(stdout);
        return;
    }
    if (strcmp(method, "GET") != 0 && strcmp(method, "HEAD") != 0) {
        send_error(fd, 405, 0);
        st->method_not_allowed++;
        printf("[server] %s %s -> 405\n", method, target);
        fflush(stdout);
        return;
    }
    is_head = (strcmp(method, "HEAD") == 0);
    if (target[0] != '/') {
        send_error(fd, 400, is_head);
        st->bad_request++;
        printf("[server] %s %s -> 400\n", method, target);
        fflush(stdout);
        return;
    }
    if (strstr(target, "..") != NULL) {
        send_error(fd, 403, is_head);
        st->forbidden++;
        printf("[server] %s %s -> 403 (خارج از ریشه)\n", method, target);
        fflush(stdout);
        return;
    }
    if (target[strlen(target) - 1] == '/') {
        size_t tl = strlen(target);
        if (tl + 10 >= sizeof target) {
            send_error(fd, 400, is_head);
            st->bad_request++;
            return;
        }
        memcpy(target + tl, "index.html", sizeof "index.html");
    }
    if ((size_t)snprintf(full, sizeof full, "%s%s", WWW_ROOT, target) >= sizeof full) {
        send_error(fd, 400, is_head);
        st->bad_request++;
        return;
    }
    if (load_file(full, &body, &body_len) != 0) {
        send_error(fd, 404, is_head);
        st->not_found++;
        printf("[server] %s %s -> 404\n", method, target);
        fflush(stdout);
        return;
    }
    code = 200;
    st->ok++;
    st->bytes += body_len;
    if (send_headers(fd, code, http_mime_type(full), body_len) != 0) {
        free(body);
        return;
    }
    if (!is_head) {
        send_all(fd, body, body_len);
    }
    printf("[server] %s %s -> 200 (%zu بایت، %s)\n",
           method, target, body_len, http_mime_type(full));
    fflush(stdout);
    free(body);
}

int http_listen(const char *addr, int port)
{
    int                fd;
    int                on = 1;
    struct sockaddr_in sa;

    fd = socket(AF_INET, SOCK_STREAM, 0);
    if (fd < 0) {
        return -1;
    }
    if (setsockopt(fd, SOL_SOCKET, SO_REUSEADDR, &on, sizeof on) != 0) {
        close(fd);
        return -1;
    }
    memset(&sa, 0, sizeof sa);
    sa.sin_family = AF_INET;
    sa.sin_port   = htons((unsigned short)port);
    if (inet_pton(AF_INET, addr, &sa.sin_addr) != 1) {
        close(fd);
        return -1;
    }
    if (bind(fd, (struct sockaddr *)&sa, sizeof sa) != 0 || listen(fd, 8) != 0) {
        close(fd);
        return -1;
    }
    return fd;
}

int http_serve(int listen_fd, int max_requests, HttpStats *stats)
{
    int served = 0;

    while (served < max_requests) {
        struct sockaddr_in peer;
        socklen_t          plen = sizeof peer;
        int                cfd = accept(listen_fd, (struct sockaddr *)&peer, &plen);
        struct timeval     tv;

        if (cfd < 0) {
            if (errno == EINTR) {
                continue;
            }
            break;
        }
        tv.tv_sec  = 2;
        tv.tv_usec = 0;
        (void)setsockopt(cfd, SOL_SOCKET, SO_RCVTIMEO, &tv, sizeof tv);
        handle_connection(cfd, stats);
        close(cfd);
        served++;
    }
    return served;
}

static void copy_until(const char *src, char *dst, size_t cap)
{
    size_t i = 0;

    while (src[i] != '\0' && src[i] != '\r' && src[i] != '\n' && i + 1 < cap) {
        dst[i] = src[i];
        i++;
    }
    dst[i] = '\0';
}

int http_client(const char *addr, int port, const char *const *requests, int count)
{
    char   results[8][256];
    char   buf[HTTP_MAX_REQ];
    char   status[40];
    char   mime[48];
    int    printed = 0;

    for (int i = 0; i < count; i++) {
        struct sockaddr_in sa;
        char               out[1024];
        int                fd;
        size_t             used = 0;
        char              *hdr_end;
        char              *status_line;
        char              *ctype;
        size_t             body_len = 0;

        fd = socket(AF_INET, SOCK_STREAM, 0);
        if (fd < 0) {
            return -1;
        }
        memset(&sa, 0, sizeof sa);
        sa.sin_family = AF_INET;
        sa.sin_port   = htons((unsigned short)port);
        (void)inet_pton(AF_INET, addr, &sa.sin_addr);
        if (connect(fd, (struct sockaddr *)&sa, sizeof sa) != 0) {
            close(fd);
            return -1;
        }
        (void)snprintf(out, sizeof out,
                       "%s\r\nHost: %s\r\nConnection: close\r\n\r\n",
                       requests[i], addr);
        if (send_all(fd, out, strlen(out)) != 0) {
            close(fd);
            return -1;
        }
        for (;;) {
            ssize_t n = read(fd, buf + used, sizeof buf - 1 - used);
            if (n <= 0) {
                break;
            }
            used += (size_t)n;
            if (used >= sizeof buf - 1) {
                break;
            }
        }
        close(fd);
        buf[used] = '\0';
        hdr_end = strstr(buf, "\r\n\r\n");
        status_line = buf;
        ctype = strstr(buf, "Content-Type: ");
        if (hdr_end != NULL) {
            body_len = used - (size_t)(hdr_end + 4 - buf);
        }
        if (ctype != NULL) {
            ctype += strlen("Content-Type: ");
        }
        /* کپی دستی تا طول ثابت بماند (بدون هیچ رشتهٔ بی‌کران در قالب) */
        copy_until(status_line + 9, status, sizeof status);
        copy_until(ctype != NULL ? ctype : "?", mime, sizeof mime);
        (void)snprintf(results[printed], sizeof results[0],
                       "  %-32.32s %-24.24s %6zu بایت  %s",
                       requests[i], status, body_len, mime);
        printed++;
    }
    printf("\n[client] نتیجهٔ درخواست‌ها:\n");
    for (int i = 0; i < printed; i++) {
        char *nl = strchr(results[i], '\r');

        if (nl != NULL) {
            *nl = '\0';
        }
        printf("%s\n", results[i]);
    }
    fflush(stdout);
    return 0;
}
