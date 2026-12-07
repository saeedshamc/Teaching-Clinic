/*
 * راه‌حل تمرین ۱ — دستور داخلی echo در مینی‌شل (بدون fork)
 * ساخت: gcc -std=c17 -Wall -Wextra -Wpedantic exercise_01_solution.c -o mini
 */
#ifndef _POSIX_C_SOURCE
#define _POSIX_C_SOURCE 200809L
#endif

#include <stdio.h>
#include <string.h>

#define MAX_ARGS 16

static int is_blank(const char *text) {
    for (const char *p = text; *p != '\0'; p++) {
        if (*p != ' ' && *p != '\t' && *p != '\n') {
            return 0;
        }
    }
    return 1;
}

static int run_echo(char *args) {
    if (*args == '\0') {
        printf("\n");
        return 1;
    }
    printf("%s\n", args);       /* rest of the line, like /bin/echo */
    return 1;
}

int main(void) {
    char line[256];

    while (1) {
        printf("mini$ ");
        fflush(stdout);
        if (fgets(line, sizeof line, stdin) == NULL) {
            break;
        }
        if (is_blank(line)) {
            continue;
        }
        line[strcspn(line, "\n")] = '\0';

        if (strcmp(line, "exit") == 0) {
            break;
        }
        if (strncmp(line, "echo", 4) == 0 && (line[4] == ' ' || line[4] == '\0')) {
            run_echo(line[4] == ' ' ? line + 5 : line + 4);
            continue;
        }
        printf("دستور پشتیبانی نمی‌شود: %s\n", line);
    }
    return 0;
}
