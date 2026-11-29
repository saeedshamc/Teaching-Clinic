#include "graph.h"

#include <algorithm>
#include <queue>
#include <tuple>
#include <vector>

namespace graph {

Graph::Graph(std::size_t n, bool directed) : n_(n), directed_(directed), adj_(n) {}

void Graph::addEdge(std::size_t u, std::size_t v, int w) {
    if (u >= n_ || v >= n_) {
        return;
    }
    adj_[u].push_back({v, w});
    if (!directed_) {
        adj_[v].push_back({u, w});
    }
}

std::vector<int> Graph::bfs(std::size_t src) const {
    const int INF = std::numeric_limits<int>::max();
    std::vector<int> dist(n_, INF);
    if (src >= n_) {
        return dist;
    }
    dist[src] = 0;
    std::queue<std::size_t> q;
    q.push(src);
    while (!q.empty()) {
        const std::size_t u = q.front();
        q.pop();
        for (const Edge& e : adj_[u]) {
            if (dist[e.to] == INF) {
                dist[e.to] = dist[u] + 1;
                q.push(e.to);
            }
        }
    }
    return dist;
}

std::vector<std::size_t> Graph::dfs(std::size_t src) const {
    std::vector<std::size_t> order;
    if (src >= n_) {
        return order;
    }
    std::vector<char> visited(n_, 0);
    std::vector<std::size_t> stack;
    stack.push_back(src);
    while (!stack.empty()) {
        const std::size_t u = stack.back();
        stack.pop_back();
        if (visited[u]) {
            continue;
        }
        visited[u] = 1;
        order.push_back(u);
        // reverse to preserve natural order
        for (auto it = adj_[u].rbegin(); it != adj_[u].rend(); ++it) {
            if (!visited[it->to]) {
                stack.push_back(it->to);
            }
        }
    }
    return order;
}

std::vector<int> Graph::dijkstra(std::size_t src) const {
    const int INF = std::numeric_limits<int>::max();
    std::vector<int> dist(n_, INF);
    if (src >= n_) {
        return dist;
    }
    using Item = std::pair<int, std::size_t>;
    std::priority_queue<Item, std::vector<Item>, std::greater<Item>> pq;
    dist[src] = 0;
    pq.push({0, src});
    while (!pq.empty()) {
        const auto [d, u] = pq.top();
        pq.pop();
        if (d != dist[u]) {
            continue;
        }
        for (const Edge& e : adj_[u]) {
            if (dist[u] == INF) {
                continue;
            }
            const long long nd = static_cast<long long>(dist[u]) + e.weight;
            if (nd < dist[e.to]) {
                dist[e.to] = static_cast<int>(nd);
                pq.push({dist[e.to], e.to});
            }
        }
    }
    return dist;
}

bool Graph::bellmanFord(std::size_t src, std::vector<int>& dist) const {
    const int INF = std::numeric_limits<int>::max();
    dist.assign(n_, INF);
    if (src >= n_) {
        return true;
    }
    dist[src] = 0;
    for (std::size_t i = 1; i < n_; ++i) {
        bool relaxed = false;
        for (std::size_t u = 0; u < n_; ++u) {
            if (dist[u] == INF) {
                continue;
            }
            for (const Edge& e : adj_[u]) {
                if (dist[u] + e.weight < dist[e.to]) {
                    dist[e.to] = dist[u] + e.weight;
                    relaxed = true;
                }
            }
        }
        if (!relaxed) {
            break;
        }
    }
    // negative cycle check
    for (std::size_t u = 0; u < n_; ++u) {
        if (dist[u] == INF) {
            continue;
        }
        for (const Edge& e : adj_[u]) {
            if (dist[u] + e.weight < dist[e.to]) {
                return false;
            }
        }
    }
    return true;
}

std::vector<std::size_t> Graph::topologicalSort() const {
    std::vector<std::size_t> indeg(n_, 0);
    for (std::size_t u = 0; u < n_; ++u) {
        for (const Edge& e : adj_[u]) {
            ++indeg[e.to];
        }
    }
    std::queue<std::size_t> q;
    for (std::size_t i = 0; i < n_; ++i) {
        if (indeg[i] == 0) {
            q.push(i);
        }
    }
    std::vector<std::size_t> order;
    while (!q.empty()) {
        const std::size_t u = q.front();
        q.pop();
        order.push_back(u);
        for (const Edge& e : adj_[u]) {
            if (--indeg[e.to] == 0) {
                q.push(e.to);
            }
        }
    }
    if (order.size() != n_) {
        return {};
    }
    return order;
}

std::vector<std::pair<std::size_t, std::size_t>> Graph::primMST() const {
    std::vector<std::pair<std::size_t, std::size_t>> mst;
    if (n_ == 0) {
        return mst;
    }
    std::vector<char> inMST(n_, 0);
    using Item = std::tuple<int, std::size_t, std::size_t>;
    std::priority_queue<Item, std::vector<Item>, std::greater<Item>> pq;
    inMST[0] = 1;
    for (const Edge& e : adj_[0]) {
        pq.push({e.weight, 0, e.to});
    }
    while (!pq.empty() && mst.size() < n_ - 1) {
        auto [w, u, v] = pq.top();
        pq.pop();
        if (inMST[v]) {
            continue;
        }
        inMST[v] = 1;
        mst.push_back({u, v});
        for (const Edge& e : adj_[v]) {
            if (!inMST[e.to]) {
                pq.push({e.weight, v, e.to});
            }
        }
    }
    return mst;
}

std::vector<std::vector<std::size_t>> Graph::components() const {
    std::vector<char> visited(n_, 0);
    std::vector<std::vector<std::size_t>> result;
    for (std::size_t s = 0; s < n_; ++s) {
        if (visited[s]) {
            continue;
        }
        std::vector<std::size_t> comp;
        std::queue<std::size_t> q;
        q.push(s);
        visited[s] = 1;
        while (!q.empty()) {
            const std::size_t u = q.front();
            q.pop();
            comp.push_back(u);
            for (const Edge& e : adj_[u]) {
                if (!visited[e.to]) {
                    visited[e.to] = 1;
                    q.push(e.to);
                }
            }
        }
        result.push_back(std::move(comp));
    }
    return result;
}

}  // namespace graph