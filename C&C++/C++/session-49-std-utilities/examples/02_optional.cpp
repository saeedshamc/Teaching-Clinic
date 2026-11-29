// جلسهٔ ۴۹ — std::optional
// «مقدار شاید وجود داشته باشد» به‌جای -1، nullptr یا پرچم جداگانه.
#include <iostream>
#include <optional>
#include <string>
#include <vector>

namespace {

// ورودی نامعتبر → nullopt؛ ورودی درست → مقدار
std::optional<int> parsePositive(const std::string& text) {
    try {
        std::size_t consumed = 0;
        const int value = std::stoi(text, &consumed);
        if (consumed != text.size() || value <= 0) {
            return std::nullopt;
        }
        return value;
    } catch (const std::invalid_argument&) {
        return std::nullopt;
    } catch (const std::out_of_range&) {
        return std::nullopt;
    }
}

std::optional<std::size_t> findIndex(const std::vector<std::string>& items,
                                     const std::string& target) {
    for (std::size_t i = 0; i < items.size(); ++i) {
        if (items[i] == target) {
            return i;
        }
    }
    return std::nullopt;
}

} // namespace

int main() {
    const std::vector<std::string> inputs{"42", "-7", "abc", "12x", "1000", ""};

    for (const std::string& input : inputs) {
        const std::optional<int> value = parsePositive(input);
        std::cout << "  ورودی \"" << input << "\" → ";
        if (value) {
            std::cout << "مقدار " << *value << "\n";
        } else {
            std::cout << "نامعتبر (nullopt)\n";
        }
    }

    const std::vector<std::string> names{"سارا", "مهدی", "رضا"};

    if (const std::optional<std::size_t> index = findIndex(names, "مهدی")) {
        std::cout << "  مهدی در اندیس " << *index << "\n";
    }

    const std::optional<std::size_t> missing = findIndex(names, "لیلا");
    std::cout << "  لیلا پیدا شد: " << (missing.has_value() ? "بله" : "خیر") << "\n";
    std::cout << "  اندیس پیش‌فرض: " << missing.value_or(999) << "\n";

    return 0;
}
