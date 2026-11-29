#pragma once

#include <cstddef>
#include <iosfwd>
#include <stdexcept>
#include <vector>

namespace linalg {

class Matrix {
public:
    Matrix() = default;
    Matrix(std::size_t rows, std::size_t cols, double fill = 0.0);

    static Matrix identity(std::size_t n);

    std::size_t rows() const noexcept { return rows_; }
    std::size_t cols() const noexcept { return cols_; }
    bool square() const noexcept { return rows_ == cols_; }

    double& operator()(std::size_t r, std::size_t c);
    double operator()(std::size_t r, std::size_t c) const;

    Matrix operator+(const Matrix& other) const;
    Matrix operator-(const Matrix& other) const;
    Matrix operator*(const Matrix& other) const;
    Matrix operator*(double scalar) const;

    Matrix transpose() const;

    /// حاصل‌ضرب داخلی دو بردار هم‌اندازه.
    static double dot(const std::vector<double>& a, const std::vector<double>& b);

    /// نرم بی‌نهایت (بیشینهٔ مجموع قدر مطلق سطرها).
    double normInf() const;

    /// تجزیهٔ LU با جای‌گشت جزئی. false اگر ماتریس تکین باشد.
    bool lu(std::vector<double>& luData, std::vector<std::size_t>& perm, int& sign) const;

    /// دترمینان (۰ برای تکین).
    double determinant() const;

    /// حل Ax = b؛ استثنا اگر A تکین باشد یا ابعاد نخواند.
    std::vector<double> solve(const std::vector<double>& b) const;

    /// معکوس؛ استثنا اگر تکین باشد.
    Matrix inverse() const;

    /// بیشینهٔ قدر مطلق اختلاف درایه‌ها.
    double maxAbsDiff(const Matrix& other) const;

    /// ردیف به‌صورت بردار.
    std::vector<double> row(std::size_t r) const;

    void print(std::ostream& os, int precision = 6) const;

private:
    void require(bool condition, const char* message) const;

    std::size_t rows_ = 0;
    std::size_t cols_ = 0;
    std::vector<double> data_;
};

}  // namespace linalg
