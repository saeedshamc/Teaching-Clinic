// جلسهٔ ۴۷ — Singleton به سبک Meyers
// تنها یک نمونه از Logger وجود دارد و همه از یک نقطه به آن می‌رسند.
#include <cstddef>
#include <iostream>
#include <string>
#include <vector>

namespace {

class Logger {
public:
    // از C++11 ساخت متغیر static محلی thread-safe است،
    // پس نیازی به قفل دستی یا double-checked locking نیست.
    static Logger& instance() {
        static Logger logger;
        return logger;
    }

    void log(const std::string& message) {
        lines_.push_back(message);
    }

    void dump() const {
        for (const std::string& line : lines_) {
            std::cout << "  [log] " << line << "\n";
        }
    }

    std::size_t count() const {
        return lines_.size();
    }

    // کپی ممنوع: Singleton باید یکتا بماند.
    Logger(const Logger&) = delete;
    Logger& operator=(const Logger&) = delete;

private:
    Logger() = default;

    std::vector<std::string> lines_;
};

void doWork() {
    Logger::instance().log("کار اول انجام شد");
    Logger::instance().log("کار دوم انجام شد");
}

} // namespace

int main() {
    Logger& a = Logger::instance();
    Logger& b = Logger::instance();

    std::cout << "  همان شیء است: " << (&a == &b ? "بله" : "خیر") << "\n";

    doWork();
    a.dump();
    std::cout << "  تعداد خطوط: " << b.count() << "\n";
    return 0;
}
