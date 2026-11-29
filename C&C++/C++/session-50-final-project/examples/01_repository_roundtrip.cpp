// جلسهٔ ۵۰ — چرخهٔ کامل ذخیره و بازیابی، مستقل از بقیهٔ پروژه
// همان قالبی که BookRepository استفاده می‌کند: id|title|author|year|available
#include <cstdio>
#include <fstream>
#include <iostream>
#include <string>
#include <vector>

namespace {

const std::string kFileName = "roundtrip_demo.txt";

std::vector<std::string> split(const std::string& line) {
    std::vector<std::string> parts;
    std::size_t start = 0;
    while (true) {
        const std::size_t separator = line.find('|', start);
        if (separator == std::string::npos) {
            parts.push_back(line.substr(start));
            break;
        }
        parts.push_back(line.substr(start, separator - start));
        start = separator + 1;
    }
    return parts;
}

} // namespace

int main() {
    const std::vector<std::string> records{"1|C++ Primer|Stanley Lippman|2013|1",
                                          "2|Effective Modern C++|Scott Meyers|2014|0",
                                          "3|The C++ Programming Language|Bjarne Stroustrup|2013|1"};

    {
        std::ofstream output(kFileName, std::ios::trunc);
        for (const std::string& record : records) {
            output << record << '\n';
        }
    }

    std::cout << "  نوشته شد: " << records.size() << " رکورد\n";

    std::ifstream input(kFileName);
    std::string line;
    int lineNumber = 0;
    while (std::getline(input, line)) {
        ++lineNumber;
        const std::vector<std::string> parts = split(line);
        if (parts.size() != 5) {
            std::cout << "  خط " << lineNumber << ": نامعتبر\n";
            continue;
        }
        const bool available = (parts[4] == "1");
        std::cout << "  " << parts[0] << " | " << parts[1] << " (" << parts[3] << ") "
                  << (available ? "موجود" : "امانت") << "\n";
    }

    std::cout << "  رکورد خوانده‌شده: " << lineNumber << "\n";

    input.close();
    std::remove(kFileName.c_str());
    return 0;
}
