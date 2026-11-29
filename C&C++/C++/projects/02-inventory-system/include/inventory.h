#pragma once

#include <cstddef>
#include <stdexcept>
#include <string>
#include <vector>

namespace inventory {

struct Product {
    std::string sku;
    std::string name;
    std::string category;
    long long unitPrice{0};   // به تومان
    long long quantity{0};
    long long reorderLevel{0};

    long long value() const noexcept { return unitPrice * quantity; }
    bool isLow() const noexcept { return quantity <= reorderLevel; }
};

enum class MovementKind { Receive, Issue, Adjust };

std::string toString(MovementKind kind);
MovementKind movementKindFromString(const std::string& text);

struct Movement {
    std::string sku;
    MovementKind kind{MovementKind::Receive};
    long long quantity{0};   // برای Adjust، مقدار مطلق انبار بعد از اصلاح
    std::string note;
};

class InventoryError : public std::runtime_error {
public:
    explicit InventoryError(const std::string& message) : std::runtime_error(message) {}
};

class UnknownSku : public InventoryError {
public:
    explicit UnknownSku(const std::string& sku);
    const std::string& sku() const noexcept { return sku_; }

private:
    std::string sku_;
};

class InsufficientStock : public InventoryError {
public:
    InsufficientStock(const std::string& sku, long long available, long long requested);

    long long available() const noexcept { return available_; }
    long long requested() const noexcept { return requested_; }

private:
    long long available_{0};
    long long requested_{0};
};

/// انبار: کالاها را نگه می‌دارد، هر تغییر را در دفتر گردش ثبت می‌کند
/// و گزارش‌های عملیاتی (ارزش، کمبود، پرمصرف) می‌سازد.
class Inventory {
public:
    void addProduct(Product product);
    void removeProduct(const std::string& sku);

    bool has(const std::string& sku) const;
    const Product& product(const std::string& sku) const;
    Product& product(const std::string& sku);
    std::size_t size() const noexcept { return products_.size(); }

    void receive(const std::string& sku, long long quantity, std::string note);
    void issue(const std::string& sku, long long quantity, std::string note);
    void adjust(const std::string& sku, long long countedQuantity, std::string note);
    void updatePrice(const std::string& sku, long long unitPrice);

    long long totalValue() const;
    long long totalUnits() const;
    std::vector<const Product*> lowStock() const;
    std::vector<const Product*> rankedByValue(std::size_t limit) const;
    std::vector<const Product*> search(const std::string& query) const;
    std::vector<const Movement*> recentMovements(std::size_t limit) const;

    void save(const std::string& path) const;
    static Inventory load(const std::string& path);

private:
    Product& at(const std::string& sku);
    const Product& at(const std::string& sku) const;
    void record(const std::string& sku, MovementKind kind, long long quantity,
                const std::string& note);

    std::vector<Product> products_;
    std::vector<Movement> movements_;
};

}  // namespace inventory
