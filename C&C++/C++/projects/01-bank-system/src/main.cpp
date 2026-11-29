#include <exception>
#include <iostream>
#include <string>
#include <vector>

#include "bank.h"

namespace {

void heading(const std::string& title) {
    std::cout << "\n=== " << title << " ===\n";
}

void printAccountRow(const bank::Account& acct) {
    std::cout << "  #" << acct.id() << "  " << acct.owner() << "  ("
              << bank::toString(acct.type()) << ")  موجودی: " << acct.balance().toString();
    if (acct.isOverdrawn()) {
        std::cout << "  [بدهکار]";
    }
    std::cout << '\n';
}

std::vector<bank::Entry> latestEntries(const bank::Account& acct, std::size_t count) {
    const std::vector<bank::Entry>& entries = acct.entries();
    const std::size_t begin = entries.size() > count ? entries.size() - count : 0;
    return std::vector<bank::Entry>(entries.begin() + static_cast<std::ptrdiff_t>(begin),
                                    entries.end());
}

}  // namespace

int main(int argc, char** argv) {
    const std::string path = (argc > 1) ? argv[1] : "bank_data.txt";

    bank::Bank bank;

    heading("باز کردن حساب‌ها");
    const int sara = bank.openAccount("سارا احمدی", bank::AccountType::Checking,
                                      bank::Money::parse("500.00"));
    const int reza = bank.openAccount("رضا کریمی", bank::AccountType::Savings, bank::Money{},
                                      0.18);
    const int mina = bank.openAccount("مینا رستمی", bank::AccountType::Checking);
    std::cout << "  حساب جاری سارا: #" << sara << " (سقف برداشت 500.00)\n";
    std::cout << "  حساب پس‌انداز رضا: #" << reza << " (سود سالانه 18٪)\n";
    std::cout << "  حساب جاری مینا: #" << mina << '\n';

    heading("واریز و برداشت");
    bank.deposit(sara, bank::Money::parse("2,500.00"), "واریز حقوق آبان");
    bank.deposit(reza, bank::Money::parse("8,000.00"), "پس‌انداز بلندمدت");
    bank.deposit(mina, bank::Money::parse("1,200.50"), "فروش دست‌سازها");
    bank.withdraw(sara, bank::Money::parse("2,700.00"), "اجارهٔ خانه");
    std::cout << "  سارا بعد از برداشت 2,700.00: " << bank.account(sara).balance().toString()
              << " (از سقف برداشت استفاده شد)\n";

    heading("سود ماهانه و کارمزد");
    const bank::Money paid = bank.accrueInterest();
    std::cout << "  سود واریزشده: " << paid.toString() << " (نرخ ماهانه 1.5٪)\n";
    const int charged = bank.chargeFeesForOverdrawn(bank::Money::parse("15.00"), "کارمزد نگهداری");
    std::cout << "  حساب‌های بدهکار: " << charged << " — هرکدام 15.00 کارمزد\n";

    heading("انتقال بین حساب‌ها");
    bank.transfer(mina, sara, bank::Money::parse("400.00"), "تسویهٔ بدهی");
    std::cout << "  مینا -> سارا: 400.00\n";
    std::cout << "  سارا: " << bank.account(sara).balance().toString() << '\n';
    std::cout << "  مینا: " << bank.account(mina).balance().toString() << '\n';

    heading("خطاهای کنترل‌شده");
    try {
        bank.withdraw(mina, bank::Money::parse("10,000.00"), "خرید لپ‌تاپ");
    } catch (const bank::InsufficientFunds& error) {
        std::cout << "  InsufficientFunds: " << error.what() << '\n';
        std::cout << "    قابل برداشت: " << error.available().toString()
                  << " / درخواست: " << error.requested().toString() << '\n';
    }
    try {
        bank.deposit(99, bank::Money::parse("10.00"), "واریز اشتباه");
    } catch (const bank::UnknownAccount& error) {
        std::cout << "  UnknownAccount: " << error.what() << '\n';
    }
    try {
        bank.transfer(sara, sara, bank::Money::parse("5.00"), "خودانتقالی");
    } catch (const bank::BankError& error) {
        std::cout << "  BankError: " << error.what() << '\n';
    }
    try {
        bank::Money::parse("12.345");
    } catch (const std::exception& error) {
        std::cout << "  invalid_argument: " << error.what() << '\n';
    }

    heading("گزارش حساب‌ها");
    for (const int id : bank.accountIds()) {
        printAccountRow(bank.account(id));
    }
    std::cout << "  جمع موجودی: " << bank.totalBalance().toString() << '\n';
    std::cout << "  جمع استفاده از سقف برداشت: " << bank.totalOverdraftUsed().toString() << '\n';

    heading("رتبه‌بندی بر اساس موجودی");
    int rank = 0;
    for (const int id : bank.rankedByBalance()) {
        std::cout << "  " << ++rank << ". " << bank.account(id).owner() << " — "
                  << bank.account(id).balance().toString() << '\n';
    }

    heading("صورت‌حساب رضا");
    for (const bank::Entry& entry : latestEntries(bank.account(reza), 10)) {
        std::cout << "  [" << entry.sequence << "] " << bank::toString(entry.kind) << "  "
                  << entry.amount.toString() << "  — " << entry.note << '\n';
    }

    heading("ذخیره و بازیابی");
    try {
        bank.save(path);
        std::cout << "  ذخیره شد در " << path << " (" << bank.size() << " حساب)\n";

        const bank::Bank restored = bank::Bank::load(path);
        std::cout << "  بازیابی شد: " << restored.size() << " حساب، جمع "
                  << restored.totalBalance().toString() << '\n';
        std::cout << "  تطابق جمع موجودی: "
                  << (restored.totalBalance() == bank.totalBalance() ? "بله" : "خیر") << '\n';
        std::cout << "  تطابق تعداد تراکنش حساب #" << reza << ": "
                  << (restored.account(reza).entries().size() ==
                              bank.account(reza).entries().size()
                          ? "بله"
                          : "خیر")
                  << '\n';
    } catch (const std::exception& error) {
        std::cout << "  خطای ذخیره/بازیابی: " << error.what() << '\n';
        return 1;
    }

    return 0;
}
