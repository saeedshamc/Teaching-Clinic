#ifndef VM_H
#define VM_H

#define VM_STACK_MAX 64
#define VM_VARS_MAX  16
#define VM_CODE_MAX  256
#define VM_STEPS_MAX 100000

typedef enum {
    OP_PUSH = 0,
    OP_POP,
    OP_DUP,
    OP_SWAP,
    OP_ADD,
    OP_SUB,
    OP_MUL,
    OP_DIV,
    OP_MOD,
    OP_LOAD,
    OP_STORE,
    OP_JMP,
    OP_JZ,
    OP_JNZ,
    OP_CMPLT,
    OP_CMPEQ,
    OP_PRINT,
    OP_HALT
} OpCode;

/* جدول نام دستورها؛ در vm.c تعریف و در asm.c مصرف می‌شود. */
#define VM_OP_COUNT 18
#define VM_NOP      0   /* نام دستور n از VM_OP_NAMES[n] خوانده می‌شود */
extern const char *const VM_OP_NAMES[VM_OP_COUNT];

typedef struct {
    unsigned char op;
    int           arg;   /* عملوند: مقدار فوری، اندیس متغیر، یا آدرس پرش */
} Instr;

typedef struct {
    Instr code[VM_CODE_MAX];
    int   count;
    char  err[96];
} Program;

typedef struct {
    long steps;
    long printed;
    int  error;            /* 0 = بدون خطا */
    char err[96];
} VMResult;

/* مونتاژ متن به بایت‌کد. هر خط: «MNEMONIC [operand]» یا «label:». */
int  prog_assemble(Program *prog, const char *source);

/* چاپ لیست دستورها با آدرس */
void prog_list(const Program *prog);

/* اجرا با محدودیت گام */
void vm_run(const Program *prog, VMResult *out);

const char *op_name(unsigned char op);

#endif /* VM_H */
