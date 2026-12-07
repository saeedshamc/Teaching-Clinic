#include "vm.h"

#include <stdio.h>
#include <string.h>

const char *const VM_OP_NAMES[VM_OP_COUNT] = {
    "PUSH", "POP", "DUP", "SWAP", "ADD", "SUB", "MUL", "DIV", "MOD",
    "LOAD", "STORE", "JMP", "JZ", "JNZ", "CMPLT", "CMPEQ", "PRINT", "HALT"
};

const char *op_name(unsigned char op)
{
    if (op >= VM_OP_COUNT) {
        return "?";
    }
    return VM_OP_NAMES[op];
}

static void set_error(VMResult *r, const char *msg)
{
    if (r->error == 0) {
        r->error = 1;
        (void)snprintf(r->err, sizeof r->err, "%s", msg);
    }
}

void vm_run(const Program *prog, VMResult *out)
{
    long stack[VM_STACK_MAX];
    long vars[VM_VARS_MAX];
    int  sp = 0;
    int  pc = 0;

    memset(vars, 0, sizeof vars);
    memset(out, 0, sizeof *out);

    while (pc >= 0 && pc < prog->count) {
        const Instr *ins = &prog->code[pc];
        long a, b;

        if (out->steps >= VM_STEPS_MAX) {
            set_error(out, "حد گام‌ها رد شد (حلقهٔ بی‌پایان؟)");
            return;
        }
        out->steps++;
        pc++;

        switch (ins->op) {
        case OP_PUSH:
            if (sp >= VM_STACK_MAX) {
                set_error(out, "سرریز پشته");
                return;
            }
            stack[sp++] = ins->arg;
            break;
        case OP_POP:
            if (sp == 0) {
                set_error(out, "پشته خالی است (POP)");
                return;
            }
            sp--;
            break;
        case OP_DUP:
            if (sp == 0) {
                set_error(out, "پشته خالی است (DUP)");
                return;
            }
            if (sp >= VM_STACK_MAX) {
                set_error(out, "سرریز پشته (DUP)");
                return;
            }
            stack[sp] = stack[sp - 1];
            sp++;
            break;
        case OP_SWAP:
            if (sp < 2) {
                set_error(out, "برای SWAP دو عنصر لازم است");
                return;
            }
            a = stack[sp - 1];
            stack[sp - 1] = stack[sp - 2];
            stack[sp - 2] = a;
            break;
        case OP_ADD:
        case OP_SUB:
        case OP_MUL:
        case OP_DIV:
        case OP_MOD:
        case OP_CMPLT:
        case OP_CMPEQ:
            if (sp < 2) {
                set_error(out, "عملگر دودویی به دو عملوند نیاز دارد");
                return;
            }
            b = stack[--sp];
            a = stack[sp - 1];
            switch (ins->op) {
            case OP_ADD:   stack[sp - 1] = a + b; break;
            case OP_SUB:   stack[sp - 1] = a - b; break;
            case OP_MUL:   stack[sp - 1] = a * b; break;
            case OP_DIV:
                if (b == 0) {
                    set_error(out, "تقسیم بر صفر");
                    return;
                }
                stack[sp - 1] = a / b;
                break;
            case OP_MOD:
                if (b == 0) {
                    set_error(out, "باقیمانده بر صفر");
                    return;
                }
                stack[sp - 1] = a % b;
                break;
            case OP_CMPLT: stack[sp - 1] = (a < b) ? 1 : 0; break;
            default:       stack[sp - 1] = (a == b) ? 1 : 0; break;
            }
            break;
        case OP_LOAD:
            if (ins->arg < 0 || ins->arg >= VM_VARS_MAX) {
                set_error(out, "اندیس متغیر خارج از محدوده (LOAD)");
                return;
            }
            if (sp >= VM_STACK_MAX) {
                set_error(out, "سرریز پشته");
                return;
            }
            stack[sp++] = vars[ins->arg];
            break;
        case OP_STORE:
            if (ins->arg < 0 || ins->arg >= VM_VARS_MAX) {
                set_error(out, "اندیس متغیر خارج از محدوده (STORE)");
                return;
            }
            if (sp == 0) {
                set_error(out, "پشته خالی است (STORE)");
                return;
            }
            vars[ins->arg] = stack[--sp];
            break;
        case OP_JMP:
            if (ins->arg < 0 || ins->arg >= prog->count) {
                set_error(out, "آدرس پرش خارج از برنامه");
                return;
            }
            pc = ins->arg;
            break;
        case OP_JZ:
        case OP_JNZ:
            if (sp == 0) {
                set_error(out, "پشته خالی است (پرش شرطی)");
                return;
            }
            a = stack[--sp];
            if ((ins->op == OP_JZ && a == 0) || (ins->op == OP_JNZ && a != 0)) {
                if (ins->arg < 0 || ins->arg >= prog->count) {
                    set_error(out, "آدرس پرش خارج از برنامه");
                    return;
                }
                pc = ins->arg;
            }
            break;
        case OP_PRINT:
            if (sp == 0) {
                set_error(out, "پشته خالی است (PRINT)");
                return;
            }
            printf("    خروجی: %ld\n", stack[--sp]);
            out->printed++;
            break;
        case OP_HALT:
            return;
        default:
            set_error(out, "دستور ناشناخته");
            return;
        }
    }
    if (sp != 0) {
        set_error(out, "برنامه با پشتهٔ غیرخالی تمام شد");
    }
}
