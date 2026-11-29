#include "matrix.h"

#include <algorithm>
#include <cmath>
#include <iomanip>
#include <ostream>
#include <string>

namespace linalg {

Matrix::Matrix(std::size_t rows, std::size_t cols, double fill)
    : rows_(rows), cols_(cols), data_(rows * cols, fill) {}

Matrix Matrix::identity(std::size_t n) {
    Matrix m(n, n);
    for (std::size_t i = 0; i < n; ++i) {
        m(i, i) = 1.0;
    }
    return m;
}

void Matrix::require(bool condition, const char* message) const {
    if (!condition) {
        throw std::invalid_argument(std::string("Matrix: ") + message);
    }
}

double& Matrix::operator()(std::size_t r, std::size_t c) {
    require(r < rows_ && c < cols_, "اندیس خارج از محدوده");
    return data_[r * cols_ + c];
}

double Matrix::operator()(std::size_t r, std::size_t c) const {
    require(r < rows_ && c < cols_, "اندیس خارج از محدوده");
    return data_[r * cols_ + c];
}

Matrix Matrix::operator+(const Matrix& other) const {
    require(rows_ == other.rows_ && cols_ == other.cols_, "جمع با ابعاد ناسازگار");
    Matrix out(rows_, cols_);
    for (std::size_t i = 0; i < data_.size(); ++i) {
        out.data_[i] = data_[i] + other.data_[i];
    }
    return out;
}

Matrix Matrix::operator-(const Matrix& other) const {
    require(rows_ == other.rows_ && cols_ == other.cols_, "تفریق با ابعاد ناسازگار");
    Matrix out(rows_, cols_);
    for (std::size_t i = 0; i < data_.size(); ++i) {
        out.data_[i] = data_[i] - other.data_[i];
    }
    return out;
}

Matrix Matrix::operator*(const Matrix& other) const {
    require(cols_ == other.rows_, "ضرب با ابعاد ناسازگار");
    Matrix out(rows_, other.cols_);
    for (std::size_t i = 0; i < rows_; ++i) {
        for (std::size_t k = 0; k < cols_; ++k) {
            const double aik = data_[i * cols_ + k];
            if (aik == 0.0) {
                continue;
            }
            for (std::size_t j = 0; j < other.cols_; ++j) {
                out.data_[i * other.cols_ + j] += aik * other.data_[k * other.cols_ + j];
            }
        }
    }
    return out;
}

Matrix Matrix::operator*(double scalar) const {
    Matrix out(rows_, cols_);
    for (std::size_t i = 0; i < data_.size(); ++i) {
        out.data_[i] = data_[i] * scalar;
    }
    return out;
}

Matrix Matrix::transpose() const {
    Matrix out(cols_, rows_);
    for (std::size_t r = 0; r < rows_; ++r) {
        for (std::size_t c = 0; c < cols_; ++c) {
            out(c, r) = (*this)(r, c);
        }
    }
    return out;
}

double Matrix::dot(const std::vector<double>& a, const std::vector<double>& b) {
    if (a.size() != b.size()) {
        throw std::invalid_argument("dot: ابعاد ناسازگار");
    }
    double sum = 0.0;
    for (std::size_t i = 0; i < a.size(); ++i) {
        sum += a[i] * b[i];
    }
    return sum;
}

double Matrix::normInf() const {
    double best = 0.0;
    for (std::size_t r = 0; r < rows_; ++r) {
        double sum = 0.0;
        for (std::size_t c = 0; c < cols_; ++c) {
            sum += std::fabs((*this)(r, c));
        }
        best = std::max(best, sum);
    }
    return best;
}

bool Matrix::lu(std::vector<double>& luData, std::vector<std::size_t>& perm, int& sign) const {
    require(rows_ == cols_, "LU فقط برای ماتریس مربعی");
    const std::size_t n = rows_;
    luData = data_;
    perm.resize(n);
    for (std::size_t i = 0; i < n; ++i) {
        perm[i] = i;
    }
    sign = 1;

    for (std::size_t k = 0; k < n; ++k) {
        std::size_t pivot = k;
        double best = std::fabs(luData[k * n + k]);
        for (std::size_t i = k + 1; i < n; ++i) {
            const double value = std::fabs(luData[i * n + k]);
            if (value > best) {
                best = value;
                pivot = i;
            }
        }
        if (best < 1e-14) {
            return false;
        }
        if (pivot != k) {
            for (std::size_t j = 0; j < n; ++j) {
                std::swap(luData[k * n + j], luData[pivot * n + j]);
            }
            std::swap(perm[k], perm[pivot]);
            sign = -sign;
        }
        const double pivotValue = luData[k * n + k];
        for (std::size_t i = k + 1; i < n; ++i) {
            const double factor = luData[i * n + k] / pivotValue;
            luData[i * n + k] = factor;
            if (factor == 0.0) {
                continue;
            }
            for (std::size_t j = k + 1; j < n; ++j) {
                luData[i * n + j] -= factor * luData[k * n + j];
            }
        }
    }
    return true;
}

double Matrix::determinant() const {
    std::vector<double> luData;
    std::vector<std::size_t> perm;
    int sign = 1;
    if (!lu(luData, perm, sign)) {
        return 0.0;
    }
    const std::size_t n = rows_;
    double det = static_cast<double>(sign);
    for (std::size_t i = 0; i < n; ++i) {
        det *= luData[i * n + i];
    }
    return det;
}

std::vector<double> Matrix::solve(const std::vector<double>& b) const {
    require(rows_ == cols_, "solve فقط برای ماتریس مربعی");
    if (b.size() != rows_) {
        throw std::invalid_argument("solve: طول بردار b با ابعاد ماتریس نمی‌خواند");
    }
    std::vector<double> luData;
    std::vector<std::size_t> perm;
    int sign = 1;
    if (!lu(luData, perm, sign)) {
        throw std::runtime_error("solve: ماتریس تکین است");
    }
    const std::size_t n = rows_;
    std::vector<double> y(n, 0.0);
    for (std::size_t i = 0; i < n; ++i) {
        double sum = b[perm[i]];
        for (std::size_t j = 0; j < i; ++j) {
            sum -= luData[i * n + j] * y[j];
        }
        y[i] = sum;
    }
    std::vector<double> x(n, 0.0);
    for (std::size_t i = n; i-- > 0;) {
        double sum = y[i];
        for (std::size_t j = i + 1; j < n; ++j) {
            sum -= luData[i * n + j] * x[j];
        }
        x[i] = sum / luData[i * n + i];
    }
    return x;
}

Matrix Matrix::inverse() const {
    require(rows_ == cols_, "inverse فقط برای ماتریس مربعی");
    const std::size_t n = rows_;
    Matrix out(n, n);
    for (std::size_t c = 0; c < n; ++c) {
        std::vector<double> e(n, 0.0);
        e[c] = 1.0;
        const std::vector<double> column = solve(e);
        for (std::size_t r = 0; r < n; ++r) {
            out(r, c) = column[r];
        }
    }
    return out;
}

double Matrix::maxAbsDiff(const Matrix& other) const {
    require(rows_ == other.rows_ && cols_ == other.cols_, "مقایسه با ابعاد ناسازگار");
    double best = 0.0;
    for (std::size_t i = 0; i < data_.size(); ++i) {
        best = std::max(best, std::fabs(data_[i] - other.data_[i]));
    }
    return best;
}

std::vector<double> Matrix::row(std::size_t r) const {
    require(r < rows_, "ردیف خارج از محدوده");
    return std::vector<double>(data_.begin() + static_cast<std::ptrdiff_t>(r * cols_),
                               data_.begin() + static_cast<std::ptrdiff_t>((r + 1) * cols_));
}

void Matrix::print(std::ostream& os, int precision) const {
    const auto oldFlags = os.flags();
    const auto oldPrecision = os.precision();
    os << std::fixed << std::setprecision(precision);
    for (std::size_t r = 0; r < rows_; ++r) {
        os << "  [";
        for (std::size_t c = 0; c < cols_; ++c) {
            if (c != 0) {
                os << ' ';
            }
            os << std::setw(precision + 5) << (*this)(r, c);
        }
        os << " ]\n";
    }
    os.flags(oldFlags);
    os.precision(oldPrecision);
}

}  // namespace linalg
