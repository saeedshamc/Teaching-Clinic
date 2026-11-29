#pragma once

#include <stdexcept>
#include <string>
#include <vector>

#include "money.h"

namespace bank {

enum class AccountType { Checking, Savings };

std::string toString(AccountType type);
AccountType accountTypeFromString(const std::string& text);

enum class EntryKind { Deposit, Withdrawal, TransferIn, TransferOut, Interest, Fee };

std::string toString(EntryKind kind);
EntryKind entryKindFromString(const std::string& text);

/// تراکنشی در دفتر حساب. amount علامت‌دار است: واریز مثبت، برداشت منفی.
struct Entry {
    int sequence{0};
    EntryKind kind{EntryKind::Deposit};
    Money amount;
    std::string note;
};

class BankError : public std::runtime_error {
public:
    explicit BankError(const std::string& message) : std::runtime_error(message) {}
};

class InsufficientFunds : public BankError {
public:
    InsufficientFunds(const std::string& message, Money available, Money requested)
        : BankError(message), available_(available), requested_(requested) {}

    Money available() const noexcept { return available_; }
    Money requested() const noexcept { return requested_; }

private:
    Money available_{};
    Money requested_{};
};

class UnknownAccount : public BankError {
public:
    explicit UnknownAccount(int id);

    int id() const noexcept { return id_; }

private:
    int id_{0};
};

/// حساب بانکی با دفتر تراکنش تغییرناپذیر (append-only).
/// موجودی هیچ‌وقت مستقیم نوشته نمی‌شود؛ همیشه از جمع تراکنش‌ها می‌آید.
class Account {
public:
    Account(int id, std::string owner, AccountType type, Money overdraftLimit,
            double interestRate);
    Account(int id, std::string owner, AccountType type, Money overdraftLimit,
            double interestRate, std::vector<Entry> history);

    int id() const noexcept { return id_; }
    const std::string& owner() const noexcept { return owner_; }
    AccountType type() const noexcept { return type_; }
    Money balance() const noexcept { return balance_; }
    Money overdraftLimit() const noexcept { return overdraftLimit_; }
    Money available() const noexcept { return balance_ + overdraftLimit_; }
    double interestRate() const noexcept { return interestRate_; }
    bool isOverdrawn() const noexcept { return balance_.isNegative(); }
    const std::vector<Entry>& entries() const noexcept { return entries_; }

    int deposit(Money amount, std::string note);
    int withdraw(Money amount, std::string note);
    int addInterest();
    int chargeFee(Money fee, std::string note);

    std::string recordLine() const;
    std::vector<std::string> entryLines() const;
    static Account fromRecordLine(const std::string& line);
    void appendEntry(const Entry& entry);

private:
    void apply(Entry entry);
    int nextSequence() const noexcept;

    int id_{0};
    std::string owner_;
    AccountType type_{AccountType::Checking};
    Money overdraftLimit_{};
    double interestRate_{0.0};
    Money balance_{};
    std::vector<Entry> entries_;
};

}  // namespace bank
