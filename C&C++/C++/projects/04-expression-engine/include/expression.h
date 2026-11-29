#pragma once

#include <cstddef>
#include <map>
#include <memory>
#include <stdexcept>
#include <string>
#include <string_view>
#include <vector>

namespace expr {

class Node;

/// خطای نحوی با جای دقیق نویسه در متن.
class ParseError : public std::runtime_error {
public:
    ParseError(const std::string& message, std::size_t position);
    std::size_t position() const noexcept { return position_; }

private:
    std::size_t position_;
};

/// خطای زمان ارزیابی: تقسیم بر صفر، دامنهٔ تابع، متغیر بی‌مقدار.
class EvalError : public std::runtime_error {
public:
    using std::runtime_error::runtime_error;
};

/// عبارت ریاضی تغییرناپذیر (immutable) با درخت نحو انتزاعی مشترک.
class Expression {
public:
    Expression();
    ~Expression();

    /// عبارت را می‌خواند یا `ParseError` با موقعیت پرتاب می‌کند.
    static Expression parse(std::string_view text);

    double evaluate(const std::map<std::string, double>& variables = {}) const;

    /// نمایش در ترتیب معکوس لهستانی (برای بررسی موتور پشت‌صحنه).
    std::string toRpn() const;
    /// نمایش با پرانتزگذاری کامل و بدون ابهام.
    std::string toInfix() const;

    /// نام متغیرهای آزاد، یکتا و مرتب.
    std::vector<std::string> variables() const;

    /// مشتق نمادین نسبت به متغیر داده‌شده (با ساده‌سازی).
    Expression derivative(const std::string& variable) const;
    /// ساده‌سازی جبری: پخش ثابت‌ها، حذف همانی‌ها.
    Expression simplified() const;

    bool isConstant() const;

private:
    explicit Expression(std::shared_ptr<Node> root);

    std::shared_ptr<const Node> root_;
};

struct Canonical {
    std::string text;
    bool constant;
};

}  // namespace expr
