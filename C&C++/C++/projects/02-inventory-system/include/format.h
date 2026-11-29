#pragma once

#include <string>

namespace inventory {

/// قالب‌بندی اعداد با جداکنندهٔ هزارگان، مستقل از locale سیستم.
std::string formatNumber(long long value);

/// حروف بزرگ لاتین را کوچک می‌کند (برای جستجوی بی‌حساس به حروف).
std::string toLowerAscii(std::string text);

bool containsIgnoreCase(const std::string& haystack, const std::string& needle);

std::string trim(const std::string& text);

}  // namespace inventory
