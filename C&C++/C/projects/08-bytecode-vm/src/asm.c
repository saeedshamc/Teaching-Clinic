/* پرچم POSIX برای strtok_r؛ داخل منبع تا کامپایل مستقیم با gcc هم کار کند. */
#ifndef _POSIX_C_SOURCE
#define _POSIX_C_SOURCE 200809L
#endif

#include "vm.h"

#include <ctype.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX_LABELS 32

typedef struct {
    char name[32];
    int  addr;
} Label;

static int find_op(const char *name)
{
    for (size_t i = 0; i < VM_OP_COUNT; i++) {
        if (strcmp(name, VM_OP_NAMES[i]) == 0) {
            return (int)i;
        }
    }
    return -1;
}

/* عملوند می‌تواند عدد باشد یا نام برچسب (که در پاس دوم حل می‌شود). */
static int resolve(const Label *labels, int nlabels, const char *token, int *out)
{
    char *end = NULL;
    long  v;

    if (token[0] == '-' || isdigit((unsigned char)token[0])) {
        v = strtol(token, &end, 10);
        if (end != NULL && *end == '\0') {
            *out = (int)v;
            return 0;
        }
    }
    for (int i = 0; i < nlabels; i++) {
        if (strcmp(labels[i].name, token) == 0) {
            *out = labels[i].addr;
            return 0;
        }
    }
    return -1;
}

int prog_assemble(Program *prog, const char *source)
{
    Label labels[MAX_LABELS];
    int   nlabels = 0;
    int   line_no = 0;
    const char *p = source;

    prog->count   = 0;
    prog->err[0]  = '\0';

    /* پاس اول: شمارش دستورها و جمع‌آوری برچسب‌ها */
    while (*p != '\0') {
        char  line[128];
        char *hash;
        char *token;
        char *save = NULL;
        size_t len = 0;

        line_no++;
        while (*p != '\0' && *p != '\n' && len + 1 < sizeof line) {
            line[len++] = *p++;
        }
        while (*p != '\0' && *p != '\n') {
            p++;
        }
        if (*p == '\n') {
            p++;
        }
        line[len] = '\0';
        hash = strchr(line, ';');
        if (hash != NULL) {
            *hash = '\0';
        }
        token = strtok_r(line, " \t\r", &save);
        if (token == NULL) {
            continue;
        }
        if (token[strlen(token) - 1] == ':') {
            token[strlen(token) - 1] = '\0';
            if (nlabels >= MAX_LABELS) {
                (void)snprintf(prog->err, sizeof prog->err, "تعداد برچسب‌ها زیاد است");
                return -1;
            }
            (void)snprintf(labels[nlabels].name, sizeof labels[nlabels].name, "%s", token);
            labels[nlabels].addr = prog->count;
            nlabels++;
            token = strtok_r(NULL, " \t\r", &save);
            if (token == NULL) {
                continue;
            }
        }
        if (find_op(token) < 0) {
            (void)snprintf(prog->err, sizeof prog->err,
                           "خط %d: دستور ناشناخته «%s»", line_no, token);
            return -1;
        }
        prog->count++;
        if (prog->count > VM_CODE_MAX) {
            (void)snprintf(prog->err, sizeof prog->err, "برنامه بیش از %d دستور است", VM_CODE_MAX);
            return -1;
        }
    }

    /* پاس دوم: تولید بایت‌کد با حل برچسب‌ها */
    prog->count = 0;
    p           = source;
    line_no     = 0;
    while (*p != '\0') {
        char  line[128];
        char *hash;
        char *token;
        char *arg;
        char *save = NULL;
        size_t len = 0;
        int    op;
        int    operand = 0;

        line_no++;
        while (*p != '\0' && *p != '\n' && len + 1 < sizeof line) {
            line[len++] = *p++;
        }
        while (*p != '\0' && *p != '\n') {
            p++;
        }
        if (*p == '\n') {
            p++;
        }
        line[len] = '\0';
        hash = strchr(line, ';');
        if (hash != NULL) {
            *hash = '\0';
        }
        token = strtok_r(line, " \t\r", &save);
        if (token == NULL) {
            continue;
        }
        if (token[strlen(token) - 1] == ':') {
            token[strlen(token) - 1] = '\0';
            token = strtok_r(NULL, " \t\r", &save);
            if (token == NULL) {
                continue;
            }
        }
        op = find_op(token);
        arg = strtok_r(NULL, " \t\r", &save);
        if (arg != NULL) {
            if (resolve(labels, nlabels, arg, &operand) != 0) {
                (void)snprintf(prog->err, sizeof prog->err,
                               "خط %d: عملوند نامعتبر «%s»", line_no, arg);
                return -1;
            }
        }
        if ((op == OP_JMP || op == OP_JZ || op == OP_JNZ) && arg == NULL) {
            (void)snprintf(prog->err, sizeof prog->err,
                           "خط %d: پرش بدون آدرس", line_no);
            return -1;
        }
        prog->code[prog->count].op  = (unsigned char)op;
        prog->code[prog->count].arg = operand;
        prog->count++;
    }
    return 0;
}

static int has_operand(unsigned char op)
{
    return op == OP_PUSH || op == OP_LOAD || op == OP_STORE
        || op == OP_JMP || op == OP_JZ || op == OP_JNZ;
}

void prog_list(const Program *prog)
{
    for (int i = 0; i < prog->count; i++) {
        const Instr *ins = &prog->code[i];

        if (has_operand(ins->op)) {
            printf("   %03d  %-6s %d\n", i, op_name(ins->op), ins->arg);
        } else {
            printf("   %03d  %s\n", i, op_name(ins->op));
        }
    }
}
