#pragma once

#include <cstddef>
#include <functional>
#include <iterator>
#include <list>
#include <optional>
#include <stdexcept>
#include <unordered_map>
#include <utility>
#include <vector>

namespace cache {

/// آمار برخورد/خطا و تعداد تخلیه‌ها.
struct Stats {
    std::size_t hits = 0;
    std::size_t misses = 0;
    std::size_t evictions = 0;

    std::size_t lookups() const noexcept { return hits + misses; }
    double hitRate() const noexcept {
        return lookups() == 0 ? 0.0 : static_cast<double>(hits) / static_cast<double>(lookups());
    }
};

/// کش LRU با دسترسی O(1) برای get و put.
template <typename Key, typename Value>
class LruCache {
public:
    using EvictHook = std::function<void(const Key&, const Value&)>;

    explicit LruCache(std::size_t capacity, EvictHook onEvict = nullptr)
        : capacity_(capacity), onEvict_(std::move(onEvict)) {
        if (capacity_ == 0) {
            throw std::invalid_argument("ظرفیت کش باید بزرگ‌تر از صفر باشد");
        }
    }

    /// اگر کلید موجود باشد، مقدار را می‌دهد و آن را به ابتدای لیست (تازه‌ترین) می‌برد.
    std::optional<Value> get(const Key& key) {
        const auto it = index_.find(key);
        if (it == index_.end()) {
            ++stats_.misses;
            return std::nullopt;
        }
        ++stats_.hits;
        order_.splice(order_.begin(), order_, it->second);
        return it->second->second;
    }

    /// مقدار را بدون تغییر ترتیب برمی‌گرداند (برای اشکال‌زدایی).
    std::optional<Value> peek(const Key& key) const {
        const auto it = index_.find(key);
        if (it == index_.end()) {
            return std::nullopt;
        }
        return it->second->second;
    }

    /// درج/به‌روزرسانی. اگر ظرفیت پر باشد، قدیمی‌ترین تخلیه می‌شود.
    void put(const Key& key, const Value& value) {
        const auto it = index_.find(key);
        if (it != index_.end()) {
            it->second->second = value;
            order_.splice(order_.begin(), order_, it->second);
            return;
        }
        order_.push_front({key, value});
        index_[key] = order_.begin();
        if (index_.size() > capacity_) {
            const auto victim = std::prev(order_.end());
            if (onEvict_) {
                onEvict_(victim->first, victim->second);
            }
            index_.erase(victim->first);
            order_.erase(victim);
            ++stats_.evictions;
        }
    }

    bool erase(const Key& key) {
        const auto it = index_.find(key);
        if (it == index_.end()) {
            return false;
        }
        order_.erase(it->second);
        index_.erase(it);
        return true;
    }

    /// تغییر ظرفیت؛ اگر کوچک شود، از قدیمی‌ترین‌ها تخلیه می‌کند.
    void resize(std::size_t capacity) {
        if (capacity == 0) {
            throw std::invalid_argument("ظرفیت کش باید بزرگ‌تر از صفر باشد");
        }
        capacity_ = capacity;
        while (index_.size() > capacity_) {
            const auto victim = std::prev(order_.end());
            if (onEvict_) {
                onEvict_(victim->first, victim->second);
            }
            index_.erase(victim->first);
            order_.erase(victim);
            ++stats_.evictions;
        }
    }

    bool contains(const Key& key) const { return index_.count(key) != 0; }
    std::size_t size() const noexcept { return index_.size(); }
    std::size_t capacity() const noexcept { return capacity_; }
    const Stats& stats() const noexcept { return stats_; }
    void resetStats() noexcept { stats_ = Stats{}; }

    /// کلیدها از تازه‌ترین به قدیمی‌ترین.
    std::vector<Key> keys() const {
        std::vector<Key> out;
        out.reserve(order_.size());
        for (const auto& entry : order_) {
            out.push_back(entry.first);
        }
        return out;
    }

private:
    using Entry = std::pair<Key, Value>;
    using List = std::list<Entry>;

    std::size_t capacity_;
    EvictHook onEvict_;
    List order_;  // front = تازه‌ترین
    std::unordered_map<Key, typename List::iterator> index_;
    Stats stats_;
};

}  // namespace cache
