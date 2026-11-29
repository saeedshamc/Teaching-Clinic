// جلسهٔ ۴۵ — خطای segmentation عامدانه برای تمرین gdb
// اجرای معمولی سالم است؛ با آرگومان --crash عمداً کرش می‌کند
// تا backtrace و متغیرهای محلی را در gdb ببینیم.
#include <iostream>
#include <string>

namespace {

struct Node {
    int value;
    Node* next;
};

// پیمایش درست: تا رسیدن به nullptr.
int sumSafe(const Node* head) {
    int total = 0;
    for (const Node* p = head; p != nullptr; p = p->next) {
        total += p->value;
    }
    return total;
}

// نسخهٔ باگ‌دار: فرض می‌کند لیست همیشه یک گرهٔ پایانی با مقدار -1 دارد.
// اگر نداشته باشد، p به nullptr می‌رسد و p->value کرش می‌کند.
int sumUntilSentinel(const Node* head) {
    int total = 0;
    const Node* p = head;
    while (p->value != -1) {
        total += p->value;
        p = p->next;
    }
    return total;
}

} // namespace

int main(int argc, char* argv[]) {
    Node third{15, nullptr};
    Node second{8, &third};
    Node first{4, &second};

    std::cout << "  sumSafe = " << sumSafe(&first) << "\n";

    if (argc > 1 && std::string(argv[1]) == "--crash") {
        std::cout << "  حالت --crash: پیمایش تا sentinel (باگ عامدانه)" << std::endl;
        std::cout << "  sumUntilSentinel = " << sumUntilSentinel(&first) << std::endl;
    }

    return 0;
}
