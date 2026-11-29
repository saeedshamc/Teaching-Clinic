// 02_dynamic_cast.cpp — dynamic_cast و RTTI در سلسله‌مراتب چندریخت
// کامپایل: g++ -std=c++17 -Wall -Wextra -Wpedantic -o dynamic_cast_demo examples/02_dynamic_cast.cpp

#include <iostream>
#include <memory>
#include <string>
#include <typeinfo>
#include <vector>

class Shape {
public:
    virtual ~Shape() = default;

    virtual std::string name() const = 0;
};

class Circle : public Shape {
public:
    explicit Circle(double radius)
        : radius_(radius) {}

    std::string name() const override {
        return "دایره";
    }

    double radius() const {
        return radius_;
    }

private:
    double radius_;
};

class Square : public Shape {
public:
    explicit Square(int side)
        : side_(side) {}

    std::string name() const override {
        return "مربع";
    }

    int side() const {
        return side_;
    }

private:
    int side_;
};

int main() {
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.push_back(std::make_unique<Circle>(2.5));
    shapes.push_back(std::make_unique<Square>(4));

    std::cout << "--- dynamic_cast با اشاره‌گر ---\n";
    for (const std::unique_ptr<Shape>& shape : shapes) {
        std::cout << "  " << shape->name();
        if (const auto* circle = dynamic_cast<const Circle*>(shape.get())) {
            std::cout << " → شعاع: " << circle->radius();
        } else {
            std::cout << " → شعاع ندارد";
        }
        std::cout << "\n";
    }

    std::cout << "--- dynamic_cast با مرجع ---\n";
    Shape& first = *shapes[0];
    const auto& asCircle = dynamic_cast<const Circle&>(first);   // موفق
    std::cout << "  موفق: شعاع " << asCircle.radius() << "\n";

    Shape& second = *shapes[1];
    try {
        const auto& wrong = dynamic_cast<const Circle&>(second);
        std::cout << "  این خط نباید چاپ شود: " << wrong.radius() << "\n";
    } catch (const std::bad_cast& error) {
        std::cout << "  bad_cast گرفته شد: " << error.what() << "\n";
    }

    std::cout << "--- typeid ---\n";
    for (const std::unique_ptr<Shape>& shape : shapes) {
        std::cout << "  " << shape->name() << " → " << typeid(*shape).name() << "\n";
    }

    std::cout << "--- محدودیت ---\n";
    std::cout << "  dynamic_cast فقط روی کلاس چندریخت (با متد virtual) کار می‌کند.\n";
    return 0;
}
