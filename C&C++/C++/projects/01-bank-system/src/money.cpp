#include "money.h"

#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cctype>
#include <stdexcept>

namespace bank {

Money Money::fromMajor(std::int64_t units, std::int64_t cents) {
    if (cents <= -100 || cents >= 100) {
        throw std::invalid_argument("بخش سنت باید بین -99 و 99 باشد");
    }
    return Money(units * 100 + cents);
}

Money Money::percentOf(Money base, double percent) {
    if (percent < 0.0) {
        throw std::invalid_argument("درصد نمی‌تواند منفی باشد");
    }
    const double raw = static_cast<double>(base.cents()) * percent / 100.0;
    return Money(static_cast<std::int64_t>(std::llround(raw)));
}

Money Money::parse(const std::string& text) {
    std::string cleaned;
    cleaned.reserve(text.size());
    for (const char ch : text) {
        if (ch == ',' || ch == ' ' || ch == '\t') {
            continue;
        }
        if (ch == '.' || ch == '-' || ch == '+' || std::isdigit(static_cast<unsigned char>(ch))) {
            cleaned.push_back(ch);
        } else {
            throw std::invalid_argument("مبلغ نامعتبر است: " + text);
        }
    }
    if (cleaned.empty() || cleaned == "-" || cleaned == "+" || cleaned == ".") {
        throw std::invalid_argument("مبلغ نامعتبر است: " + text);
    }

    const std::size_t dot = cleaned.find('.');
    std::string whole = (dot == std::string::npos) ? cleaned : cleaned.substr(0, dot);
    std::string fraction = (dot == std::string::npos) ? std::string{} : cleaned.substr(dot + 1);
    if (fraction.size() > 2) {
        throw std::invalid_argument("بیش از دو رقم اعشار مجاز نیست: " + text);
    }
    while (fraction.size() < 2) {
        fraction.push_back('0');
    }

    bool negative = false;
    if (!whole.empty() && (whole.front() == '-' || whole.front() == '+')) {
        negative = whole.front() == '-';
        whole.erase(whole.begin());
    }
    if (whole.empty()) {
        whole = "0";
    }
    for (const char ch : whole) {
        if (!std::isdigit(static_cast<unsigned char>(ch))) {
            throw std::invalid_argument("مبلغ نامعتبر است: " + text);
        }
    }
    const std::int64_t units = std::stoll(whole);
    const std::int64_t cents = std::stoll(fraction);
    const std::int64_t total = units * 100 + cents;
    return Money(negative ? -total : total);
}

double Money::toDouble() const noexcept {
    return static_cast<double>(cents_) / 100.0;
}

std::string Money::toString() const {
    const bool negative = cents_ < 0;
    const unsigned long long absolute =
        static_cast<unsigned long long>(negative ? -cents_ : cents_);

    const std::string digits = std::to_string(absolute / 100ULL);
    std::string grouped;
    grouped.reserve(digits.size() + digits.size() / 3);
    int counter = 0;
    for (auto it = digits.rbegin(); it != digits.rend(); ++it) {
        if (counter == 3) {
            grouped.push_back(',');
            counter = 0;
        }
        grouped.push_back(*it);
        ++counter;
    }
    std::reverse(grouped.begin(), grouped.end());

    char fraction[8] = {};
    std::snprintf(fraction, sizeof(fraction), "%02llu", absolute % 100ULL);
    return std::string(negative ? "-" : "") + grouped + "." + fraction;
}

Money& Money::operator+=(const Money& other) noexcept {
    cents_ += other.cents_;
    return *this;
}

Money& Money::operator-=(const Money& other) noexcept {
    cents_ -= other.cents_;
    return *this;
}

}  // namespace bank
