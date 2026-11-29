#include <exception>
#include <iostream>
#include <string>
#include <vector>

#include "format.h"
#include "inventory.h"

namespace {

void heading(const std::string& title) {
    std::cout << "\n=== " << title << " ===\n";
}

void printProduct(const inventory::Product& item) {
    std::cout << "  " << item.sku << "  " << item.name << "  [" << item.category << "]  "
              << "موجودی: " << inventory::formatNumber(item.quantity) << "  "
              << "قیمت: " << inventory::formatNumber(item.unitPrice) << "  "
              << "ارزش: " << inventory::formatNumber(item.value());
    if (item.isLow()) {
        std::cout << "  [کمبود]";
    }
    std::cout << '\n';
}

std::string kindLabel(inventory::MovementKind kind) {
    switch (kind) {
        case inventory::MovementKind::Receive: return "ورود ";
        case inventory::MovementKind::Issue: return "خروج ";
        case inventory::MovementKind::Adjust: return "شمارش";
    }
    return "?";
}

}  // namespace

int main(int argc, char** argv) {
    const std::string path = (argc > 1) ? argv[1] : "inventory_data.txt";

    inventory::Inventory warehouse;

    heading("تعریف کالاها");
    warehouse.addProduct({"SKU-1001", "کاغذ A4", "لوازم اداری", 185'000, 0, 40});
    warehouse.addProduct({"SKU-1002", "خودکار آبی", "لوازم اداری", 12'500, 0, 100});
    warehouse.addProduct({"SKU-2001", "پرینتر لیزری", "سخت‌افزار", 12'400'000, 0, 2});
    warehouse.addProduct({"SKU-2002", "کارتریج 85A", "مصرفی", 3'200'000, 0, 5});
    warehouse.addProduct({"SKU-3001", "دفتر یادداشت", "لوازم اداری", 85'000, 0, 30});
    warehouse.addProduct({"SKU-4001", "برچسب بارکد", "مصرفی", 45'000, 0, 20});
    std::cout << "  " << warehouse.size() << " کالا ثبت شد (همه با موجودی صفر)\n";

    heading("ثبت ورود کالا");
    warehouse.receive("SKU-1001", 120, "خرید از تأمین‌کنندهٔ الف");
    warehouse.receive("SKU-1002", 250, "خرید از تأمین‌کنندهٔ الف");
    warehouse.receive("SKU-2001", 6, "خرید تجهیزات");
    warehouse.receive("SKU-2002", 10, "خرید مصرفی");
    warehouse.receive("SKU-3001", 60, "خرید لوازم دفتری");
    std::cout << "  جمع واحدهای انبار: " << inventory::formatNumber(warehouse.totalUnits())
              << '\n';

    heading("ثبت خروج کالا");
    warehouse.issue("SKU-1001", 45, "درخواست واحد مالی");
    warehouse.issue("SKU-1002", 180, "توزیع بین کارکنان");
    warehouse.issue("SKU-2002", 3, "تعویض کارتریج چاپگر");
    warehouse.issue("SKU-3001", 25, "جلسهٔ آموزشی");
    std::cout << "  موجودی کاغذ A4: "
              << inventory::formatNumber(warehouse.product("SKU-1001").quantity) << '\n';
    std::cout << "  موجودی خودکار آبی: "
              << inventory::formatNumber(warehouse.product("SKU-1002").quantity) << '\n';

    heading("شمارش دوره‌ای (اصلاح موجودی)");
    warehouse.adjust("SKU-1001", 70, "شمارش پایان ماه");
    warehouse.receive("SKU-2002", 5, "تأمین مجدد کارتریج");
    std::cout << "  کاغذ A4 پس از شمارش: "
              << inventory::formatNumber(warehouse.product("SKU-1001").quantity) << '\n';
    std::cout << "  کارتریج پس از تأمین: "
              << inventory::formatNumber(warehouse.product("SKU-2002").quantity) << '\n';

    heading("گزارش کمبود موجودی");
    const std::vector<const inventory::Product*> low = warehouse.lowStock();
    std::cout << "  " << low.size() << " کالا در آستانه یا زیر حد سفارش است:\n";
    for (const inventory::Product* item : low) {
        std::cout << "    " << item->sku << "  " << item->name << " — موجودی "
                  << inventory::formatNumber(item->quantity) << " / حد "
                  << inventory::formatNumber(item->reorderLevel) << '\n';
    }

    heading("جستجو در انبار (دسته یا نام)");
    for (const std::string& query : {std::string("اداری"), std::string("کارتریج")}) {
        const std::vector<const inventory::Product*> hits = warehouse.search(query);
        std::cout << "  «" << query << "» → " << hits.size() << " نتیجه\n";
        for (const inventory::Product* item : hits) {
            std::cout << "    " << item->sku << "  " << item->name << '\n';
        }
    }

    heading("خطاهای کنترل‌شده");
    try {
        warehouse.issue("SKU-1001", 1'000, "درخواست غیرواقعی");
    } catch (const inventory::InsufficientStock& error) {
        std::cout << "  InsufficientStock: " << error.what() << '\n';
        std::cout << "    موجود: " << error.available()
                  << " / درخواست: " << error.requested() << '\n';
    }
    try {
        warehouse.issue("SKU-9999", 1, "کد اشتباه");
    } catch (const inventory::UnknownSku& error) {
        std::cout << "  UnknownSku: " << error.what() << '\n';
    }
    try {
        warehouse.addProduct({"SKU-1001", "کاغذ تکراری", "لوازم اداری", 1, 0, 0});
    } catch (const inventory::InventoryError& error) {
        std::cout << "  InventoryError: " << error.what() << '\n';
    }
    try {
        warehouse.receive("SKU-1001", -5, "ورود منفی");
    } catch (const inventory::InventoryError& error) {
        std::cout << "  InventoryError: " << error.what() << '\n';
    }

    heading("ارزش انبار به تفکیک کالا");
    for (const inventory::Product* item : warehouse.rankedByValue(10)) {
        printProduct(*item);
    }
    std::cout << "  ارزش کل: " << inventory::formatNumber(warehouse.totalValue())
              << " تومان\n";

    heading("سه کالای باارزش‌تر");
    int rank = 0;
    for (const inventory::Product* item : warehouse.rankedByValue(3)) {
        std::cout << "  " << ++rank << ". " << item->name << " — "
                  << inventory::formatNumber(item->value()) << " تومان\n";
    }

    heading("آخرین گردش‌ها");
    for (const inventory::Movement* move : warehouse.recentMovements(5)) {
        std::cout << "  " << kindLabel(move->kind) << "  " << move->sku << "  "
                  << inventory::formatNumber(move->quantity) << "  — " << move->note << '\n';
    }

    heading("ذخیره و بازیابی");
    try {
        warehouse.save(path);
        std::cout << "  ذخیره شد در " << path << "\n";

        const inventory::Inventory restored = inventory::Inventory::load(path);
        std::cout << "  بازیابی: " << restored.size() << " کالا، "
                  << inventory::formatNumber(restored.totalUnits()) << " واحد\n";
        std::cout << "  تطابق ارزش انبار: "
                  << (restored.totalValue() == warehouse.totalValue() ? "بله" : "خیر") << '\n';
        std::cout << "  تطابق تعداد گردش‌ها: "
                  << (restored.recentMovements(100).size() ==
                              warehouse.recentMovements(100).size()
                          ? "بله"
                          : "خیر")
                  << '\n';
    } catch (const std::exception& error) {
        std::cout << "  خطای ذخیره/بازیابی: " << error.what() << '\n';
        return 1;
    }

    return 0;
}
