// student.cpp — تمرین: پیاده‌سازی اعضای Student
// این فایل را همراه با exercise_01.cpp کامپایل کنید:
//   g++ -std=c++17 -Wall -Wextra -Wpedantic exercise_01.cpp student.cpp -o student

#include "student.h"

#include <utility>

namespace school {

// TODO ۱: سازنده — name_ و grade_ را مقداردهی کنید
Student::Student(std::string name, int grade)
    : name_(""), grade_(0) {
    static_cast<void>(name);
    static_cast<void>(grade);
}

// TODO ۲: name() را const پیاده کنید
const std::string& Student::name() const {
    return name_;
}

// TODO ۳: grade()
int Student::grade() const {
    return grade_;
}

// TODO ۴: passed() — نمرهٔ ۱۰ و بالاتر قبول است
bool Student::passed() const {
    return false;
}

// TODO ۵: setGrade — نمرهٔ منفی را رد کنید (بدون تغییر مقدار قبلی)
void Student::setGrade(int grade) {
    static_cast<void>(grade);
}

}  // namespace school
