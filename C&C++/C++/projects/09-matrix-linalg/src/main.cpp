#include "matrix.h"

#include <algorithm>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

namespace {

void printVector(const std::string& label, const std::vector<double>& v, int precision = 6) {
    std::cout << "  " << label << " = [";
    for (std::size_t i = 0; i < v.size(); ++i) {
        if (i != 0) std::cout << ", ";
        std::cout << std::fixed << std::setprecision(precision) << v[i];
    }
    std::cout << "]\n";
}

double residual(const linalg::Matrix& a, const std::vector<double>& x,
                const std::vector<double>& b) {
    std::vector<double> ax(a.rows(), 0.0);
    for (std::size_t r = 0; r < a.rows(); ++r) {
        for (std::size_t c = 0; c < a.cols(); ++c) {
            ax[r] += a(r, c) * x[c];
        }
    }
    double worst = 0.0;
    for (std::size_t i = 0; i < b.size(); ++i) {
        worst = std::max(worst, std::fabs(ax[i] - b[i]));
    }
    return worst;
}

}  // namespace

int main() {
    using linalg::Matrix;

    std::cout << "=== عملیات پایه ===\n";
    Matrix a(2, 3);
    a(0, 0) = 1; a(0, 1) = 2; a(0, 2) = 3;
    a(1, 0) = 4; a(1, 1) = 5; a(1, 2) = 6;
    Matrix b(3, 2);
    b(0, 0) = 7;  b(0, 1) = 8;
    b(1, 0) = 9;  b(1, 1) = 10;
    b(2, 0) = 11; b(2, 1) = 12;
    std::cout << "  A (2x3):\n";
    a.print(std::cout);
    std::cout << "  B (3x2):\n";
    b.print(std::cout);
    std::cout << "  A * B:\n";
    (a * b).print(std::cout);
    std::cout << "  B * A:\n";
    (b * a).print(std::cout);
    std::cout << "  A^T:\n";
    a.transpose().print(std::cout);
    std::cout << "  ||A||_inf = " << std::fixed << std::setprecision(6) << a.normInf()
              << "\n\n";

    std::cout << "=== حل دستگاه ۳×۳ ===\n";
    Matrix s(3, 3);
    s(0, 0) = 3;  s(0, 1) = 2;  s(0, 2) = -1;
    s(1, 0) = 2;  s(1, 1) = -2; s(1, 2) = 4;
    s(2, 0) = -1; s(2, 1) = 0.5; s(2, 2) = -1;
    std::cout << "  A:\n";
    s.print(std::cout);
    const std::vector<double> rhs = {1.0, -2.0, 0.0};
    printVector("b", rhs);
    const std::vector<double> x = s.solve(rhs);
    printVector("x", x);
    std::cout << "  ||Ax - b||_inf = " << std::scientific << std::setprecision(3)
              << residual(s, x, rhs) << std::fixed << "\n\n";

    std::cout << "=== دترمینان و معکوس ===\n";
    std::cout << "  det(A) = " << std::setprecision(6) << s.determinant() << '\n';
    const Matrix inv = s.inverse();
    std::cout << "  A^-1:\n";
    inv.print(std::cout);
    std::cout << "  ||A * A^-1 - I||_inf = " << std::scientific << std::setprecision(3)
              << (s * inv).maxAbsDiff(Matrix::identity(3)) << std::fixed << "\n\n";

    std::cout << "=== ماتریس تکین ===\n";
    Matrix singular(2, 2);
    singular(0, 0) = 1; singular(0, 1) = 2;
    singular(1, 0) = 2; singular(1, 1) = 4;
    std::cout << "  det = " << std::setprecision(6) << singular.determinant() << '\n';
    try {
        (void)singular.solve({1.0, 2.0});
        std::cout << "  خطا: باید استثنا می‌داد\n";
    } catch (const std::runtime_error& e) {
        std::cout << "  استثنا: " << e.what() << "\n\n";
    }

    std::cout << "=== ماتریس هیلبرت ۵×۵ (بدحالت) ===\n";
    Matrix h(5, 5);
    for (std::size_t r = 0; r < 5; ++r) {
        for (std::size_t c = 0; c < 5; ++c) {
            h(r, c) = 1.0 / static_cast<double>(r + c + 1);
        }
    }
    h.print(std::cout, 8);
    std::cout << "  det = " << std::scientific << std::setprecision(6) << h.determinant()
              << std::fixed << '\n';
    const std::vector<double> ones(5, 1.0);
    const std::vector<double> hx = h.solve(ones);
    printVector("x = H^-1 * 1", hx, 6);
    std::cout << "  ||Hx - 1||_inf = " << std::scientific << std::setprecision(3)
              << residual(h, hx, ones) << std::fixed << std::setprecision(6) << "\n\n";

    std::cout << "=== ماتریس دوران ۹۰ درجه ===\n";
    Matrix rot(2, 2);
    constexpr double kPi = 3.14159265358979323846;
    const double c = std::cos(kPi / 2.0);
    const double sn = std::sin(kPi / 2.0);
    rot(0, 0) = c; rot(0, 1) = -sn;
    rot(1, 0) = sn; rot(1, 1) = c;
    const std::vector<double> unit = {1.0, 0.0};
    std::vector<double> rotated(2, 0.0);
    for (std::size_t r = 0; r < 2; ++r) {
        for (std::size_t k = 0; k < 2; ++k) {
            rotated[r] += rot(r, k) * unit[k];
        }
    }
    printVector("R * (1, 0)", rotated);
    std::cout << "  det(R) = " << std::setprecision(6) << rot.determinant() << '\n';
    std::cout << "  ||R^T * R - I||_inf = " << std::scientific << std::setprecision(3)
              << (rot.transpose() * rot).maxAbsDiff(Matrix::identity(2)) << std::fixed
              << "\n";

    return 0;
}
