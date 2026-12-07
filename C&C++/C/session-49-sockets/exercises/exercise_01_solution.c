/*
 * راه‌حل تمرین ۱ — کلاینت با ورودی کاربر
 * ساخت: gcc -std=c17 -Wall -Wextra -Wpedantic exercise_01_solution.c -o client
 * اجرا: ./client 127.0.0.1 8080
 */
#ifndef _POSIX_C_SOURCE
#define _POSIX_C_SOURCE 200809L
#endif

#include <arpa/inet.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <unistd.h>

int main(int argc, char *argv[]) {
    if (argc != 3) {
        fprintf(stderr, "استفاده: %s <host> <port>\n", argv[0]);
        return 1;
    }

    int sock = socket(AF_INET, SOCK_STREAM, 0);
    if (sock < 0) {
        perror("socket");
        return 1;
    }

    struct sockaddr_in server = {0};
    server.sin_family = AF_INET;
    server.sin_port = htons((unsigned short)atoi(argv[2]));
    if (inet_pton(AF_INET, argv[1], &server.sin_addr) != 1) {
        fprintf(stderr, "آدرس نامعتبر\n");
        close(sock);
        return 1;
    }
    if (connect(sock, (struct sockaddr *)&server, sizeof server) != 0) {
        perror("connect");
        close(sock);
        return 1;
    }

    char message[256];
    printf("پیام: ");
    if (fgets(message, sizeof message, stdin) == NULL) {
        close(sock);
        return 1;
    }
    message[strcspn(message, "\n")] = '\0';

    if (send(sock, message, strlen(message), 0) < 0) {
        perror("send");
    }
    close(sock);
    printf("ارسال شد: %s\n", message);
    return 0;
}
