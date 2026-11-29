#pragma once

#include <cstddef>
#include <map>
#include <string>
#include <vector>

#include "account.h"

namespace bank {

/// بانک، مالک حساب‌ها است و همهٔ عملیات کلان (انتقال، سود، کارمزد) را هماهنگ می‌کند.
class Bank {
public:
    int openAccount(const std::string& owner, AccountType type,
                    Money overdraftLimit = Money{}, double interestRate = 0.0);

    bool hasAccount(int id) const;
    const Account& account(int id) const;
    Account& account(int id);

    void deposit(int accountId, Money amount, const std::string& note);
    void withdraw(int accountId, Money amount, const std::string& note);
    void transfer(int fromId, int toId, Money amount, const std::string& note);

    /// سود ماهانه را به همهٔ حساب‌های پس‌انداز واریز می‌کند و جمع پرداختی را برمی‌گرداند.
    Money accrueInterest();

    /// کارمزد ماهانه را از حساب‌های دارای موجودی منفی می‌کشد.
    int chargeFeesForOverdrawn(Money monthlyFee, const std::string& note);

    Money totalBalance() const;
    Money totalOverdraftUsed() const;
    std::vector<int> accountIds() const;
    std::vector<int> rankedByBalance() const;

    std::size_t size() const noexcept { return accounts_.size(); }

    void save(const std::string& path) const;
    static Bank load(const std::string& path);

private:
    std::map<int, Account> accounts_;
    int nextAccountId_{1};
};

}  // namespace bank
