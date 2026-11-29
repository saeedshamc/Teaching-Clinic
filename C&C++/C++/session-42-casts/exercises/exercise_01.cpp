// exercise_01.cpp — تمرین ۱: تشخیص نوع در سلسله‌مراتب با dynamic_cast
//
// یک سلسله‌مراتب حیوانات داریم: Animal پایه، Dog و Cat مشتق‌شده.
//
// TODO:
//   ۱. تابع describe را کامل کنید تا با dynamic_cast نوع واقعی را تشخیص دهد:
//        - اگر Dog بود:  "سگ — صاحب: <owner>"
//        - اگر Cat بود:  "گربه — <lives> جان"
//        - در غیر این صورت: "حیوان ناشناس"
//   ۲. در main سه حیوان بسازید (سگ، گربه، سگ) و همه را describe کنید.
//
// نمونهٔ انتظاری:
//   --- فهرست حیوانات ---
//     سگ — صاحب: Saeed
//     گربه — 7 جان
//     سگ — صاحب: Ali
//   --- پیمایش با مرجع پایه ---
//     سگ تشخیص داده شد
//     گربه تشخیص داده نشد
//
// راهنما:
//   const auto* dog = dynamic_cast<const Dog*>(&animal);
//   اگر animal واقعاً Dog نباشد، dog برابر nullptr است.
//   برای مرجع، dynamic_cast<const Dog&> در صورت شکست std::bad_cast می‌دهد.

#include <iostream>
#include <memory>
#include <string>
#include <vector>

class Animal {
public:
    virtual ~Animal() = default;

    virtual std::string name() const = 0;
};

class Dog : public Animal {
public:
    explicit Dog(std::string owner)
        : owner_(std::move(owner)) {}

    std::string name() const override {
        return "سگ";
    }

    const std::string& owner() const {
        return owner_;
    }

private:
    std::string owner_;
};

class Cat : public Animal {
public:
    explicit Cat(int lives)
        : lives_(lives) {}

    std::string name() const override {
        return "گربه";
    }

    int lives() const {
        return lives_;
    }

private:
    int lives_;
};

void describe(const Animal& animal) {
    // TODO: با dynamic_cast نوع را تشخیص دهید
    std::cout << "  حیوان ناشناس (" << animal.name() << ")\n";
}

int main() {
    std::vector<std::unique_ptr<Animal>> animals;
    animals.push_back(std::make_unique<Dog>("Saeed"));
    animals.push_back(std::make_unique<Cat>(7));
    animals.push_back(std::make_unique<Dog>("Ali"));

    std::cout << "--- فهرست حیوانات ---\n";
    for (const std::unique_ptr<Animal>& animal : animals) {
        describe(*animal);
    }

    // TODO: بررسی کنید کدام حیوان از نوع Dog است و پیام مناسب چاپ کنید

    return 0;
}
