// stats.h — کتابخانهٔ کوچک آمار
#ifndef INVENTORY_STATS_H
#define INVENTORY_STATS_H

#include <vector>

namespace stats {

double mean(const std::vector<int>& values);
int newest(const std::vector<int>& years);

}  // namespace stats

#endif  // INVENTORY_STATS_H
