// جلسهٔ ۴۹ — std::variant و std::visit
// یک متغیر که یکی از چند نوع مشخص را نگه می‌دارد، با بازدید امن.
#include <iostream>
#include <string>
#include <variant>
#include <vector>

namespace {

using Value = std::variant<int, double, std::string>;

// بازدیدکننده: برای هر نوع یک operator() جداگانه.
struct Printer {
    void operator()(int value) const {
        std::cout << "  int    : " << value << "\n";
    }

    void operator()(double value) const {
        std::cout << "  double : " << value << "\n";
    }

    void operator()(const std::string& value) const {
        std::cout << "  string : " << value << "\n";
    }
};

std::string describeIndex(std::size_t index) {
    switch (index) {
        case 0:
            return "int";
        case 1:
            return "double";
        default:
            return "string";
    }
}

} // namespace

int main() {
    const std::vector<Value> values{42, 3.14, std::string("سلام"), 7};

    for (const Value& value : values) {
        std::visit(Printer{}, value);
    }

    std::cout << "  --- بررسی نوع ---\n";
    for (const Value& value : values) {
        std::cout << "  اندیس " << value.index() << " (" << describeIndex(value.index()) << ")";
        if (const auto* number = std::get_if<int>(&value)) {
            std::cout << " → مقدار صحیح " << *number;
        }
        std::cout << "\n";
    }

    const Value text = std::string("variant");
    std::cout << "  مقدار به‌صورت رشته: " << std::get<std::string>(text) << "\n";

    return 0;
}
