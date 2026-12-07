#include "json.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/* ---------- آرنا ------------------------------------------------------- */

typedef struct ArenaBlock {
    struct ArenaBlock *next;
    size_t             used;
    size_t             cap;
    unsigned char      data[];
} ArenaBlock;

struct JsonArena {
    ArenaBlock *head;
    size_t      block;
    size_t      blocks;
    size_t      used;
};

JsonArena *json_arena_new(size_t block_size)
{
    JsonArena *a = (JsonArena *)calloc(1, sizeof *a);

    if (a == NULL) {
        return NULL;
    }
    a->block = (block_size < 64) ? 64 : block_size;
    return a;
}

void json_arena_free(JsonArena *arena)
{
    ArenaBlock *b;

    if (arena == NULL) {
        return;
    }
    b = arena->head;
    while (b != NULL) {
        ArenaBlock *next = b->next;

        free(b);
        b = next;
    }
    free(arena);
}

size_t json_arena_used(const JsonArena *arena)
{
    return arena ? arena->used : 0;
}

size_t json_arena_blocks(const JsonArena *arena)
{
    return arena ? arena->blocks : 0;
}

static void *arena_alloc(JsonArena *a, size_t n)
{
    ArenaBlock *b;
    size_t      aligned = (n + 7u) & ~(size_t)7u;

    for (b = a->head; b != NULL; b = b->next) {
        if (b->cap - b->used >= aligned) {
            void *p = b->data + b->used;

            b->used += aligned;
            a->used += aligned;
            return p;
        }
    }
    {
        size_t cap = (aligned > a->block) ? aligned : a->block;
        ArenaBlock *nb = (ArenaBlock *)malloc(sizeof *nb + cap);

        if (nb == NULL) {
            return NULL;
        }
        nb->cap  = cap;
        nb->used = aligned;
        nb->next = a->head;
        a->head  = nb;
        a->blocks++;
        a->used += aligned;
        return nb->data;
    }
}

/* ---------- مقدارها ---------------------------------------------------- */

struct JsonValue {
    JsonType type;
    union {
        int    boolean;
        double number;
        struct {
            const char *s;
            size_t      len;
        } string;
        struct {
            JsonValue **items;
            size_t      count;
        } array;
        struct {
            const char **keys;
            JsonValue  **vals;
            size_t       count;
        } object;
    } u;
};

const char *json_type_name(const JsonValue *v)
{
    if (v == NULL) {
        return "null";
    }
    switch (v->type) {
    case JSON_NULL:   return "null";
    case JSON_BOOL:   return "bool";
    case JSON_NUMBER: return "number";
    case JSON_STRING: return "string";
    case JSON_ARRAY:  return "array";
    case JSON_OBJECT: return "object";
    }
    return "?";
}

size_t json_len(const JsonValue *v)
{
    if (v == NULL) {
        return 0;
    }
    if (v->type == JSON_ARRAY) {
        return v->u.array.count;
    }
    if (v->type == JSON_OBJECT) {
        return v->u.object.count;
    }
    if (v->type == JSON_STRING) {
        return v->u.string.len;
    }
    return 0;
}

JsonValue *json_at(const JsonValue *v, size_t index)
{
    if (v == NULL || v->type != JSON_ARRAY || index >= v->u.array.count) {
        return NULL;
    }
    return v->u.array.items[index];
}

JsonValue *json_child(const JsonValue *v, size_t index)
{
    if (v == NULL) {
        return NULL;
    }
    if (v->type == JSON_ARRAY) {
        return (index < v->u.array.count) ? v->u.array.items[index] : NULL;
    }
    if (v->type == JSON_OBJECT) {
        return (index < v->u.object.count) ? v->u.object.vals[index] : NULL;
    }
    return NULL;
}

const char *json_key_at(const JsonValue *v, size_t index)
{
    if (v == NULL || v->type != JSON_OBJECT || index >= v->u.object.count) {
        return NULL;
    }
    return v->u.object.keys[index];
}

JsonValue *json_get(const JsonValue *obj, const char *key)
{
    if (obj == NULL || obj->type != JSON_OBJECT || key == NULL) {
        return NULL;
    }
    for (size_t i = 0; i < obj->u.object.count; i++) {
        if (strcmp(obj->u.object.keys[i], key) == 0) {
            return obj->u.object.vals[i];
        }
    }
    return NULL;
}

int json_bool(const JsonValue *v)
{
    return (v != NULL && v->type == JSON_BOOL) ? v->u.boolean : 0;
}

double json_number(const JsonValue *v)
{
    return (v != NULL && v->type == JSON_NUMBER) ? v->u.number : 0.0;
}

const char *json_string(const JsonValue *v)
{
    return (v != NULL && v->type == JSON_STRING) ? v->u.string.s : NULL;
}

/* ---------- تجزیه ------------------------------------------------------ */

typedef struct {
    JsonArena  *arena;
    const char *src;
    size_t      pos;
    size_t      len;
    char       *err;
    size_t      errcap;
    int         failed;
} Parser;

static void fail(Parser *p, const char *msg)
{
    size_t line = 1;
    size_t col  = 1;

    if (p->failed) {
        return;
    }
    p->failed = 1;
    for (size_t i = 0; i < p->pos && i < p->len; i++) {
        if (p->src[i] == '\n') {
            line++;
            col = 1;
        } else {
            col++;
        }
    }
    if (p->err != NULL && p->errcap > 0) {
        (void)snprintf(p->err, p->errcap, "%s (خط %zu، ستون %zu)", msg, line, col);
    }
}

static void skip_ws(Parser *p)
{
    while (p->pos < p->len) {
        char c = p->src[p->pos];

        if (c == ' ' || c == '\t' || c == '\n' || c == '\r') {
            p->pos++;
        } else {
            break;
        }
    }
}

static int peek(Parser *p)
{
    return (p->pos < p->len) ? (unsigned char)p->src[p->pos] : -1;
}

static int utf8_put(char *out, unsigned int cp)
{
    if (cp < 0x80u) {
        out[0] = (char)cp;
        return 1;
    }
    if (cp < 0x800u) {
        out[0] = (char)(0xC0u | (cp >> 6));
        out[1] = (char)(0x80u | (cp & 0x3Fu));
        return 2;
    }
    out[0] = (char)(0xE0u | (cp >> 12));
    out[1] = (char)(0x80u | ((cp >> 6) & 0x3Fu));
    out[2] = (char)(0x80u | (cp & 0x3Fu));
    return 3;
}

static const char *parse_string_raw(Parser *p)
{
    size_t start;
    size_t cap;
    char  *buf;
    size_t len = 0;

    if (peek(p) != '"') {
        fail(p, "انتظار رشته بود");
        return NULL;
    }
    p->pos++;
    start = p->pos;
    /* طول حداکثر برابر باقی ورودی است؛ پس یک تخصیص کافی است */
    cap = p->len - start + 1;
    buf = (char *)arena_alloc(p->arena, cap);
    if (buf == NULL) {
        fail(p, "حافظه تمام شد");
        return NULL;
    }
    while (p->pos < p->len) {
        char c = p->src[p->pos++];

        if (c == '"') {
            buf[len] = '\0';
            return buf;
        }
        if (c == '\\') {
            char e;

            if (p->pos >= p->len) {
                fail(p, "رشتهٔ ناتمام");
                return NULL;
            }
            e = p->src[p->pos++];
            switch (e) {
            case '"':  buf[len++] = '"';  break;
            case '\\': buf[len++] = '\\'; break;
            case '/':  buf[len++] = '/';  break;
            case 'b':  buf[len++] = '\b'; break;
            case 'f':  buf[len++] = '\f'; break;
            case 'n':  buf[len++] = '\n'; break;
            case 'r':  buf[len++] = '\r'; break;
            case 't':  buf[len++] = '\t'; break;
            case 'u': {
                unsigned int cp = 0;

                if (p->pos + 4 > p->len) {
                    fail(p, "\\u ناقص");
                    return NULL;
                }
                for (int i = 0; i < 4; i++) {
                    char h = p->src[p->pos + (size_t)i];
                    unsigned int d;

                    if (h >= '0' && h <= '9') {
                        d = (unsigned int)(h - '0');
                    } else if (h >= 'a' && h <= 'f') {
                        d = (unsigned int)(h - 'a' + 10);
                    } else if (h >= 'A' && h <= 'F') {
                        d = (unsigned int)(h - 'A' + 10);
                    } else {
                        fail(p, "رقم هگز نامعتبر در \\u");
                        return NULL;
                    }
                    cp = cp * 16u + d;
                }
                p->pos += 4;
                if (cp >= 0xD800u && cp <= 0xDFFFu) {
                    cp = '?';  /* جفت سوروگیت پشتیبانی نمی‌شود */
                }
                len += (size_t)utf8_put(buf + len, cp);
                break;
            }
            default:
                fail(p, "کاراکتر فرار ناشناخته");
                return NULL;
            }
            continue;
        }
        if ((unsigned char)c < 0x20u) {
            fail(p, "کاراکتر کنترلی داخل رشته");
            return NULL;
        }
        buf[len++] = c;
    }
    fail(p, "رشتهٔ بدون بستن");
    return NULL;
}

static JsonValue *new_value(Parser *p, JsonType type)
{
    JsonValue *v = (JsonValue *)arena_alloc(p->arena, sizeof *v);

    if (v == NULL) {
        fail(p, "حافظه تمام شد");
        return NULL;
    }
    memset(v, 0, sizeof *v);
    v->type = type;
    return v;
}

static JsonValue *parse_value(Parser *p, int depth);

static JsonValue *parse_number(Parser *p)
{
    JsonValue *v;
    char      *end = NULL;
    double     d = strtod(p->src + p->pos, &end);

    if (end == p->src + p->pos) {
        fail(p, "عدد نامعتبر");
        return NULL;
    }
    p->pos = (size_t)(end - p->src);
    v = new_value(p, JSON_NUMBER);
    if (v != NULL) {
        v->u.number = d;
    }
    return v;
}

static JsonValue *parse_array(Parser *p, int depth)
{
    JsonValue *v = new_value(p, JSON_ARRAY);
    JsonValue *item;
    JsonValue **items;
    size_t     cap = 8;
    size_t     count = 0;

    if (v == NULL) {
        return NULL;
    }
    items = (JsonValue **)arena_alloc(p->arena, cap * sizeof *items);
    if (items == NULL) {
        fail(p, "حافظه تمام شد");
        return NULL;
    }
    p->pos++;  /* [ */
    skip_ws(p);
    if (peek(p) == ']') {
        p->pos++;
        v->u.array.items = items;
        v->u.array.count = 0;
        return v;
    }
    for (;;) {
        item = parse_value(p, depth + 1);
        if (item == NULL) {
            return NULL;
        }
        if (count == cap) {
            JsonValue **grown = (JsonValue **)arena_alloc(p->arena, cap * 2 * sizeof *grown);

            if (grown == NULL) {
                fail(p, "حافظه تمام شد");
                return NULL;
            }
            memcpy(grown, items, count * sizeof *items);
            items = grown;
            cap *= 2;
        }
        items[count++] = item;
        skip_ws(p);
        if (peek(p) == ',') {
            p->pos++;
            skip_ws(p);
            continue;
        }
        if (peek(p) == ']') {
            p->pos++;
            break;
        }
        fail(p, "انتظار ',' یا ']' بود");
        return NULL;
    }
    v->u.array.items = items;
    v->u.array.count = count;
    return v;
}

static JsonValue *parse_object(Parser *p, int depth)
{
    JsonValue   *v = new_value(p, JSON_OBJECT);
    const char **keys;
    JsonValue  **vals;
    size_t       cap = 8;
    size_t       count = 0;

    if (v == NULL) {
        return NULL;
    }
    keys = (const char **)arena_alloc(p->arena, cap * sizeof *keys);
    vals = (JsonValue **)arena_alloc(p->arena, cap * sizeof *vals);
    if (keys == NULL || vals == NULL) {
        fail(p, "حافظه تمام شد");
        return NULL;
    }
    p->pos++;  /* { */
    skip_ws(p);
    if (peek(p) == '}') {
        p->pos++;
        v->u.object.keys  = keys;
        v->u.object.vals  = vals;
        v->u.object.count = 0;
        return v;
    }
    for (;;) {
        const char *key;
        JsonValue  *val;

        skip_ws(p);
        key = parse_string_raw(p);
        if (key == NULL) {
            return NULL;
        }
        skip_ws(p);
        if (peek(p) != ':') {
            fail(p, "انتظار ':' بعد از کلید بود");
            return NULL;
        }
        p->pos++;
        val = parse_value(p, depth + 1);
        if (val == NULL) {
            return NULL;
        }
        if (count == cap) {
            const char **gk = (const char **)arena_alloc(p->arena, cap * 2 * sizeof *gk);
            JsonValue  **gv = (JsonValue **)arena_alloc(p->arena, cap * 2 * sizeof *gv);

            if (gk == NULL || gv == NULL) {
                fail(p, "حافظه تمام شد");
                return NULL;
            }
            memcpy(gk, keys, count * sizeof *keys);
            memcpy(gv, vals, count * sizeof *vals);
            keys = gk;
            vals = gv;
            cap *= 2;
        }
        keys[count] = key;
        vals[count] = val;
        count++;
        skip_ws(p);
        if (peek(p) == ',') {
            p->pos++;
            continue;
        }
        if (peek(p) == '}') {
            p->pos++;
            break;
        }
        fail(p, "انتظار ',' یا '}' بود");
        return NULL;
    }
    v->u.object.keys  = keys;
    v->u.object.vals  = vals;
    v->u.object.count = count;
    return v;
}

static JsonValue *parse_value(Parser *p, int depth)
{
    JsonValue *v;

    if (depth > 200) {
        fail(p, "عمق تودرتگی بیش از حد");
        return NULL;
    }
    skip_ws(p);
    switch (peek(p)) {
    case '{':
        return parse_object(p, depth);
    case '[':
        return parse_array(p, depth);
    case '"': {
        const char *s = parse_string_raw(p);

        if (s == NULL) {
            return NULL;
        }
        v = new_value(p, JSON_STRING);
        if (v != NULL) {
            v->u.string.s   = s;
            v->u.string.len = strlen(s);
        }
        return v;
    }
    case 't':
        if (p->pos + 4 <= p->len && memcmp(p->src + p->pos, "true", 4) == 0) {
            p->pos += 4;
            v = new_value(p, JSON_BOOL);
            if (v != NULL) {
                v->u.boolean = 1;
            }
            return v;
        }
        break;
    case 'f':
        if (p->pos + 5 <= p->len && memcmp(p->src + p->pos, "false", 5) == 0) {
            p->pos += 5;
            v = new_value(p, JSON_BOOL);
            return v;
        }
        break;
    case 'n':
        if (p->pos + 4 <= p->len && memcmp(p->src + p->pos, "null", 4) == 0) {
            p->pos += 4;
            return new_value(p, JSON_NULL);
        }
        break;
    case -1:
        fail(p, "پایان غیرمنتظرهٔ ورودی");
        return NULL;
    default:
        if (peek(p) == '-' || (peek(p) >= '0' && peek(p) <= '9')) {
            return parse_number(p);
        }
        break;
    }
    fail(p, "مقدار نامعتبر (انتظار عدد، رشته، true/false/null، آرایه یا شیء)");
    return NULL;
}

JsonValue *json_parse(JsonArena *arena, const char *text, char *err, size_t errcap)
{
    Parser     p;
    JsonValue *v;

    if (arena == NULL || text == NULL) {
        return NULL;
    }
    memset(&p, 0, sizeof p);
    p.arena  = arena;
    p.src    = text;
    p.len    = strlen(text);
    p.err    = err;
    p.errcap = errcap;
    if (err != NULL && errcap > 0) {
        err[0] = '\0';
    }
    v = parse_value(&p, 0);
    if (v == NULL) {
        return NULL;
    }
    skip_ws(&p);
    if (p.pos != p.len) {
        fail(&p, "دادهٔ اضافی بعد از مقدار");
        return NULL;
    }
    return v;
}

/* ---------- چاپ -------------------------------------------------------- */

typedef struct {
    char  *out;
    size_t cap;
    size_t used;
    int    overflow;
} Writer;

static void w_char(Writer *w, char c)
{
    if (w->used + 1 >= w->cap) {
        w->overflow = 1;
        return;
    }
    w->out[w->used++] = c;
}

static void w_raw(Writer *w, const char *s, size_t n)
{
    for (size_t i = 0; i < n; i++) {
        w_char(w, s[i]);
    }
}

static void w_str(Writer *w, const char *s)
{
    w_char(w, '"');
    for (const char *p = s; *p != '\0'; p++) {
        unsigned char c = (unsigned char)*p;

        switch (c) {
        case '"':  w_raw(w, "\\\"", 2); break;
        case '\\': w_raw(w, "\\\\", 2); break;
        case '\n': w_raw(w, "\\n", 2);  break;
        case '\r': w_raw(w, "\\r", 2);  break;
        case '\t': w_raw(w, "\\t", 2);  break;
        default:
            if (c < 0x20u) {
                char esc[7];

                (void)snprintf(esc, sizeof esc, "\\u%04x", c);
                w_raw(w, esc, 6);
            } else {
                w_char(w, (char)c);
            }
        }
    }
    w_char(w, '"');
}

static void indent(Writer *w, int level, int step)
{
    w_char(w, '\n');
    for (int i = 0; i < level * step; i++) {
        w_char(w, ' ');
    }
}

static void dump_value(Writer *w, const JsonValue *v, int level, int step)
{
    if (v == NULL) {
        w_raw(w, "null", 4);
        return;
    }
    switch (v->type) {
    case JSON_NULL:
        w_raw(w, "null", 4);
        break;
    case JSON_BOOL:
        if (v->u.boolean) {
            w_raw(w, "true", 4);
        } else {
            w_raw(w, "false", 5);
        }
        break;
    case JSON_NUMBER: {
        char buf[40];
        int  n = snprintf(buf, sizeof buf, "%.15g", v->u.number);

        if (n > 0) {
            w_raw(w, buf, (size_t)n);
        }
        break;
    }
    case JSON_STRING:
        w_str(w, v->u.string.s);
        break;
    case JSON_ARRAY:
        if (v->u.array.count == 0) {
            w_raw(w, "[]", 2);
            break;
        }
        w_char(w, '[');
        for (size_t i = 0; i < v->u.array.count; i++) {
            if (step > 0) {
                indent(w, level + 1, step);
            }
            dump_value(w, v->u.array.items[i], level + 1, step);
            if (i + 1 < v->u.array.count) {
                w_char(w, ',');
            }
        }
        if (step > 0) {
            indent(w, level, step);
        }
        w_char(w, ']');
        break;
    case JSON_OBJECT:
        if (v->u.object.count == 0) {
            w_raw(w, "{}", 2);
            break;
        }
        w_char(w, '{');
        for (size_t i = 0; i < v->u.object.count; i++) {
            if (step > 0) {
                indent(w, level + 1, step);
            }
            w_str(w, v->u.object.keys[i]);
            w_char(w, ':');
            if (step > 0) {
                w_char(w, ' ');
            }
            dump_value(w, v->u.object.vals[i], level + 1, step);
            if (i + 1 < v->u.object.count) {
                w_char(w, ',');
            }
        }
        if (step > 0) {
            indent(w, level, step);
        }
        w_char(w, '}');
        break;
    }
}

int json_dump(const JsonValue *v, char *out, size_t cap, int indent_step)
{
    Writer w;

    if (out == NULL || cap == 0) {
        return -1;
    }
    w.out      = out;
    w.cap      = cap;
    w.used     = 0;
    w.overflow = 0;
    dump_value(&w, v, 0, indent_step);
    if (w.overflow) {
        out[0] = '\0';
        return -1;
    }
    out[w.used] = '\0';
    return (int)w.used;
}
