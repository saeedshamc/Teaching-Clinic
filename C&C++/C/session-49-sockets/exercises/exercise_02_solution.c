/*
 * راه‌حل تمرین ۲ — سرور echo تا دریافت «quit»
 * ساخت: gcc -std=c17 -Wall -Wextra -Wpedantic exercise_02_solution.c -o echo
 * اجرا: ./echo 8080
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
    if (argc != 2) {
        fprintf(stderr, "استفاده: %s <port>\n", argv[0]);
        return 1;
    }

    int listener = socket(AF_INET, SOCK_STREAM, 0);
    if (listener < 0) {
        perror("socket");
        return 1;
    }
    int yes = 1;
    setsockopt(listener, SOL_SOCKET, SO_REUSEADDR, &yes, sizeof yes);

    struct sockaddr_in address = {0};
    address.sin_family = AF_INET;
    address.sin_addr.s_addr = htonl(INADDR_LOOPBACK);
    address.sin_port = htons((unsigned short)atoi(argv[1]));

    if (bind(listener, (struct sockaddr *)&address, sizeof address) != 0) {
        perror("bind");
        close(listener);
        return 1;
    }
    if (listen(listener, 4) != 0) {
        perror("listen");
        close(listener);
        return 1;
    }
    printf("سرور روی پورت %s آماده است\n", argv[1]);

    for (;;) {
        int client = accept(listener, NULL, NULL);
        if (client < 0) {
            perror("accept");
            break;
        }

        char buffer[256];
        for (;;) {
            ssize_t received = recv(client, buffer, sizeof buffer - 1, 0);
            if (received <= 0) {
                break;
            }
            buffer[received] = '\0';
            buffer[strcspn(buffer, "\r\n")] = '\0';

            if (strcmp(buffer, "quit") == 0) {
                send(client, "bye\n", 4, 0);
                break;
            }
            send(client, buffer, (size_t)received, 0);
        }
        close(client);
    }

    close(listener);
    return 0;
}
