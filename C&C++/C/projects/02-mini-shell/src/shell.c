/* پرچم POSIX داخل خود منبع تعریف می‌شود تا کامپایل مستقیم با gcc هم کار کند
 * (به‌علاوهٔ فلگ Makefile). */
#ifndef _POSIX_C_SOURCE
#define _POSIX_C_SOURCE 200809L
#endif

#include "shell.h"

#include <errno.h>
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/types.h>
#include <sys/wait.h>
#include <unistd.h>

/* ---------- تجزیه‌گر --------------------------------------------------- */

static int is_operator(char c)
{
    return c == '|' || c == '<' || c == '>';
}

/* یک توکن از ابتدای *pp می‌خواند و در *out (حافظهٔ تازه) می‌گذارد.
 * کوتیشن‌ها حذف می‌شوند تا «متن با فاصله» یک آرگومان بماند. */
static int next_token(const char **pp, char **out)
{
    const char *p = *pp;
    char        buf[512];
    size_t      len = 0;

    *out = NULL;
    while (*p == ' ' || *p == '\t' || *p == '\r') {
        p++;
    }
    if (*p == '\0' || *p == '\n') {
        *pp = p;
        return 0;
    }
    if (is_operator(*p)) {
        buf[0] = *p;
        buf[1] = '\0';
        p++;
        *out = strdup(buf);
        *pp  = p;
        return (*out == NULL) ? -1 : 1;
    }
    while (*p != '\0' && *p != '\n' && *p != ' ' && *p != '\t' && !is_operator(*p)) {
        if (*p == '\'' || *p == '"') {
            char quote = *p++;
            while (*p != '\0' && *p != quote) {
                if (len + 2 < sizeof buf) {
                    buf[len++] = *p;
                }
                p++;
            }
            if (*p == quote) {
                p++;
            }
        } else if (*p == '\\' && p[1] != '\0') {
            p++;
            if (len + 2 < sizeof buf) {
                buf[len++] = *p;
            }
            p++;
        } else {
            if (len + 2 < sizeof buf) {
                buf[len++] = *p;
            }
            p++;
        }
    }
    buf[len] = '\0';
    *out = strdup(buf);
    *pp  = p;
    return (*out == NULL) ? -1 : 1;
}

int shell_parse(const char *line, ShellLine *out)
{
    const char *p = line;
    int         rc;

    memset(out, 0, sizeof *out);
    out->count = 1;
    for (;;) {
        char *tok = NULL;

        rc = next_token(&p, &tok);
        if (rc < 0) {
            shell_free(out);
            return -1;
        }
        if (rc == 0) {
            break;
        }
        if (out->ntok >= SHELL_MAX_TOKENS) {
            free(tok);
            shell_free(out);
            return -1;
        }
        out->tokens[out->ntok++] = tok;
    }
    /* توکن‌ها را به مرحله‌ها و مسیرها نسبت می‌دهیم */
    for (int i = 0; i < out->ntok; i++) {
        char *tok = out->tokens[i];
        ShellStage *st = &out->stages[out->count - 1];

        if (strcmp(tok, "|") == 0) {
            if (out->count >= SHELL_MAX_STAGES || st->argc == 0) {
                shell_free(out);
                return -1;
            }
            out->count++;
            continue;
        }
        if (strcmp(tok, "<") == 0 || strcmp(tok, ">") == 0) {
            int is_in = (tok[0] == '<');
            if (i + 1 >= out->ntok || st->argc == 0) {
                shell_free(out);
                return -1;
            }
            if (is_in) {
                st->in_path = out->tokens[++i];
            } else {
                st->out_path = out->tokens[++i];
            }
            continue;
        }
        if (st->argc >= SHELL_MAX_ARGS) {
            shell_free(out);
            return -1;
        }
        st->argv[st->argc++] = tok;
    }
    for (int i = 0; i < out->count; i++) {
        out->stages[i].argv[out->stages[i].argc] = NULL;
    }
    return 0;
}

void shell_free(ShellLine *line)
{
    for (int i = 0; i < line->ntok; i++) {
        free(line->tokens[i]);
    }
    line->ntok  = 0;
    line->count = 0;
}

/* ---------- دستورهای داخلی -------------------------------------------- */

int shell_builtin(ShellLine *line, int *status)
{
    ShellStage *st = &line->stages[0];

    if (line->count != 1 || st->argc == 0) {
        return 0;
    }
    if (strcmp(st->argv[0], "cd") == 0) {
        const char *target = (st->argc > 1) ? st->argv[1] : getenv("HOME");
        if (target == NULL || chdir(target) != 0) {
            fprintf(stderr, "cd: %s: %s\n", target ? target : "?", strerror(errno));
            *status = 1;
        } else {
            *status = 0;
        }
        return 1;
    }
    if (strcmp(st->argv[0], "exit") == 0) {
        *status = (st->argc > 1) ? atoi(st->argv[1]) : 0;
        return 1;
    }
    return 0;
}

/* ---------- اجرای خط لوله --------------------------------------------- */

int shell_run(ShellLine *line)
{
    pid_t  pids[SHELL_MAX_STAGES];
    int    prev_read = -1;
    int    status = 0;

    fflush(stdout);
    fflush(stderr);

    for (int i = 0; i < line->count; i++) {
        ShellStage *st = &line->stages[i];
        int pipefd[2] = { -1, -1 };
        pid_t pid;

        if (i + 1 < line->count && pipe(pipefd) != 0) {
            perror("pipe");
            if (prev_read != -1) {
                close(prev_read);
            }
            return 1;
        }
        pid = fork();
        if (pid < 0) {
            perror("fork");
            if (prev_read != -1) {
                close(prev_read);
            }
            return 1;
        }
        if (pid == 0) {
            int fd;

            if (prev_read != -1) {
                dup2(prev_read, STDIN_FILENO);
                close(prev_read);
            }
            if (pipefd[1] != -1) {
                close(pipefd[0]);
                dup2(pipefd[1], STDOUT_FILENO);
                close(pipefd[1]);
            }
            if (st->in_path != NULL) {
                fd = open(st->in_path, O_RDONLY);
                if (fd < 0) {
                    fprintf(stderr, "%s: %s\n", st->in_path, strerror(errno));
                    _exit(1);
                }
                dup2(fd, STDIN_FILENO);
                close(fd);
            }
            if (st->out_path != NULL) {
                fd = open(st->out_path, O_WRONLY | O_CREAT | O_TRUNC, 0644);
                if (fd < 0) {
                    fprintf(stderr, "%s: %s\n", st->out_path, strerror(errno));
                    _exit(1);
                }
                dup2(fd, STDOUT_FILENO);
                close(fd);
            }
            execvp(st->argv[0], st->argv);
            fprintf(stderr, "%s: دستور پیدا نشد\n", st->argv[0]);
            _exit(127);
        }
        pids[i] = pid;
        if (prev_read != -1) {
            close(prev_read);
        }
        if (pipefd[1] != -1) {
            close(pipefd[1]);
        }
        prev_read = pipefd[0];
    }
    if (prev_read != -1) {
        close(prev_read);
    }
    for (int i = 0; i < line->count; i++) {
        int st = 0;

        if (waitpid(pids[i], &st, 0) < 0) {
            continue;
        }
        if (WIFEXITED(st)) {
            status = WEXITSTATUS(st);
        } else if (WIFSIGNALED(st)) {
            status = 128 + WTERMSIG(st);
        }
    }
    return status;
}
