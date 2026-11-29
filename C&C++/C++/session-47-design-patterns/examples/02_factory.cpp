// جلسهٔ ۴۷ — Factory Method
// برنامه هیچ‌جا new خام ندارد؛ ساخت شیء با کارخانه و unique_ptr انجام می‌شود.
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

    std::string name() const override {
        return "دایره";
    }

    double area() const override {
        return 3.14159 * radius_ * radius_;
    }

private:
    double radius_;
};

class Square : public Shape {
public:
    explicit Square(double side) : side_(side) {}

    std::string name() const override {
        return "مربع";
    }

    double area() const override {
        return side_ * side_;
    }

private:
    double side_;
};

// کارخانه: تنها جایی که می‌داند کدام کلاس ساخته می‌شود.
class ShapeFactory {
public:
    std::unique_ptr<Shape> create(const std::string& kind, double size) const {
        if (kind == "circle") {
            return std::make_unique<Circle>(size);
        }
        if (kind == "square") {
            return std::make_unique<Square>(size);
        }
        return nullptr; // نوع ناشناخته
    }
};

} // namespace

int main() {
    const ShapeFactory factory;

    struct Request {
        std::string kind;
        double size;
    };

    const std::vector<Request> requests{{"circle", 2.0}, {"square", 3.0}, {"triangle", 4.0}};

    for (const Request& request : requests) {
        const std::unique_ptr<Shape> shape = factory.create(request.kind, request.size);
        if (!shape) {
            std::cout << "  نوع ناشناخته: " << request.kind << "\n";
            continue;
        }
        std::cout << "  " << shape->name() << " با مساحت " << shape->area() << "\n";
    }

    return 0;
}
