// student.cpp — راه‌حل تمرین ۱: پیاده‌سازی اعضای Student
// ساخت:
//   g++ -std=c++17 -Wall -Wextra -Wpedantic exercise_01.cpp solution/student.cpp -o student

#include "../student.h"

#include <utility>

namespace school {

Student::Student(std::string name, int grade)
    : name_(std::move(name)), grade_(grade) {}

const std::string& Student::name() const {
    return name_;
}

int Student::grade() const {
    return grade_;
}

bool Student::passed() const {
    return grade_ >= kPassMark;
}

void Student::setGrade(int grade) {
    if (grade < 0) {
        return;             // مقدار نامعتبر: نمرهٔ قبلی دست‌نخورده می‌ماند
    }
    grade_ = grade;
}

}  // namespace school
