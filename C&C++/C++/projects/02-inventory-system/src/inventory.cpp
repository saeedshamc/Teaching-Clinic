#include "inventory.h"

#include <algorithm>
#include <fstream>
#include <sstream>
#include <utility>

#include "format.h"

namespace inventory {
namespace {

std::string sanitize(std::string text) {
    for (char& ch : text) {
        if (ch == '|' || ch == '\n' || ch == '\r') {
            ch = ' ';
        }
    }
    return text;
}

void validateQuantity(long long quantity) {
    if (quantity <= 0) {
        throw InventoryError("مقدار باید بزرگ‌تر از صفر باشد");
    }
}

void validateProduct(const Product& product) {
    if (product.sku.empty() || product.sku.find('|') != std::string::npos) {
        throw InventoryError("کد کالا (SKU) نامعتبر است");
    }
    if (product.name.empty()) {
        throw InventoryError("نام کالا نمی‌تواند خالی باشد");
    }
    if (product.unitPrice < 0) {
        throw InventoryError("قیمت واحد نمی‌تواند منفی باشد");
    }
    if (product.quantity < 0 || product.reorderLevel < 0) {
        throw InventoryError("موجودی و حد سفارش نمی‌توانند منفی باشند");
    }
}

}  // namespace

std::string toString(MovementKind kind) {
    switch (kind) {
        case MovementKind::Receive: return "receive";
        case MovementKind::Issue: return "issue";
        case MovementKind::Adjust: return "adjust";
    }
    return "receive";
}

MovementKind movementKindFromString(const std::string& text) {
    if (text == "receive") return MovementKind::Receive;
    if (text == "issue") return MovementKind::Issue;
    if (text == "adjust") return MovementKind::Adjust;
    throw InventoryError("نوع گردش ناشناخته: " + text);
}

UnknownSku::UnknownSku(const std::string& sku)
    : InventoryError("کالایی با کد «" + sku + "» در انبار نیست"), sku_(sku) {}

InsufficientStock::InsufficientStock(const std::string& sku, long long available,
                                     long long requested)
    : InventoryError("موجودی «" + sku + "» کافی نیست: موجود " + formatNumber(available) +
                     "، درخواست " + formatNumber(requested)),
      available_(available), requested_(requested) {}

void Inventory::addProduct(Product product) {
    validateProduct(product);
    product.sku = trim(product.sku);
    if (has(product.sku)) {
        throw InventoryError("کد کالای تکراری: " + product.sku);
    }
    products_.push_back(std::move(product));
}

void Inventory::removeProduct(const std::string& sku) {
    const auto it = std::find_if(products_.begin(), products_.end(),
                                 [&sku](const Product& p) { return p.sku == sku; });
    if (it == products_.end()) {
        throw UnknownSku(sku);
    }
    products_.erase(it);
    movements_.erase(std::remove_if(movements_.begin(), movements_.end(),
                                    [&sku](const Movement& m) { return m.sku == sku; }),
                     movements_.end());
}

bool Inventory::has(const std::string& sku) const {
    return std::any_of(products_.begin(), products_.end(),
                       [&sku](const Product& p) { return p.sku == sku; });
}

const Product& Inventory::product(const std::string& sku) const {
    return at(sku);
}

Product& Inventory::product(const std::string& sku) {
    return at(sku);
}

const Product& Inventory::at(const std::string& sku) const {
    const auto it = std::find_if(products_.begin(), products_.end(),
                                 [&sku](const Product& p) { return p.sku == sku; });
    if (it == products_.end()) {
        throw UnknownSku(sku);
    }
    return *it;
}

Product& Inventory::at(const std::string& sku) {
    const auto it = std::find_if(products_.begin(), products_.end(),
                                 [&sku](const Product& p) { return p.sku == sku; });
    if (it == products_.end()) {
        throw UnknownSku(sku);
    }
    return *it;
}

void Inventory::record(const std::string& sku, MovementKind kind, long long quantity,
                       const std::string& note) {
    movements_.push_back(Movement{sku, kind, quantity, sanitize(note)});
}

void Inventory::receive(const std::string& sku, long long quantity, std::string note) {
    validateQuantity(quantity);
    Product& item = at(sku);
    item.quantity += quantity;
    record(sku, MovementKind::Receive, quantity, note);
}

void Inventory::issue(const std::string& sku, long long quantity, std::string note) {
    validateQuantity(quantity);
    Product& item = at(sku);
    if (quantity > item.quantity) {
        throw InsufficientStock(sku, item.quantity, quantity);
    }
    item.quantity -= quantity;
    record(sku, MovementKind::Issue, quantity, note);
}

void Inventory::adjust(const std::string& sku, long long countedQuantity, std::string note) {
    if (countedQuantity < 0) {
        throw InventoryError("موجودی شمارش‌شده نمی‌تواند منفی باشد");
    }
    Product& item = at(sku);
    const long long difference = countedQuantity - item.quantity;
    item.quantity = countedQuantity;
    record(sku, MovementKind::Adjust, countedQuantity,
           note + " (تفاوت: " + formatNumber(difference) + ")");
}

void Inventory::updatePrice(const std::string& sku, long long unitPrice) {
    if (unitPrice < 0) {
        throw InventoryError("قیمت واحد نمی‌تواند منفی باشد");
    }
    at(sku).unitPrice = unitPrice;
}

long long Inventory::totalValue() const {
    long long total = 0;
    for (const Product& item : products_) {
        total += item.value();
    }
    return total;
}

long long Inventory::totalUnits() const {
    long long total = 0;
    for (const Product& item : products_) {
        total += item.quantity;
    }
    return total;
}

std::vector<const Product*> Inventory::lowStock() const {
    std::vector<const Product*> result;
    for (const Product& item : products_) {
        if (item.isLow()) {
            result.push_back(&item);
        }
    }
    std::sort(result.begin(), result.end(), [](const Product* a, const Product* b) {
        return a->quantity < b->quantity;
    });
    return result;
}

std::vector<const Product*> Inventory::rankedByValue(std::size_t limit) const {
    std::vector<const Product*> result;
    result.reserve(products_.size());
    for (const Product& item : products_) {
        result.push_back(&item);
    }
    std::sort(result.begin(), result.end(), [](const Product* a, const Product* b) {
        if (a->value() != b->value()) {
            return a->value() > b->value();
        }
        return a->sku < b->sku;
    });
    if (limit < result.size()) {
        result.resize(limit);
    }
    return result;
}

std::vector<const Product*> Inventory::search(const std::string& query) const {
    std::vector<const Product*> result;
    if (trim(query).empty()) {
        return result;
    }
    for (const Product& item : products_) {
        if (containsIgnoreCase(item.sku, query) || containsIgnoreCase(item.name, query) ||
            containsIgnoreCase(item.category, query)) {
            result.push_back(&item);
        }
    }
    return result;
}

std::vector<const Movement*> Inventory::recentMovements(std::size_t limit) const {
    std::vector<const Movement*> result;
    const std::size_t begin = movements_.size() > limit ? movements_.size() - limit : 0;
    for (std::size_t i = begin; i < movements_.size(); ++i) {
        result.push_back(&movements_[i]);
    }
    return result;
}

void Inventory::save(const std::string& path) const {
    std::ofstream out(path, std::ios::trunc);
    if (!out) {
        throw InventoryError("نوشتن فایل «" + path + "» ممکن نشد");
    }
    for (const Product& item : products_) {
        out << "P|" << item.sku << '|' << item.name << '|' << item.category << '|'
            << item.unitPrice << '|' << item.quantity << '|' << item.reorderLevel << '\n';
    }
    for (const Movement& move : movements_) {
        out << "M|" << move.sku << '|' << toString(move.kind) << '|' << move.quantity << '|'
            << move.note << '\n';
    }
    out.flush();
    if (!out) {
        throw InventoryError("ذخیرهٔ داده در «" + path + "» کامل نشد");
    }
}

Inventory Inventory::load(const std::string& path) {
    std::ifstream in(path);
    if (!in) {
        throw InventoryError("خواندن فایل «" + path + "» ممکن نشد");
    }

    Inventory result;
    std::string line;
    int lineNumber = 0;
    while (std::getline(in, line)) {
        ++lineNumber;
        if (line.empty()) {
            continue;
        }
        try {
            if (line.rfind("P|", 0) == 0) {
                std::istringstream stream(line);
                std::string tag;
                Product item;
                std::string priceText;
                std::string quantityText;
                std::string reorderText;
                std::getline(stream, tag, '|');
                std::getline(stream, item.sku, '|');
                std::getline(stream, item.name, '|');
                std::getline(stream, item.category, '|');
                std::getline(stream, priceText, '|');
                std::getline(stream, quantityText, '|');
                std::getline(stream, reorderText);
                item.unitPrice = std::stoll(priceText);
                item.quantity = std::stoll(quantityText);
                item.reorderLevel = std::stoll(reorderText);
                result.addProduct(std::move(item));
            } else if (line.rfind("M|", 0) == 0) {
                std::istringstream stream(line);
                std::string tag;
                Movement move;
                std::string kindText;
                std::string quantityText;
                std::getline(stream, tag, '|');
                std::getline(stream, move.sku, '|');
                std::getline(stream, kindText, '|');
                std::getline(stream, quantityText, '|');
                std::getline(stream, move.note);
                move.kind = movementKindFromString(kindText);
                move.quantity = std::stoll(quantityText);
                if (!result.has(move.sku)) {
                    throw UnknownSku(move.sku);
                }
                result.movements_.push_back(std::move(move));
            } else {
                throw InventoryError("نوع رکورد ناشناخته: " + line);
            }
        } catch (const std::exception& error) {
            throw InventoryError("خط " + std::to_string(lineNumber) + ": " + error.what());
        }
    }
    return result;
}

}  // namespace inventory
