#include "account.h"

#include <cmath>
#include <sstream>
#include <stdexcept>
#include <utility>

namespace bank {
namespace {

std::string sanitize(std::string text) {
    for (char& ch : text) {
        if (ch == '|' || ch == '\n' || ch == '\r') {
            ch = ' ';
        }
    }
    return text;
}

std::vector<std::string> splitFields(const std::string& line, std::size_t expected) {
    std::vector<std::string> fields;
    std::size_t start = 0;
    while (true) {
        const std::size_t bar = line.find('|', start);
        if (bar == std::string::npos) {
            fields.push_back(line.substr(start));
            break;
        }
        fields.push_back(line.substr(start, bar - start));
        start = bar + 1;
        if (fields.size() + 1 > expected) {
            // فیلد آخر (توضیح) می‌تواند خودش شامل '|' باشد.
            fields.push_back(line.substr(start));
            break;
        }
    }
    if (fields.size() != expected) {
        throw BankError("تعداد فیلدهای رکورد درست نیست: " + line);
    }
    return fields;
}

void validateOwner(const std::string& owner) {
    if (owner.empty()) {
        throw std::invalid_argument("نام صاحب حساب نمی‌تواند خالی باشد");
    }
    if (owner.find('|') != std::string::npos) {
        throw std::invalid_argument("نام صاحب حساب نباید شامل '|' باشد");
    }
}

void validateAmount(Money amount) {
    if (amount <= Money{}) {
        throw BankError("مبلغ باید بزرگ‌تر از صفر باشد");
    }
}

}  // namespace

std::string toString(AccountType type) {
    return type == AccountType::Savings ? "savings" : "checking";
}

AccountType accountTypeFromString(const std::string& text) {
    if (text == "savings") {
        return AccountType::Savings;
    }
    if (text == "checking") {
        return AccountType::Checking;
    }
    throw BankError("نوع حساب ناشناخته: " + text);
}

std::string toString(EntryKind kind) {
    switch (kind) {
        case EntryKind::Deposit: return "deposit";
        case EntryKind::Withdrawal: return "withdrawal";
        case EntryKind::TransferIn: return "transfer-in";
        case EntryKind::TransferOut: return "transfer-out";
        case EntryKind::Interest: return "interest";
        case EntryKind::Fee: return "fee";
    }
    return "deposit";
}

EntryKind entryKindFromString(const std::string& text) {
    if (text == "deposit") return EntryKind::Deposit;
    if (text == "withdrawal") return EntryKind::Withdrawal;
    if (text == "transfer-in") return EntryKind::TransferIn;
    if (text == "transfer-out") return EntryKind::TransferOut;
    if (text == "interest") return EntryKind::Interest;
    if (text == "fee") return EntryKind::Fee;
    throw BankError("نوع تراکنش ناشناخته: " + text);
}

UnknownAccount::UnknownAccount(int id)
    : BankError("حساب با شناسهٔ " + std::to_string(id) + " وجود ندارد"), id_(id) {}

Account::Account(int id, std::string owner, AccountType type, Money overdraftLimit,
                 double interestRate)
    : id_(id), owner_(std::move(owner)), type_(type), overdraftLimit_(overdraftLimit),
      interestRate_(interestRate) {
    if (id_ <= 0) {
        throw std::invalid_argument("شناسهٔ حساب باید مثبت باشد");
    }
    validateOwner(owner_);
    if (overdraftLimit_.isNegative()) {
        throw std::invalid_argument("سقف برداشت از موجودی منفی نمی‌تواند باشد");
    }
    if (interestRate_ < 0.0 || interestRate_ > 1.0) {
        throw std::invalid_argument("نرخ سود باید در بازهٔ 0 تا 1 باشد");
    }
}

Account::Account(int id, std::string owner, AccountType type, Money overdraftLimit,
                 double interestRate, std::vector<Entry> history)
    : Account(id, std::move(owner), type, overdraftLimit, interestRate) {
    for (const Entry& entry : history) {
        apply(entry);
    }
}

int Account::nextSequence() const noexcept {
    return entries_.empty() ? 1 : entries_.back().sequence + 1;
}

void Account::apply(Entry entry) {
    entry.sequence = nextSequence();
    balance_ += entry.amount;
    entries_.push_back(std::move(entry));
}

void Account::appendEntry(const Entry& entry) {
    apply(entry);
}

int Account::deposit(Money amount, std::string note) {
    validateAmount(amount);
    const int sequence = nextSequence();
    apply(Entry{0, EntryKind::Deposit, amount, sanitize(std::move(note))});
    return sequence;
}

int Account::withdraw(Money amount, std::string note) {
    validateAmount(amount);
    if (amount > available()) {
        throw InsufficientFunds(
            "موجودی کافی نیست: قابل برداشت " + available().toString() + "، درخواست " +
                amount.toString(),
            available(), amount);
    }
    const int sequence = nextSequence();
    apply(Entry{0, EntryKind::Withdrawal, Money{-amount.cents()}, sanitize(std::move(note))});
    return sequence;
}

int Account::addInterest() {
    if (interestRate_ <= 0.0 || balance_ <= Money{}) {
        return 0;
    }
    const Money interest = Money::percentOf(balance_, interestRate_ / 12.0);
    if (interest.cents() == 0) {
        return 0;
    }
    const int sequence = nextSequence();
    apply(Entry{0, EntryKind::Interest, interest,
                "سود ماهانه با نرخ " + std::to_string(interestRate_ * 100.0).substr(0, 5) + "٪"});
    return sequence;
}

int Account::chargeFee(Money fee, std::string note) {
    validateAmount(fee);
    const int sequence = nextSequence();
    apply(Entry{0, EntryKind::Fee, Money{-fee.cents()}, sanitize(std::move(note))});
    return sequence;
}

std::string Account::recordLine() const {
    std::ostringstream out;
    out << "A|" << id_ << '|' << owner_ << '|' << toString(type_) << '|'
        << overdraftLimit_.cents() << '|' << interestRate_;
    return out.str();
}

std::vector<std::string> Account::entryLines() const {
    std::vector<std::string> lines;
    lines.reserve(entries_.size());
    for (const Entry& entry : entries_) {
        std::ostringstream out;
        out << "E|" << id_ << '|' << entry.sequence << '|' << toString(entry.kind) << '|'
            << entry.amount.cents() << '|' << entry.note;
        lines.push_back(out.str());
    }
    return lines;
}

Account Account::fromRecordLine(const std::string& line) {
    const std::vector<std::string> fields = splitFields(line, 6);
    if (fields[0] != "A") {
        throw BankError("رکورد حساب باید با A شروع شود");
    }
    return Account(std::stoi(fields[1]), fields[2], accountTypeFromString(fields[3]),
                   Money{std::stoll(fields[4])}, std::stod(fields[5]));
}

}  // namespace bank
