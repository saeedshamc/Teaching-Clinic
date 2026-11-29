// 02_const_ref_params.cpp — const& در پارامترها، بازگشت const&، constexpr
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o const_params examples/02_const_ref_params.cpp

#include <iostream>
#include <string>
#include <vector>

// ۱) const& : بدون کپی و بدون اجازهٔ تغییر
long long total(const std::vector<int>& values) {
    long long sum = 0;
    for (const int value : values) {
        sum += value;
    }
    return sum;
}

// ۲) بازگشت const& : بدون کپی، ولی مالکیت نمی‌دهیم
// خطر: اگر پارامتر موقت باشد، مرجع به دادهٔ مرده اشاره می‌کند
const std::string& longest(const std::vector<std::string>& words) {
    const std::string* best = &words.front();
    for (const std::string& word : words) {
        if (word.size() > best->size()) {
            best = &word;
        }
    }
    return *best;
}

// ۳) نوع کوچک را با مقدار بگیرید؛ کپی ارزان‌تر از یک سطح غیرمستقیم است
int doubled(int value) {
    return value * 2;
}

// ۴) constexpr: نتیجه در زمان کامپایل قابل محاسبه است
constexpr int square(int value) {
    return value * value;
}

static_assert(square(5) == 25, "square باید در زمان کامپایل کار کند");

struct Report {
    std::string title;
    std::vector<int> scores;

    // متد const که یک عضو را const& برمی‌گرداند
    const std::vector<int>& allScores() const {
        return scores;
    }

    // همان عضو، از مسیر غیر const قابل تغییر
    std::vector<int>& allScores() {
        return scores;
    }
};

int main() {
    const std::vector<int> scores{12, 17, 9, 20};
    std::cout << "--- const& پارامتر ---\n";
    std::cout << "  جمع: " << total(scores) << "\n";
    std::cout << "  جمع موقت {1,2,3}: " << total({1, 2, 3}) << "\n";   // موقت به const& می‌چسبد

    const std::vector<std::string> words{"cpp", "reference", "const"};
    std::cout << "--- بازگشت const& ---\n";
    std::cout << "  بلندترین: " << longest(words) << "\n";

    std::cout << "--- نوع کوچک با مقدار ---\n";
    std::cout << "  doubled(21): " << doubled(21) << "\n";

    std::cout << "--- constexpr ---\n";
    std::cout << "  square(12): " << square(12) << "\n";
    constexpr int compileTime = square(3) + square(4);
    static_assert(compileTime == 25, "compileTime باید ۲۵ باشد");
    std::cout << "  square(3)+square(4): " << compileTime << "\n";

    std::cout << "--- overload const روی گزارش ---\n";
    Report report{"میان‌ترم", {10, 14}};
    const Report& readOnly = report;
    std::cout << "  قبل: " << readOnly.allScores().size() << " نمره\n";
    report.allScores().push_back(18);                 // نسخهٔ غیر const
    std::cout << "  بعد: " << readOnly.allScores().size() << " نمره\n";
    return 0;
}
