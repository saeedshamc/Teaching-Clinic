// exercise_01_solution.cpp — راه‌حل تمرین ۱: تشخیص نوع با dynamic_cast
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o animals exercises/exercise_01_solution.cpp

#include <iostream>
#include <memory>
#include <string>
#include <utility>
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
    if (const auto* dog = dynamic_cast<const Dog*>(&animal)) {
        std::cout << "  سگ — صاحب: " << dog->owner() << "\n";
    } else if (const auto* cat = dynamic_cast<const Cat*>(&animal)) {
        std::cout << "  گربه — " << cat->lives() << " جان\n";
    } else {
        std::cout << "  حیوان ناشناس\n";
    }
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

    std::cout << "--- پیمایش با مرجع پایه ---\n";
    for (const std::unique_ptr<Animal>& animal : animals) {
        if (dynamic_cast<const Dog*>(animal.get()) != nullptr) {
            std::cout << "  سگ تشخیص داده شد\n";
        } else {
            std::cout << "  سگ تشخیص داده نشد\n";
        }
    }
    return 0;
}
