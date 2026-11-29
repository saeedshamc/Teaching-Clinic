// stats.cpp — پیاده‌سازی کتابخانهٔ آمار
#include "stats.h"

#include <cstddef>

namespace stats {

double mean(const std::vector<int>& values) {
    if (values.empty()) {
        return 0.0;
    }

    double sum = 0.0;
    for (const int value : values) {
        sum += value;
    }
    return sum / static_cast<double>(values.size());
}

int newest(const std::vector<int>& years) {
    if (years.empty()) {
        return 0;
    }

    int best = years.front();
    for (const int year : years) {
        if (year > best) {
            best = year;
        }
    }
    return best;
}

}  // namespace stats
