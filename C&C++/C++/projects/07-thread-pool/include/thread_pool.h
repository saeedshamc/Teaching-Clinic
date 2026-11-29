#pragma once

#include <condition_variable>
#include <cstddef>
#include <functional>
#include <future>
#include <memory>
#include <mutex>
#include <queue>
#include <stdexcept>
#include <thread>
#include <type_traits>
#include <utility>
#include <vector>

namespace tp {

/// مخزن نخ‌ها با صف کار و future.
class ThreadPool {
public:
    explicit ThreadPool(std::size_t threads);
    ~ThreadPool();

    ThreadPool(const ThreadPool&) = delete;
    ThreadPool& operator=(const ThreadPool&) = delete;

    /// یک کار را ارسال می‌کند و future نتیجه را برمی‌گرداند.
    template <typename F, typename... Args>
    auto submit(F&& f, Args&&... args)
        -> std::future<typename std::invoke_result<F, Args...>::type>;

    /// تعداد نخ‌های فعال.
    std::size_t size() const noexcept { return workers_.size(); }

    /// منتظر می‌ماند تا هیچ کار معلق یا در حال اجرایی نماند (نخ‌ها فعال می‌مانند).
    void waitAll();

    /// صف را می‌بندد و نخ‌ها را می‌پیوندد.
    void shutdown();

private:
    void workerLoop();

    std::vector<std::thread> workers_;
    std::queue<std::function<void()>> tasks_;
    std::mutex mutex_;
    std::condition_variable cv_;
    std::size_t pending_ = 0;  // در صف + در حال اجرا
    bool stop_ = false;
};

template <typename F, typename... Args>
auto ThreadPool::submit(F&& f, Args&&... args)
    -> std::future<typename std::invoke_result<F, Args...>::type> {
    using Result = typename std::invoke_result<F, Args...>::type;
    auto task = std::make_shared<std::packaged_task<Result()>>(
        std::bind(std::forward<F>(f), std::forward<Args>(args)...));
    std::future<Result> result = task->get_future();
    {
        std::unique_lock<std::mutex> lock(mutex_);
        if (stop_) {
            throw std::runtime_error("ThreadPool is shut down");
        }
        tasks_.emplace([task]() { (*task)(); });
        ++pending_;
    }
    cv_.notify_one();
    return result;
}

}  // namespace tp