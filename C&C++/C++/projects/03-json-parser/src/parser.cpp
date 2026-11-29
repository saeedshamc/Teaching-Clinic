#include "json.h"

#include <cstdlib>
#include <string>

namespace json {
namespace {

class Parser {
public:
    explicit Parser(std::string_view text) : text_(text) {}

    Value document() {
        skipSpace();
        if (eof()) {
            fail("متن خالی است");
        }
        Value value = parseValue(0);
        skipSpace();
        if (!eof()) {
            fail("دادهٔ اضافی پس از پایان مقدار");
        }
        return value;
    }

private:
    static bool isDigit(char ch) noexcept { return ch >= '0' && ch <= '9'; }

    bool eof() const noexcept { return pos_ >= text_.size(); }
    char peek() const noexcept { return eof() ? '\0' : text_[pos_]; }

    [[noreturn]] void fail(const std::string& message) const {
        std::size_t line = 1;
        std::size_t column = 1;
        for (std::size_t i = 0; i < pos_ && i < text_.size(); ++i) {
            if (text_[i] == '\n') {
                ++line;
                column = 1;
            } else {
                ++column;
            }
        }
        throw JsonError(message, line, column);
    }

    void skipSpace() {
        while (!eof()) {
            const char ch = text_[pos_];
            if (ch == ' ' || ch == '\t' || ch == '\n' || ch == '\r') {
                ++pos_;
            } else {
                return;
            }
        }
    }

    void expectLiteral(const char* literal) {
        for (const char* p = literal; *p != '\0'; ++p) {
            if (eof() || text_[pos_] != *p) {
                fail(std::string("انتظار مقدار ثابت «") + literal + "»");
            }
            ++pos_;
        }
    }

    unsigned parseHex4() {
        unsigned value = 0;
        for (int i = 0; i < 4; ++i) {
            if (eof()) {
                fail("کد \\u ناقص است");
            }
            const char ch = text_[pos_];
            unsigned digit = 0;
            if (ch >= '0' && ch <= '9') {
                digit = static_cast<unsigned>(ch - '0');
            } else if (ch >= 'a' && ch <= 'f') {
                digit = static_cast<unsigned>(ch - 'a' + 10);
            } else if (ch >= 'A' && ch <= 'F') {
                digit = static_cast<unsigned>(ch - 'A' + 10);
            } else {
                fail("رقم شانزده‌شانزدهی نامعتبر در \\u");
            }
            value = value * 16 + digit;
            ++pos_;
        }
        return value;
    }

    static void appendUtf8(std::string& out, unsigned code) {
        if (code < 0x80) {
            out.push_back(static_cast<char>(code));
        } else if (code < 0x800) {
            out.push_back(static_cast<char>(0xC0 | (code >> 6)));
            out.push_back(static_cast<char>(0x80 | (code & 0x3F)));
        } else if (code < 0x10000) {
            out.push_back(static_cast<char>(0xE0 | (code >> 12)));
            out.push_back(static_cast<char>(0x80 | ((code >> 6) & 0x3F)));
            out.push_back(static_cast<char>(0x80 | (code & 0x3F)));
        } else {
            out.push_back(static_cast<char>(0xF0 | (code >> 18)));
            out.push_back(static_cast<char>(0x80 | ((code >> 12) & 0x3F)));
            out.push_back(static_cast<char>(0x80 | ((code >> 6) & 0x3F)));
            out.push_back(static_cast<char>(0x80 | (code & 0x3F)));
        }
    }

    void appendEscaped(std::string& out) {
        unsigned code = parseHex4();
        if (code >= 0xD800 && code <= 0xDBFF) {
            if (pos_ + 1 >= text_.size() || text_[pos_] != '\\' || text_[pos_ + 1] != 'u') {
                fail("جفت کمکی یونیکد ناقص است");
            }
            pos_ += 2;
            const unsigned low = parseHex4();
            if (low < 0xDC00 || low > 0xDFFF) {
                fail("نیمهٔ دوم جفت یونیکد نامعتبر است");
            }
            code = 0x10000 + ((code - 0xD800) << 10) + (low - 0xDC00);
        } else if (code >= 0xDC00 && code <= 0xDFFF) {
            fail("نیمهٔ دوم جفت یونیکد بدون نیمهٔ اول");
        }
        appendUtf8(out, code);
    }

    std::string parseString() {
        ++pos_;  // نقل‌قول آغازین
        std::string out;
        while (true) {
            if (eof()) {
                fail("رشتهٔ بدون پایان");
            }
            const unsigned char ch = static_cast<unsigned char>(text_[pos_]);
            if (ch == '"') {
                ++pos_;
                return out;
            }
            if (ch == '\\') {
                ++pos_;
                if (eof()) {
                    fail("دنبالهٔ فرار ناقص");
                }
                const char esc = text_[pos_++];
                switch (esc) {
                    case '"': out.push_back('"'); break;
                    case '\\': out.push_back('\\'); break;
                    case '/': out.push_back('/'); break;
                    case 'b': out.push_back('\b'); break;
                    case 'f': out.push_back('\f'); break;
                    case 'n': out.push_back('\n'); break;
                    case 'r': out.push_back('\r'); break;
                    case 't': out.push_back('\t'); break;
                    case 'u': appendEscaped(out); break;
                    default:
                        --pos_;
                        fail(std::string("دنبالهٔ فرار نامعتبر «\\") + esc + "»");
                }
                continue;
            }
            if (ch < 0x20) {
                fail("نویسهٔ کنترلی خام در رشته");
            }
            out.push_back(static_cast<char>(ch));
            ++pos_;
        }
    }

    Value parseNumber() {
        const std::size_t start = pos_;
        if (peek() == '-') {
            ++pos_;
        }
        if (eof()) {
            fail("عدد ناقص است");
        }
        if (peek() == '0') {
            ++pos_;
        } else if (peek() >= '1' && peek() <= '9') {
            while (!eof() && isDigit(peek())) {
                ++pos_;
            }
        } else {
            fail("رقم نامعتبر در عدد");
        }
        if (!eof() && peek() == '.') {
            ++pos_;
            if (eof() || !isDigit(peek())) {
                fail("بخش اعشاری خالی است");
            }
            while (!eof() && isDigit(peek())) {
                ++pos_;
            }
        }
        if (!eof() && (peek() == 'e' || peek() == 'E')) {
            ++pos_;
            if (!eof() && (peek() == '+' || peek() == '-')) {
                ++pos_;
            }
            if (eof() || !isDigit(peek())) {
                fail("نما خالی است");
            }
            while (!eof() && isDigit(peek())) {
                ++pos_;
            }
        }
        const std::string slice(text_.substr(start, pos_ - start));
        return Value(std::strtod(slice.c_str(), nullptr));
    }

    Value parseArray(int depth) {
        ++pos_;  // '['
        Value result = Value::array();
        skipSpace();
        if (peek() == ']') {
            ++pos_;
            return result;
        }
        while (true) {
            skipSpace();
            result.push(parseValue(depth + 1));
            skipSpace();
            if (eof()) {
                fail("آرایهٔ بدون پایان");
            }
            if (peek() == ',') {
                ++pos_;
                continue;
            }
            if (peek() == ']') {
                ++pos_;
                return result;
            }
            fail("انتظار «,» یا «]» در آرایه");
        }
    }

    Value parseObject(int depth) {
        ++pos_;  // '{'
        Value result = Value::object();
        skipSpace();
        if (peek() == '}') {
            ++pos_;
            return result;
        }
        while (true) {
            skipSpace();
            if (eof()) {
                fail("شیء بدون پایان");
            }
            if (peek() != '"') {
                fail("کلید شیء باید رشته باشد");
            }
            const std::string key = parseString();
            if (result.contains(key)) {
                fail("کلید تکراری: " + key);
            }
            skipSpace();
            if (eof() || peek() != ':') {
                fail("انتظار «:» پس از کلید");
            }
            ++pos_;
            skipSpace();
            result.set(key, parseValue(depth + 1));
            skipSpace();
            if (eof()) {
                fail("شیء بدون پایان");
            }
            if (peek() == ',') {
                ++pos_;
                continue;
            }
            if (peek() == '}') {
                ++pos_;
                return result;
            }
            fail("انتظار «,» یا «}» در شیء");
        }
    }

    Value parseValue(int depth) {
        if (depth > 64) {
            fail("عمق تودرتویی از حد مجاز (64) بیشتر است");
        }
        if (eof()) {
            fail("پایان غیرمنتظرهٔ متن");
        }
        const char ch = peek();
        switch (ch) {
            case '{': return parseObject(depth);
            case '[': return parseArray(depth);
            case '"': return Value(parseString());
            case 't':
                expectLiteral("true");
                return Value(true);
            case 'f':
                expectLiteral("false");
                return Value(false);
            case 'n':
                expectLiteral("null");
                return Value();
            default:
                if (ch == '-' || isDigit(ch)) {
                    return parseNumber();
                }
                fail(std::string("نویسهٔ نامنتظر «") + ch + "»");
        }
    }

    std::string_view text_;
    std::size_t pos_ = 0;
};

}  // namespace

Value parse(std::string_view text) {
    Parser parser(text);
    return parser.document();
}

}  // namespace json
