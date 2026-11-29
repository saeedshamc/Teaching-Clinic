#include "thread_pool.h"

namespace tp {

ThreadPool::ThreadPool(std::size_t threads) {
    if (threads == 0) {
        threads = 1;
    }
    workers_.reserve(threads);
    for (std::size_t i = 0; i < threads; ++i) {
        workers_.emplace_back(&ThreadPool::workerLoop, this);
    }
}

ThreadPool::~ThreadPool() {
    shutdown();
}

void ThreadPool::workerLoop() {
    while (true) {
        std::function<void()> task;
        {
            std::unique_lock<std::mutex> lock(mutex_);
            cv_.wait(lock, [this]() { return stop_ || !tasks_.empty(); });
            if (stop_ && tasks_.empty()) {
                return;
            }
            task = std::move(tasks_.front());
            tasks_.pop();
        }
        try {
            task();
        } catch (...) {
            // استثنا در packaged_task ذخیره شده؛ این catch فقط نخ را زنده نگه می‌دارد.
        }
        {
            std::unique_lock<std::mutex> lock(mutex_);
            if (pending_ > 0) {
                --pending_;
            }
            if (pending_ == 0) {
                cv_.notify_all();
            }
        }
    }
}

void ThreadPool::waitAll() {
    std::unique_lock<std::mutex> lock(mutex_);
    cv_.wait(lock, [this]() { return pending_ == 0; });
}

void ThreadPool::shutdown() {
    {
        std::unique_lock<std::mutex> lock(mutex_);
        if (stop_) {
            // already shutting down; just join
        } else {
            stop_ = true;
        }
    }
    cv_.notify_all();
    for (std::thread& w : workers_) {
        if (w.joinable()) {
            w.join();
        }
    }
    workers_.clear();
}

}  // namespace tp