#pragma once

#include <cstdint>
#include <string>

namespace bank {

/// مبلغ پولی به‌صورت «سنت» (صدم واحد پول) نگه داشته می‌شود.
/// با double کار نمی‌کنیم چون 0.1 + 0.2 در ممیز شناور برابر 0.3 نیست و
/// در نرم‌افزار مالی این اختلاف تجمع می‌کند.
class Money {
public:
    constexpr Money() = default;
    explicit constexpr Money(std::int64_t cents) noexcept : cents_(cents) {}

    static Money fromMajor(std::int64_t units, std::int64_t cents = 0);
    static Money parse(const std::string& text);          // "12,345.67" یا "-3.5"
    static Money percentOf(Money base, double percent);   // با گرد کردن نیم‌به‌بالا

    constexpr std::int64_t cents() const noexcept { return cents_; }
    constexpr bool isZero() const noexcept { return cents_ == 0; }
    constexpr bool isNegative() const noexcept { return cents_ < 0; }
    constexpr Money abs() const noexcept { return Money(cents_ < 0 ? -cents_ : cents_); }
    double toDouble() const noexcept;
    std::string toString() const;   // "12,345.67"

    Money& operator+=(const Money& other) noexcept;
    Money& operator-=(const Money& other) noexcept;

    friend Money operator+(Money lhs, const Money& rhs) noexcept { lhs += rhs; return lhs; }
    friend Money operator-(Money lhs, const Money& rhs) noexcept { lhs -= rhs; return lhs; }
    friend bool operator==(const Money& a, const Money& b) noexcept { return a.cents_ == b.cents_; }
    friend bool operator!=(const Money& a, const Money& b) noexcept { return !(a == b); }
    friend bool operator<(const Money& a, const Money& b) noexcept { return a.cents_ < b.cents_; }
    friend bool operator>(const Money& a, const Money& b) noexcept { return b < a; }
    friend bool operator<=(const Money& a, const Money& b) noexcept { return !(b < a); }
    friend bool operator>=(const Money& a, const Money& b) noexcept { return !(a < b); }

private:
    std::int64_t cents_{0};
};

}  // namespace bank
