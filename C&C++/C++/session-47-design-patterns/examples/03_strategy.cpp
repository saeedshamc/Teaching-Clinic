// جلسهٔ ۴۷ — الگوی Strategy با std::function
// رفتار محاسبهٔ قیمت در زمان اجرا قابل تعویض است، بدون if زنجیره‌ای.
#include <functional>
#include <iostream>
#include <string>
#include <utility>

namespace {

using PriceStrategy = std::function<double(double)>;

class Checkout {
public:
    explicit Checkout(PriceStrategy strategy) : strategy_(std::move(strategy)) {}

    void setStrategy(PriceStrategy strategy) {
        strategy_ = std::move(strategy);
    }

    double finalPrice(double amount) const {
        return strategy_(amount);
    }

private:
    PriceStrategy strategy_;
};

double normalPrice(double amount) {
    return amount;
}

} // namespace

int main() {
    const double amount = 200000.0;

    Checkout checkout(normalPrice);
    std::cout << "  بدون تخفیف: " << checkout.finalPrice(amount) << "\n";

    checkout.setStrategy([](double price) { return price * 0.9; });
    std::cout << "  تخفیف ۱۰٪: " << checkout.finalPrice(amount) << "\n";

    checkout.setStrategy([](double price) { return price * 0.75 + 5000.0; });
    std::cout << "  مشتری ویژه: " << checkout.finalPrice(amount) << "\n";

    return 0;
}
