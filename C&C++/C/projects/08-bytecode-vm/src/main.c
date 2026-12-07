#include "vm.h"

#include <stdio.h>
#include <stdlib.h>

static const char *SUM_TO_10 =
    "; جمع اعداد ۱ تا ۱۰\n"
    "        PUSH 0\n"
    "        STORE 0      ; sum\n"
    "        PUSH 10\n"
    "        STORE 1      ; i\n"
    "loop:   LOAD 1\n"
    "        JZ end\n"
    "        LOAD 0\n"
    "        LOAD 1\n"
    "        ADD\n"
    "        STORE 0\n"
    "        LOAD 1\n"
    "        PUSH 1\n"
    "        SUB\n"
    "        STORE 1\n"
    "        JMP loop\n"
    "end:    LOAD 0\n"
    "        PRINT\n"
    "        HALT\n";

static const char *FACTORIAL_6 =
    "; ۶! به روش تکرار\n"
    "        PUSH 1\n"
    "        STORE 0      ; acc\n"
    "        PUSH 6\n"
    "        STORE 1      ; n\n"
    "loop:   LOAD 1\n"
    "        JZ done\n"
    "        LOAD 0\n"
    "        LOAD 1\n"
    "        MUL\n"
    "        STORE 0\n"
    "        LOAD 1\n"
    "        PUSH 1\n"
    "        SUB\n"
    "        STORE 1\n"
    "        JMP loop\n"
    "done:   LOAD 0\n"
    "        PRINT\n"
    "        HALT\n";

static const char *DIVMOD =
    "; تقسیم و باقیماندهٔ ۱۷ بر ۵\n"
    "        PUSH 17\n"
    "        PUSH 5\n"
    "        DUP\n"
    "        STORE 0      ; مقسوم‌علیه\n"
    "        DIV\n"
    "        PRINT        ; ضریب\n"
    "        PUSH 17\n"
    "        LOAD 0\n"
    "        MOD\n"
    "        PRINT        ; باقیمانده\n"
    "        HALT\n";

static const char *SQUARES =
    "; مربع اعداد ۱ تا ۵ با DUP\n"
    "        PUSH 1\n"
    "        STORE 0\n"
    "loop:   LOAD 0\n"
    "        PUSH 6\n"
    "        CMPLT\n"
    "        JZ end\n"
    "        LOAD 0\n"
    "        DUP\n"
    "        MUL\n"
    "        PRINT\n"
    "        LOAD 0\n"
    "        PUSH 1\n"
    "        ADD\n"
    "        STORE 0\n"
    "        JMP loop\n"
    "end:    HALT\n";

static const char *BROKEN_DIV =
    "; تقسیم بر صفر — باید خطای زمان اجرا بدهد\n"
    "        PUSH 1\n"
    "        PUSH 0\n"
    "        DIV\n"
    "        PRINT\n"
    "        HALT\n";

static const char *INFINITE =
    "; حلقهٔ بی‌پایان — باید با حد گام متوقف شود\n"
    "spin:   JMP spin\n";

static void run(const char *title, const char *source)
{
    Program  prog;
    VMResult r;

    printf("\n=== %s ===\n", title);
    if (prog_assemble(&prog, source) != 0) {
        printf("  خطای مونتاژ: %s\n", prog.err);
        return;
    }
    printf("  بایت‌کد: %d دستور\n", prog.count);
    prog_list(&prog);
    vm_run(&prog, &r);
    printf("  گام‌های اجراشده: %ld | چاپ‌شده: %ld\n", r.steps, r.printed);
    if (r.error) {
        printf("  خطای زمان اجرا: %s\n", r.err);
    }
}

int main(void)
{
    printf("=== ماشین مجازی بایتیکد: پشته‌ای، ۱۸ دستور ===\n");
    run("جمع ۱ تا ۱۰", SUM_TO_10);
    run("فاکتوریل ۶", FACTORIAL_6);
    run("تقسیم و باقیمانده", DIVMOD);
    run("مربع ۱ تا ۵", SQUARES);
    run("تقسیم بر صفر", BROKEN_DIV);
    run("حلقهٔ بی‌پایان", INFINITE);

    printf("\n=== بررسی مونتاژ ===\n");
    {
        Program prog;

        if (prog_assemble(&prog, "PUSH 1\nFLY 2\n") != 0) {
            printf("  الگوی نادرست: %s\n", prog.err);
        }
        if (prog_assemble(&prog, "JMP nowhere\n") != 0) {
            printf("  برچسب ناموجود: %s\n", prog.err);
        }
        if (prog_assemble(&prog, "JMP\n") != 0) {
            printf("  پرش بدون آدرس: %s\n", prog.err);
        }
    }
    return EXIT_SUCCESS;
}
