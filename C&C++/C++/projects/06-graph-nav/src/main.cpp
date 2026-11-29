#include "graph.h"

#include <iostream>
#include <limits>
#include <string>
#include <vector>

namespace {

void printVec(const std::string& label, const std::vector<int>& v) {
    std::cout << "  " << label << ":";
    for (int x : v) {
        if (x == std::numeric_limits<int>::max()) {
            std::cout << " INF";
        } else {
            std::cout << ' ' << x;
        }
    }
    std::cout << '\n';
}

}  // namespace

int main() {
    using namespace graph;

    std::cout << "=== گراف جهت‌دار وزن‌دار (۶ رأس) ===\n";
    Graph g(6, true);
    g.addEdge(0, 1, 4);
    g.addEdge(0, 2, 2);
    g.addEdge(1, 2, 1);
    g.addEdge(1, 3, 5);
    g.addEdge(2, 3, 8);
    g.addEdge(2, 4, 10);
    g.addEdge(3, 4, 2);
    g.addEdge(3, 5, 6);
    g.addEdge(4, 5, 3);

    auto d = g.dijkstra(0);
    printVec("دایکسترا از ۰", d);

    auto bf = d;
    if (g.bellmanFord(0, bf)) {
        printVec("بلمن-فورد از ۰", bf);
    } else {
        std::cout << "  دور منفی یافت شد\n";
    }

    auto bfsd = g.bfs(0);
    printVec("BFS فاصله (یال)", bfsd);

    auto order = g.dfs(0);
    std::cout << "  DFS از ۰:";
    for (std::size_t x : order) std::cout << ' ' << x;
    std::cout << '\n';

    std::cout << "\n=== مرتب‌سازی توپولوژیک (DAG) ===\n";
    Graph dag(6, true);
    dag.addEdge(5, 2, 1);
    dag.addEdge(5, 0, 1);
    dag.addEdge(4, 0, 1);
    dag.addEdge(4, 1, 1);
    dag.addEdge(2, 3, 1);
    dag.addEdge(3, 1, 1);
    auto topo = dag.topologicalSort();
    if (topo.empty()) {
        std::cout << "  دور وجود دارد\n";
    } else {
        std::cout << "  ترتیب:";
        for (std::size_t x : topo) std::cout << ' ' << x;
        std::cout << '\n';
    }

    std::cout << "\n=== MST (پریم) روی گراف بدون جهت ===\n";
    Graph ug(5, false);
    ug.addEdge(0, 1, 2);
    ug.addEdge(0, 3, 6);
    ug.addEdge(1, 2, 3);
    ug.addEdge(1, 3, 8);
    ug.addEdge(1, 4, 5);
    ug.addEdge(2, 4, 7);
    ug.addEdge(3, 4, 9);
    int total = 0;
    for (auto& e : ug.primMST()) {
        int w = 0;
        for (const auto& ed : ug.adj()[e.first]) {
            if (ed.to == e.second) { w = ed.weight; break; }
        }
        total += w;
        std::cout << "  یال " << e.first << " - " << e.second << " (وزن " << w << ")\n";
    }
    std::cout << "  مجموع وزن MST: " << total << '\n';
    std::cout << "  (تعداد یال‌های MST: " << ug.primMST().size() << ")\n";

    std::cout << "\n=== مؤلفه‌های همبندی ===\n";
    Graph cg(7, false);
    cg.addEdge(0, 1, 1);
    cg.addEdge(1, 2, 1);
    cg.addEdge(3, 4, 1);
    cg.addEdge(5, 6, 1);
    auto comps = cg.components();
    std::cout << "  تعداد مؤلفه‌ها: " << comps.size() << '\n';
    for (std::size_t i = 0; i < comps.size(); ++i) {
        std::cout << "  مؤلفه " << i << ":";
        for (std::size_t x : comps[i]) std::cout << ' ' << x;
        std::cout << '\n';
    }

    std::cout << "\n=== دور منفی (بلمن-فورد) ===\n";
    Graph ng(4, true);
    ng.addEdge(0, 1, 1);
    ng.addEdge(1, 2, -3);
    ng.addEdge(2, 3, 2);
    ng.addEdge(3, 1, -1);
    std::vector<int> nd;
    if (ng.bellmanFord(0, nd)) {
        printVec("فاصله", nd);
    } else {
        std::cout << "  دور منفی شناسایی شد\n";
    }

    return 0;
}