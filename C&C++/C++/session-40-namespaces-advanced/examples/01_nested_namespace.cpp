// 01_nested_namespace.cpp — namespace تودرتو، inline namespace و ADL
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o nested examples/01_nested_namespace.cpp

#include <iostream>
#include <string>

// --- دو ماژول با نام تابع یکسان ---
namespace text {
    std::string render(const std::string& value) {
        return "<" + value + ">";
    }
}

namespace logger {
    std::string render(const std::string& value) {
        return "[" + value + "]";
    }
}

// --- namespace تودرتو با سینتکس C++17 ---
namespace app::config {
    std::string name() {
        return "Clinic";
    }

    namespace detail {          // app::config::detail
        int revision() {
            return 7;
        }
    }
}

// --- inline namespace برای نسخه‌بندی ---
namespace api {
    namespace v1 {
        std::string endpoint() {
            return "/v1/patients";
        }
    }

    inline namespace v2 {
        std::string endpoint() {
            return "/v2/patients";
        }
    }
}

// --- ADL: عملگر چاپ کنار نوع تعریف می‌شود ---
namespace geo {
    struct Point {
        double x;
        double y;
    };

    std::ostream& operator<<(std::ostream& out, const Point& point) {
        return out << "(" << point.x << ", " << point.y << ")";
    }
}

int main() {
    std::cout << "--- دو ماژول هم‌نام ---\n";
    std::cout << "  text::render: " << text::render("ali") << "\n";
    std::cout << "  logger::render: " << logger::render("ali") << "\n";

    {
        // using declaration: تنها یک نام، و تنها در همین بلوک
        using text::render;
        std::cout << "  render با using: " << render("sara") << "\n";
    }
    // اینجا نام render دیگر در دسترس نیست

    std::cout << "--- namespace تودرتو ---\n";
    std::cout << "  " << app::config::name() << " r" << app::config::detail::revision() << "\n";

    std::cout << "--- inline namespace ---\n";
    std::cout << "  api::endpoint()    : " << api::endpoint() << "\n";
    std::cout << "  api::v1::endpoint(): " << api::v1::endpoint() << "\n";
    std::cout << "  api::v2::endpoint(): " << api::v2::endpoint() << "\n";

    std::cout << "--- ADL ---\n";
    const geo::Point point{1.5, -2.0};
    std::cout << "  cout << point: " << point << "\n";   // ADL عملگر را پیدا می‌کند
    return 0;
}
