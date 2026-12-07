#ifndef SHELL_H
#define SHELL_H

#define SHELL_MAX_STAGES 8
#define SHELL_MAX_ARGS   32
#define SHELL_MAX_TOKENS 128

typedef struct {
    char *argv[SHELL_MAX_ARGS + 1];  /* آخرین خانه همیشه NULL برای execvp */
    int   argc;
    char *in_path;                   /* NULL یعنی stdin */
    char *out_path;                  /* NULL یعنی stdout */
} ShellStage;

typedef struct {
    ShellStage stages[SHELL_MAX_STAGES];
    int        count;
    char      *tokens[SHELL_MAX_TOKENS];  /* مالکیت توکن‌ها */
    int        ntok;
} ShellLine;

/* خط را تجزیه می‌کند. 0 موفق، -1 خطای حافظه/تعداد. */
int  shell_parse(const char *line, ShellLine *out);

/* خط تجزیه‌شده را اجرا و وضعیت خروج آخرین مرحله را برمی‌گرداند. */
int  shell_run(ShellLine *line);

void shell_free(ShellLine *line);

/* دستورهای داخلی: ۱ اگر اجرا شد (وضعیت در *status)، ۰ اگر داخلی نبود. */
int  shell_builtin(ShellLine *line, int *status);

#endif /* SHELL_H */
