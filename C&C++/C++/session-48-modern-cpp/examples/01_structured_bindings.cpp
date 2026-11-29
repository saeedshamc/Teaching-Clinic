// جلسهٔ ۴۸ — structured bindings
// تجزیهٔ tuple، pair و struct به متغیرهای نام‌دار، بدون .first/.second.
#include <iostream>
#include <map>
#include <string>
#include <tuple>
#include <vector>

namespace {

struct Patient {
    int id;
    std::string name;
    int age;
};

// tuple برای برگرداندن چند مقدار با معنی متفاوت.
std::tuple<bool, std::string> findPatient(const std::vector<Patient>& patients, int id) {
    for (const Patient& patient : patients) {
        if (patient.id == id) {
            return {true, patient.name};
        }
    }
    return {false, ""};
}

// pair با structured bindings در حلقه.
void printInventory(const std::map<std::string, int>& inventory) {
    for (const auto& [item, count] : inventory) {
        std::cout << "  " << item << ": " << count << "\n";
    }
}

} // namespace

int main() {
    const std::vector<Patient> patients{{1, "سارا", 34}, {2, "مهدی", 41}};

    const auto [found, name] = findPatient(patients, 2);
    std::cout << "  پیدا شد: " << (found ? "بله" : "خیر") << " | نام: " << name << "\n";

    // پرانتز به‌جای آکولاد هم مجاز است.
    const auto [id, fullName, age] = Patient{3, "رضا", 29};
    std::cout << "  بیمار: " << id << " — " << fullName << " (" << age << ")\n";

    const std::map<std::string, int> inventory{{"کتاب", 12}, {"خودکار", 40}, {"دفتر", 7}};
    printInventory(inventory);

    // تغییر مقدار از طریق reference
    std::pair<std::string, int> stock{"کتاب", 12};
    auto& [title, quantity] = stock;
    quantity += 5;
    std::cout << "  موجودی جدید " << title << ": " << stock.second << "\n";

    return 0;
}
