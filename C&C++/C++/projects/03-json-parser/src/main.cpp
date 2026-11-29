#include <exception>
#include <iostream>
#include <string>

#include "json.h"

namespace {

void heading(const std::string& title) {
    std::cout << "\n=== " << title << " ===\n";
}

std::string withSeparators(long long value) {
    const bool negative = value < 0;
    std::string digits = std::to_string(negative ? -value : value);
    std::string out;
    int counter = 0;
    for (auto it = digits.rbegin(); it != digits.rend(); ++it) {
        if (counter != 0 && counter % 3 == 0) {
            out.push_back(',');
        }
        out.push_back(*it);
        ++counter;
    }
    if (negative) {
        out.push_back('-');
    }
    return std::string(out.rbegin(), out.rend());
}

const char* kOrder = R"json({
  "order": "ORD-1042",
  "customer": {"name": "سارا رضایی", "vip": true, "tags": ["تهران", "عمده"]},
  "items": [
    {"sku": "SKU-1001", "title": "کاغذ A4", "qty": 3, "price": 185000},
    {"sku": "SKU-2002", "title": "کارتریج 85A", "qty": 1, "price": 3200000}
  ],
  "paid": false,
  "discount": 0.1,
  "note": "تحویل: \"دربِ شمالی\"\nتماس تا ساعت ۱۶"
})json";

void showError(const std::string& label, const std::string& text) {
    try {
        json::parse(text);
        std::cout << "  " << label << ": به‌طور غیرمنتظره پذیرفته شد!\n";
    } catch (const json::JsonError& error) {
        std::cout << "  " << label << ": خط " << error.line() << ":" << error.column()
                  << " — " << error.what() << '\n';
    }
}

}  // namespace

int main() {
    heading("خواندن سند");
    json::Value order = json::parse(kOrder);
    std::cout << "  نوع ریشه: " << json::typeName(order.type()) << '\n';
    std::cout << "  تعداد کل گره‌ها: " << order.countNodes() << '\n';
    std::cout << "  کلیدهای سطح بالا (" << order.size() << "):";
    for (const std::string& key : order.keys()) {
        std::cout << ' ' << key;
    }
    std::cout << '\n';

    heading("دسترسی تودرتو");
    const json::Value& customer = order.at("customer");
    std::cout << "  مشتری: " << customer.at("name").asString()
              << "  (VIP: " << (customer.at("vip").asBool() ? "بله" : "خیر") << ")\n";
    std::cout << "  شهر: " << customer.at("tags").at(0).asString()
              << "  /  نوع خرید: " << customer.at("tags").at(1).asString() << '\n';
    std::cout << "  یادداشت: " << order.at("note").asString() << '\n';

    heading("محاسبهٔ سفارش");
    const json::Value& items = order.at("items");
    long long subtotal = 0;
    for (std::size_t i = 0; i < items.size(); ++i) {
        const json::Value& item = items.at(i);
        const long long line = item.at("qty").asInteger() * item.at("price").asInteger();
        subtotal += line;
        std::cout << "  " << item.at("sku").asString() << "  " << item.at("title").asString()
                  << "  ×" << item.at("qty").asInteger() << "  = " << withSeparators(line)
                  << '\n';
    }
    const double discountRate = order.at("discount").asNumber();
    const long long discount = static_cast<long long>(static_cast<double>(subtotal) * discountRate);
    std::cout << "  جمع اقلام: " << withSeparators(subtotal) << '\n';
    std::cout << "  تخفیف " << static_cast<int>(discountRate * 100) << "٪: "
              << withSeparators(discount) << '\n';
    std::cout << "  مبلغ نهایی: " << withSeparators(subtotal - discount) << '\n';

    heading("تغییر سند و تولید خروجی");
    order.set("paid", json::Value(true));
    order.set("total", json::Value(subtotal - discount));
    order.set("items", order.at("items"));
    std::cout << order.dump(2) << '\n';

    heading("بازگردانی (round-trip)");
    const std::string compact = order.dump(0);
    const json::Value again = json::parse(compact);
    const bool same = again.dump(0) == compact;
    std::cout << "  طول خروجی فشرده: " << compact.size() << " بایت\n";
    std::cout << "  بازخوانی و تولید دوباره یکسان است: " << (same ? "بله" : "خیر") << '\n';

    heading("کپی عمیق مستقل است");
    json::Value copy = order;
    copy.at("customer").set("name", json::Value("مینا کریمی"));
    copy.at("items").at(0).set("qty", json::Value(99));
    std::cout << "  نام در کپی: " << copy.at("customer").at("name").asString() << '\n';
    std::cout << "  نام در اصل: " << order.at("customer").at("name").asString() << '\n';
    std::cout << "  تعداد قلم اول در اصل: " << order.at("items").at(0).at("qty").asInteger()
              << '\n';

    heading("خطاهای نحوی با موقعیت");
    showError("کلید بدون نقل‌قول", "{\"a\": 1, b: 2}");
    showError("کاما اضافی", "{\"a\": [1, 2,], \"b\": 3}");
    showError("رشتهٔ ناتمام", "{\"title\": \"سلام}");
    showError("کلید تکراری", "{\"a\": 1, \"a\": 2}");
    showError("متن اضافی", "{\"a\": 1} tail");

    heading("بررسی نوع");
    try {
        order.at("items").asString();
    } catch (const std::logic_error& error) {
        std::cout << "  خطای نوع: " << error.what() << '\n';
    }
    try {
        order.at("missing");
    } catch (const std::out_of_range& error) {
        std::cout << "  خطای کلید: " << error.what() << '\n';
    }

    return 0;
}
