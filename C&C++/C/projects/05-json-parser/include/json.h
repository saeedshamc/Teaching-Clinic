#ifndef JSON_H
#define JSON_H

#include <stddef.h>

typedef enum {
    JSON_NULL,
    JSON_BOOL,
    JSON_NUMBER,
    JSON_STRING,
    JSON_ARRAY,
    JSON_OBJECT
} JsonType;

typedef struct JsonValue JsonValue;
typedef struct JsonArena JsonArena;

/* ---------- آرنا ------------------------------------------------------- */
JsonArena  *json_arena_new(size_t block_size);
void        json_arena_free(JsonArena *arena);
size_t      json_arena_used(const JsonArena *arena);
size_t      json_arena_blocks(const JsonArena *arena);

/* ---------- تجزیه ------------------------------------------------------ */
/* در صورت خطا NULL برمی‌گرداند و پیام با شمارهٔ خط/ستون در err نوشته می‌شود. */
JsonValue  *json_parse(JsonArena *arena, const char *text, char *err, size_t errcap);

/* ---------- دسترسی ----------------------------------------------------- */
const char *json_type_name(const JsonValue *v);
size_t      json_len(const JsonValue *v);
JsonValue  *json_at(const JsonValue *v, size_t index);
/* فرزند i-ام آرایه یا شیء؛ NULL اگر نوع دیگری باشد. */
JsonValue  *json_child(const JsonValue *v, size_t index);
/* کلید i-ام شیء؛ NULL اگر نوع شیء نباشد یا اندیس خارج از محدوده باشد. */
const char *json_key_at(const JsonValue *v, size_t index);
JsonValue  *json_get(const JsonValue *obj, const char *key);
int         json_bool(const JsonValue *v);
double      json_number(const JsonValue *v);
const char *json_string(const JsonValue *v);

/* ---------- چاپ -------------------------------------------------------- */
/* JSON معتبر با تورفتگی؛ تعداد بایت نوشته‌شده یا -1 اگر جا نباشد. */
int         json_dump(const JsonValue *v, char *out, size_t cap, int indent);

#endif /* JSON_H */
