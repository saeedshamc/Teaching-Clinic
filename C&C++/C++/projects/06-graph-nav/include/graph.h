#pragma once

#include <cstddef>
#include <limits>
#include <string>
#include <utility>
#include <vector>

namespace graph {

struct Edge {
    std::size_t to = 0;
    int weight = 1;
};

/// گراف جهت‌دار یا بدون جهت با لیست مجاورت.
class Graph {
public:
    Graph(std::size_t n, bool directed = true);

    void addEdge(std::size_t u, std::size_t v, int w = 1);

    std::size_t size() const noexcept { return n_; }
    bool directed() const noexcept { return directed_; }
    const std::vector<std::vector<Edge>>& adj() const noexcept { return adj_; }

    /// BFS از src؛ بردار والد/فاصله (تعداد یال) را برمی‌گرداند.
    std::vector<int> bfs(std::size_t src) const;

    /// DFS تکراری؛ ترتیب کشف رئوس.
    std::vector<std::size_t> dfs(std::size_t src) const;

    /// دایکسترا؛ فاصلهٔ کوتاه‌ترین مسیر (INT_MAX اگر نرسیدنی).
    std::vector<int> dijkstra(std::size_t src) const;

    /// بلمن-فورد؛ false اگر دور منفی وجود داشته باشد.
    bool bellmanFord(std::size_t src, std::vector<int>& dist) const;

    /// مرتب‌سازی توپولوژیک (خالی اگر دور وجود داشته باشد).
    std::vector<std::size_t> topologicalSort() const;

    /// MST با پریم؛ لیست یال‌های (u,v) برگزیده. گراف باید بدون جهت باشد.
    std::vector<std::pair<std::size_t, std::size_t>> primMST() const;

    /// مؤلفه‌های همبندی (برای گراف بدون جهت معنادار است).
    std::vector<std::vector<std::size_t>> components() const;

private:
    std::size_t n_;
    bool directed_;
    std::vector<std::vector<Edge>> adj_;
};

}  // namespace graph