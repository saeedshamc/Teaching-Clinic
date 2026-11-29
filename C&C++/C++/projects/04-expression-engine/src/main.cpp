#include <cmath>
#include <iomanip>
#include <iostream>
#include <map>
#include <sstream>
#include <string>

#include "expression.h"

namespace {

void heading(const std::string& title) {
    std::cout << "\n=== " << title << " ===\n";
}

std::string fixed(double value, int precision = 6) {
    std::ostringstream out;
    out << std::fixed << std::setprecision(precision) << value;
    return out.str();
}

void showParseError(const std::string& text) {
    try {
        expr::Expression::parse(text);
        std::cout << "  «" << text << "» → بدون خطا پذیرفته شد\n";
    } catch (const expr::ParseError& error) {
        std::cout << "  " << text << "\n  " << std::string(error.position(), ' ') << "^ "
                  << error.what() << '\n';
    }
}

}  // namespace

int main() {
    heading("تقدم عملگرها");
    struct Case {
        const char* text;
    };
    const Case cases[] = {
        {"2 + 3 * 4 ^ 2 - 10 / 5"},
        {"(2 + 3) * 4"},
        {"2 ^ 3 ^ 2"},
        {"-2 ^ 2"},
        {"abs(-7) + sqrt(16)"},
        {"max(3, 9, 4) - min(1, 5)"},
        {"1e3 / 4"},
    };
    for (const Case& item : cases) {
        const expr::Expression parsed = expr::Expression::parse(item.text);
        std::cout << "  " << item.text << "\n    = " << parsed.evaluate() << '\n';
        std::cout << "    RPN: " << parsed.toRpn() << '\n';
    }

    heading("متغیرها و ثابت‌ها");
    const expr::Expression formula = expr::Expression::parse("x * sin(x) + pi / 4");
    std::cout << "  عبارت: " << formula.toInfix() << '\n';
    std::cout << "  متغیرهای آزاد:";
    for (const std::string& name : formula.variables()) {
        std::cout << ' ' << name;
    }
    std::cout << '\n';
    std::cout << "  x = 1 → " << fixed(formula.evaluate({{"x", 1.0}})) << '\n';
    std::cout << "  x = 0 → " << fixed(formula.evaluate({{"x", 0.0}})) << '\n';

    heading("ساده‌سازی جبری");
    const expr::Expression messy = expr::Expression::parse("0 * x + 1 * y + (z - z) + 2 ^ 0");
    std::cout << "  پیش از ساده‌سازی: " << messy.toInfix() << '\n';
    std::cout << "  پس از ساده‌سازی:  " << messy.simplified().toInfix() << '\n';
    std::cout << "  ثابت است؟ " << (messy.simplified().isConstant() ? "بله" : "خیر") << '\n';
    std::cout << "  با y=5: " << messy.simplified().evaluate({{"y", 5.0}}) << '\n';

    heading("مشتق نمادین");
    const expr::Expression source = expr::Expression::parse("(x^3 + 2*x) * sin(x)");
    const expr::Expression d = source.derivative("x");
    std::cout << "  f(x) = " << source.toInfix() << '\n';
    std::cout << "  f'(x) = " << d.toInfix() << '\n';
    std::cout << "  RPN: " << d.toRpn() << '\n';

    const double x = 0.7;
    const double analytic = d.evaluate({{"x", x}});
    const double h = 1e-6;
    const double numeric = (source.evaluate({{"x", x + h}}) - source.evaluate({{"x", x - h}})) /
                           (2.0 * h);
    std::cout << "  f'(0.7) نمادین: " << fixed(analytic) << '\n';
    std::cout << "  f'(0.7) عددی:   " << fixed(numeric) << '\n';
    std::cout << "  اختلاف:         " << fixed(std::fabs(analytic - numeric), 9) << '\n';

    heading("مشتق دوم");
    const expr::Expression second = d.derivative("x");
    std::cout << "  f''(x) = " << second.toInfix() << '\n';
    std::cout << "  f''(0.7) = " << fixed(second.evaluate({{"x", 0.7}})) << '\n';

    heading("مشتق زنجیره‌ای");
    const expr::Expression nested = expr::Expression::parse("sin(x^2) + ln(x)");
    const expr::Expression nd = nested.derivative("x");
    std::cout << "  g(x) = " << nested.toInfix() << '\n';
    std::cout << "  g'(x) = " << nd.toInfix() << '\n';
    std::cout << "  g'(1.5) = " << fixed(nd.evaluate({{"x", 1.5}})) << '\n';

    heading("خطاهای نحوی با نشانگر");
    showParseError("2 + ");
    showParseError("sin(1, 2)");
    showParseError("foo(1)");
    showParseError("2 ** 3");
    showParseError("(1 + 2");

    heading("خطاهای زمان ارزیابی");
    const char* runtimeErrors[] = {"1 / 0", "sqrt(-4)", "ln(0)", "x + y"};
    for (const char* text : runtimeErrors) {
        try {
            const double value = expr::Expression::parse(text).evaluate({{"x", 2.0}});
            std::cout << "  «" << text << "» → " << value << '\n';
        } catch (const expr::EvalError& error) {
            std::cout << "  «" << text << "» → EvalError: " << error.what() << '\n';
        }
    }

    return 0;
}
