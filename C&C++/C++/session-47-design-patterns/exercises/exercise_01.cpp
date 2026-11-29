// تمرین ۱ — کارخانهٔ شکل‌ها
//
// کلاس Triangle نوشته شده ولی دو جای آن ناقص است:
//   TODO ۱: مساحت مثلث را حساب کنید (قاعده × ارتفاع ÷ ۲).
//   TODO ۲: در ShapeFactory شاخهٔ "triangle" را اضافه کنید.
//
// الان برای مثلث پیام «نوع ناشناخته» چاپ می‌شود و مساحت آن صفر است.
#include <iostream>
#include <memory>
#include <string>
#include <vector>

namespace {

class Shape {
public:
    virtual ~Shape() = default;
    virtual std::string name() const = 0;
    virtual double area() const = 0;
};

class Circle : public Shape {
public:
    explicit Circle(double radius) : radius_(radius) {}
    std::string name() const override { return "دایره"; }
    double area() const override { return 3.14159 * radius_ * radius_; }

private:
    double radius_;
};

class Triangle : public Shape {
public:
    Triangle(double base, double height) : base_(base), height_(height) {}

    std::string name() const override { return "مثلث"; }

    double area() const override {
        // TODO ۱: فرمول مساحت مثلث
        return 0.0;
    }

private:
    double base_;
    double height_;
};

class ShapeFactory {
public:
    std::unique_ptr<Shape> create(const std::string& kind, double a, double b) const {
        if (kind == "circle") {
            return std::make_unique<Circle>(a);
        }
        // TODO ۲: شاخهٔ "triangle" با make_unique<Triangle>(a, b)
        (void)b; // در راه‌حل برای ارتفاع مثلث استفاده می‌شود
        return nullptr;
    }
};

} // namespace

int main() {
    const ShapeFactory factory;
    const std::vector<std::string> kinds{"circle", "triangle"};

    for (const std::string& kind : kinds) {
        const std::unique_ptr<Shape> shape = factory.create(kind, 6.0, 4.0);
        if (!shape) {
            std::cout << "  نوع ناشناخته: " << kind << "\n";
            continue;
        }
        std::cout << "  " << shape->name() << ": " << shape->area() << "\n";
    }

    return 0;
}
