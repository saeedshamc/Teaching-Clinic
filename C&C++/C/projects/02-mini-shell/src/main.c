#include "shell.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define LINE_MAX_LEN 1024

static int run_script(const char *path)
{
    FILE *fp = fopen(path, "r");
    char  line[LINE_MAX_LEN];
    int   n = 0;
    int   failures = 0;

    if (fp == NULL) {
        printf("اسکریپت «%s» باز نشد\n", path);
        return -1;
    }
    while (fgets(line, (int)sizeof line, fp) != NULL) {
        ShellLine   cmd;
        char       *nl = strchr(line, '\n');
        int         status = 0;
        const char *start = line;

        if (nl != NULL) {
            *nl = '\0';
        }
        while (*start == ' ' || *start == '\t') {
            start++;
        }
        if (*start == '\0' || *start == '#') {
            continue;
        }
        n++;
        printf("\n[%d] %s\n", n, start);
        if (shell_parse(start, &cmd) != 0) {
            printf("    نحو نامعتبر: %s\n", start);
            failures++;
            continue;
        }
        if (shell_builtin(&cmd, &status)) {
            printf("    (داخلی) وضعیت: %d\n", status);
        } else {
            status = shell_run(&cmd);
            printf("    مرحله‌ها: %d | وضعیت: %d\n", cmd.count, status);
        }
        if (status != 0) {
            failures++;
        }
        shell_free(&cmd);
    }
    fclose(fp);
    printf("\n=== جمع‌بندی ===\n");
    printf("  دستور اجراشده: %d | ناموفق: %d\n", n, failures);
    return 0;
}

int main(int argc, char **argv)
{
    printf("=== mini-shell: اجرای اسکریپت ===\n");
    printf("شل کوچک: خط لوله با |، تغییر مسیر با < و >، دستورهای داخلی cd و exit\n");

    if (run_script(argc > 1 ? argv[1] : "demo.txt") < 0) {
        return EXIT_FAILURE;
    }
    return EXIT_SUCCESS;
}
