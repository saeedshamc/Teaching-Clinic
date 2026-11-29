// 01_const_methods.cpp — متد const، overload بر اساس const، mutable
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o const_methods examples/01_const_methods.cpp

#include <cstddef>
#include <iostream>
#include <string>
#include <utility>
#include <vector>

class Playlist {
public:
    explicit Playlist(std::string name)
        : name_(std::move(name)) {}

    // متد const: قول می‌دهیم وضعیت شیء را تغییر ندهیم
    std::size_t size() const {
        return tracks_.size();
    }

    const std::string& name() const {
        return name_;
    }

    void add(const std::string& track) {
        tracks_.push_back(track);
    }

    // overload بر اساس const: از شیء const فقط نسخهٔ const انتخاب می‌شود
    std::string& first() {
        return tracks_.front();
    }

    const std::string& first() const {
        return tracks_.front();
    }

    // mutable: این عضو حتی در متد const قابل تغییر است
    // (شیء از دید کاربر «ثابت» می‌ماند، فقط آمار داخلی عوض می‌شود)
    std::size_t readCount() const {
        ++readCount_;
        return readCount_;
    }

private:
    std::string name_;
    std::vector<std::string> tracks_;
    mutable std::size_t readCount_ = 0;
};

// پارامتر const& فقط می‌تواند متد const صدا بزند
void describe(const Playlist& playlist) {
    std::cout << "  describe: " << playlist.name()
              << " با " << playlist.size() << " آهنگ\n";
}

int main() {
    Playlist playlist("صبح");
    playlist.add("Track A");
    playlist.add("Track B");

    const Playlist& view = playlist;   // دسترسی فقط‌خواندنی

    std::cout << "--- متدهای const روی شیء const ---\n";
    std::cout << "  نام: " << view.name() << "\n";
    std::cout << "  تعداد: " << view.size() << "\n";
    describe(view);
    describe(playlist);

    std::cout << "--- mutable ---\n";
    std::cout << "  readCount (۱): " << view.readCount() << "\n";
    std::cout << "  readCount (۲): " << view.readCount() << "\n";

    std::cout << "--- overload بر اساس const ---\n";
    playlist.first() = "Track Z";              // نسخهٔ غیر const: قابل نوشتن
    std::cout << "  playlist.first(): " << playlist.first() << "\n";
    std::cout << "  view.first()    : " << view.first() << "\n";
    // view.first() = "x";  // خطای کامپایل: بازگشت const& است

    std::cout << "--- تغییر از مسیر غیر const ---\n";
    playlist.add("Track C");
    std::cout << "  تعداد بعد از add: " << view.size() << "\n";
    return 0;
}
