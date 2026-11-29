#include "bank.h"

#include <algorithm>
#include <fstream>
#include <sstream>

namespace bank {

int Bank::openAccount(const std::string& owner, AccountType type, Money overdraftLimit,
                      double interestRate) {
    const int id = nextAccountId_++;
    accounts_.emplace(id, Account(id, owner, type, overdraftLimit, interestRate));
    return id;
}

bool Bank::hasAccount(int id) const {
    return accounts_.find(id) != accounts_.end();
}

const Account& Bank::account(int id) const {
    const auto it = accounts_.find(id);
    if (it == accounts_.end()) {
        throw UnknownAccount(id);
    }
    return it->second;
}

Account& Bank::account(int id) {
    const auto it = accounts_.find(id);
    if (it == accounts_.end()) {
        throw UnknownAccount(id);
    }
    return it->second;
}

void Bank::deposit(int accountId, Money amount, const std::string& note) {
    account(accountId).deposit(amount, note);
}

void Bank::withdraw(int accountId, Money amount, const std::string& note) {
    account(accountId).withdraw(amount, note);
}

void Bank::transfer(int fromId, int toId, Money amount, const std::string& note) {
    if (fromId == toId) {
        throw BankError("انتقال به همان حساب ممکن نیست");
    }
    Account& source = account(fromId);
    Account& target = account(toId);

    // هر دو حساب پیش از تغییر بررسی می‌شوند تا انتقال نیمه‌کاره نماند.
    if (amount > source.available()) {
        throw InsufficientFunds("موجودی حساب مبدأ کافی نیست", source.available(), amount);
    }
    source.withdraw(amount, note.empty() ? "انتقال به حساب " + std::to_string(toId) : note);
    target.appendEntry(Entry{0, EntryKind::TransferIn, amount,
                             note.empty() ? "انتقال از حساب " + std::to_string(fromId) : note});
}

Money Bank::accrueInterest() {
    Money paid;
    for (auto& [id, acct] : accounts_) {
        (void)id;
        if (acct.type() == AccountType::Savings) {
            acct.addInterest();
            if (!acct.entries().empty() && acct.entries().back().kind == EntryKind::Interest) {
                paid += acct.entries().back().amount;
            }
        }
    }
    return paid;
}

int Bank::chargeFeesForOverdrawn(Money monthlyFee, const std::string& note) {
    int charged = 0;
    for (auto& [id, acct] : accounts_) {
        (void)id;
        if (acct.isOverdrawn()) {
            acct.chargeFee(monthlyFee, note);
            ++charged;
        }
    }
    return charged;
}

Money Bank::totalBalance() const {
    Money total;
    for (const auto& [id, acct] : accounts_) {
        (void)id;
        total += acct.balance();
    }
    return total;
}

Money Bank::totalOverdraftUsed() const {
    Money used;
    for (const auto& [id, acct] : accounts_) {
        (void)id;
        if (acct.balance().isNegative()) {
            used += acct.balance().abs();
        }
    }
    return used;
}

std::vector<int> Bank::accountIds() const {
    std::vector<int> ids;
    ids.reserve(accounts_.size());
    for (const auto& [id, acct] : accounts_) {
        (void)acct;
        ids.push_back(id);
    }
    return ids;
}

std::vector<int> Bank::rankedByBalance() const {
    std::vector<int> ids = accountIds();
    std::sort(ids.begin(), ids.end(), [this](int left, int right) {
        const Money a = accounts_.at(left).balance();
        const Money b = accounts_.at(right).balance();
        if (a != b) {
            return a > b;
        }
        return left < right;
    });
    return ids;
}

void Bank::save(const std::string& path) const {
    std::ofstream out(path, std::ios::trunc);
    if (!out) {
        throw BankError("نوشتن فایل «" + path + "» ممکن نشد");
    }
    for (const auto& [id, acct] : accounts_) {
        (void)id;
        out << acct.recordLine() << '\n';
        for (const std::string& line : acct.entryLines()) {
            out << line << '\n';
        }
    }
    out.flush();
    if (!out) {
        throw BankError("ذخیرهٔ داده در «" + path + "» کامل نشد");
    }
}

Bank Bank::load(const std::string& path) {
    std::ifstream in(path);
    if (!in) {
        throw BankError("خواندن فایل «" + path + "» ممکن نشد");
    }

    Bank bank;
    std::map<int, std::vector<Entry>> histories;
    std::string line;
    int lineNumber = 0;
    while (std::getline(in, line)) {
        ++lineNumber;
        if (line.empty()) {
            continue;
        }
        try {
            if (line[0] == 'A') {
                Account acct = Account::fromRecordLine(line);
                bank.nextAccountId_ = std::max(bank.nextAccountId_, acct.id() + 1);
                bank.accounts_.emplace(acct.id(), std::move(acct));
            } else if (line[0] == 'E') {
                std::istringstream stream(line);
                std::string tag;
                std::string accountIdText;
                std::string sequenceText;
                std::string kindText;
                std::string centsText;
                std::getline(stream, tag, '|');
                std::getline(stream, accountIdText, '|');
                std::getline(stream, sequenceText, '|');
                std::getline(stream, kindText, '|');
                std::getline(stream, centsText, '|');
                std::string note;
                std::getline(stream, note);

                const int accountId = std::stoi(accountIdText);
                if (!bank.hasAccount(accountId)) {
                    throw BankError("تراکنش برای حساب ناموجود " + accountIdText);
                }
                Entry entry;
                entry.sequence = std::stoi(sequenceText);
                entry.kind = entryKindFromString(kindText);
                entry.amount = Money{std::stoll(centsText)};
                entry.note = note;
                histories[accountId].push_back(entry);
            } else {
                throw BankError("نوع رکورد ناشناخته: " + line);
            }
        } catch (const std::exception& error) {
            throw BankError("خط " + std::to_string(lineNumber) + ": " + error.what());
        }
    }

    // تراکنش‌ها بعد از ساخت همهٔ حساب‌ها بازپخش می‌شوند تا موجودی از دفتر بازسازی شود.
    for (auto& [accountId, history] : histories) {
        Account& acct = bank.account(accountId);
        for (const Entry& entry : history) {
            acct.appendEntry(entry);
        }
    }
    return bank;
}

}  // namespace bank
