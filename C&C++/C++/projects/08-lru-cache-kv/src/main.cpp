#include "lru_cache.h"

#include <cstdint>
#include <iostream>
#include <random>
#include <string>
#include <vector>

namespace {

std::string join(const std::vector<std::string>& items) {
    std::string out;
    for (std::size_t i = 0; i < items.size(); ++i) {
        if (i != 0) out += ", ";
        out += items[i];
    }
    return out;
}

}  // namespace

int main() {
    using cache::LruCache;

    std::cout << "=== ترتیب تخلیه در LRU (ظرفیت ۳) ===\n";
    LruCache<std::string, int> lru(3, [](const std::string& k, int v) {
        std::cout << "  تخلیه: " << k << " = " << v << '\n';
    });
    lru.put("a", 1);
    lru.put("b", 2);
    lru.put("c", 3);
    std::cout << "  کلیدها پس از درج a,b,c: " << join(lru.keys()) << '\n';

    (void)lru.get("a");  // a تازه‌ترین می‌شود
    std::cout << "  پس از get(a): " << join(lru.keys()) << '\n';

    lru.put("d", 4);  // باید b تخلیه شود، نه a
    std::cout << "  پس از put(d): " << join(lru.keys()) << '\n';
    std::cout << "  a هنوز هست؟ " << (lru.contains("a") ? "بله" : "خیر") << '\n';
    std::cout << "  b هنوز هست؟ " << (lru.contains("b") ? "بله" : "خیر") << "\n\n";

    std::cout << "=== به‌روزرسانی مقدار موجود ===\n";
    lru.put("a", 100);
    std::cout << "  a = " << lru.peek("a").value_or(-1) << '\n';
    std::cout << "  کلیدها: " << join(lru.keys()) << '\n';
    std::cout << "  اندازه: " << lru.size() << " / " << lru.capacity() << "\n\n";

    std::cout << "=== تغییر ظرفیت از ۳ به ۲ ===\n";
    lru.resize(2);
    std::cout << "  کلیدها: " << join(lru.keys()) << '\n';
    std::cout << "  تخلیه‌های کل: " << lru.stats().evictions << "\n\n";

    std::cout << "=== شبیه‌سازی بار کاری (نرخ برخورد) ===\n";
    constexpr std::size_t kUniverse = 500;
    constexpr std::size_t kRequests = 20'000;
    for (std::size_t capacity : {std::size_t{16}, std::size_t{64}, std::size_t{256}}) {
        LruCache<std::uint64_t, std::uint64_t> c(capacity);
        std::mt19937_64 rng(12345);
        std::uniform_int_distribution<std::uint64_t> hot(0, 49);      // ۵۰ کلید داغ
        std::uniform_int_distribution<std::uint64_t> cold(0, kUniverse - 1);
        std::bernoulli_distribution hottest(0.8);                     // ۸۰٪ درخواست‌ها داغ
        for (std::size_t i = 0; i < kRequests; ++i) {
            const std::uint64_t key = hottest(rng) ? hot(rng) : cold(rng);
            if (!c.get(key).has_value()) {
                c.put(key, key * 31);
            }
        }
        std::cout << "  ظرفیت " << capacity << ": برخورد " << c.stats().hits << " / " << kRequests
                  << " = " << (c.stats().hitRate() * 100.0) << "%"
                  << "، تخلیه " << c.stats().evictions << '\n';
    }

    std::cout << "\n=== مقایسه با کش بی‌حد (بالاترین حد ممکن) ===\n";
    {
        LruCache<std::uint64_t, std::uint64_t> c(kUniverse);
        std::mt19937_64 rng(12345);
        std::uniform_int_distribution<std::uint64_t> hot(0, 49);
        std::uniform_int_distribution<std::uint64_t> cold(0, kUniverse - 1);
        std::bernoulli_distribution hottest(0.8);
        for (std::size_t i = 0; i < kRequests; ++i) {
            const std::uint64_t key = hottest(rng) ? hot(rng) : cold(rng);
            if (!c.get(key).has_value()) {
                c.put(key, key * 31);
            }
        }
        std::cout << "  ظرفیت " << kUniverse << ": برخورد " << c.stats().hits
                  << " = " << (c.stats().hitRate() * 100.0) << "%"
                  << "، تخلیه " << c.stats().evictions << '\n';
    }

    std::cout << "\n=== حذف کلید و آمار ===\n";
    LruCache<int, std::string> small(2);
    small.put(1, "یک");
    small.put(2, "دو");
    (void)small.get(1);
    (void)small.get(99);  // خطا
    std::cout << "  حذف کلید ۲: " << (small.erase(2) ? "انجام شد" : "نبود") << '\n';
    std::cout << "  حذف دوبارهٔ ۲: " << (small.erase(2) ? "انجام شد" : "نبود") << '\n';
    std::cout << "  برخورد: " << small.stats().hits << "، خطا: " << small.stats().misses
              << "، نرخ برخورد: " << (small.stats().hitRate() * 100.0) << "%\n";

    return 0;
}
