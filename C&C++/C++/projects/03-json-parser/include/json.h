#pragma once

#include <cstddef>
#include <memory>
#include <stdexcept>
#include <string>
#include <string_view>
#include <vector>

namespace json {

enum class Type { Null, Bool, Number, String, Array, Object };

const char* typeName(Type type) noexcept;

/// خطای نحوی با موقعیت دقیق در متن ورودی.
class JsonError : public std::runtime_error {
public:
    JsonError(const std::string& message, std::size_t line, std::size_t column);

    std::size_t line() const noexcept { return line_; }
    std::size_t column() const noexcept { return column_; }

private:
    std::size_t line_;
    std::size_t column_;
};

/// مقدار JSON با کپی عمیق. آرایه و شیء به‌صورت مشترک نگه داشته می‌شوند تا
/// تعریف بازگشتی بدون اشاره‌گر خام و بدون UB ممکن باشد.
class Value {
public:
    Value() noexcept = default;
    Value(std::nullptr_t) noexcept {}
    explicit Value(bool value) noexcept : type_(Type::Bool), bool_(value) {}
    explicit Value(int value) noexcept : type_(Type::Number), number_(value) {}
    explicit Value(long long value) noexcept
        : type_(Type::Number), number_(static_cast<double>(value)) {}
    explicit Value(double value) noexcept : type_(Type::Number), number_(value) {}
    explicit Value(std::string value);
    explicit Value(const char* value);

    Value(const Value& other);
    Value(Value&& other) noexcept;
    Value& operator=(const Value& other);
    Value& operator=(Value&& other) noexcept;
    ~Value();

    static Value array();
    static Value object();

    Type type() const noexcept { return type_; }
    bool isNull() const noexcept { return type_ == Type::Null; }
    bool isBool() const noexcept { return type_ == Type::Bool; }
    bool isNumber() const noexcept { return type_ == Type::Number; }
    bool isString() const noexcept { return type_ == Type::String; }
    bool isArray() const noexcept { return type_ == Type::Array; }
    bool isObject() const noexcept { return type_ == Type::Object; }

    bool asBool() const;
    double asNumber() const;
    long long asInteger() const;
    const std::string& asString() const;

    /// تعداد عناصر آرایه یا شیء؛ برای سایر نوع‌ها صفر.
    std::size_t size() const noexcept;
    bool empty() const noexcept { return size() == 0; }

    // --- آرایه ---
    Value& push(Value value);
    const Value& at(std::size_t index) const;
    Value& at(std::size_t index);

    // --- شیء ---
    bool contains(const std::string& key) const;
    const Value& at(const std::string& key) const;
    Value& at(const std::string& key);
    Value& set(const std::string& key, Value value);
    bool erase(const std::string& key);

    /// کلیدها به ترتیب درج.
    std::vector<std::string> keys() const;

    // --- خروجی ---
    std::string dump(int indent = 0) const;
    std::size_t countNodes() const;

private:
    struct Array;
    struct Object;

    void require(Type expected, const char* operation) const;

    Type type_ = Type::Null;
    bool bool_ = false;
    double number_ = 0.0;
    std::string string_;
    std::shared_ptr<Array> array_;
    std::shared_ptr<Object> object_;
};

/// متن JSON را می‌خواند یا `JsonError` با شمارهٔ خط و ستون پرتاب می‌کند.
Value parse(std::string_view text);

}  // namespace json
