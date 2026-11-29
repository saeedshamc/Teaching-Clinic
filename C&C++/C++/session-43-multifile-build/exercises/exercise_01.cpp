// exercise_01.cpp — تمرین ۱: ساخت و لینک یک پروژهٔ سه‌فایلی
//
// سه فایل دارید: exercise_01.cpp (همین فایل)، student.h و student.cpp.
//
// TODO:
//   ۱. سه TODO را در student.cpp کامل کنید.
//   ۲. پروژه را با دستور زیر بسازید (هر فایل جداگانه کامپایل، بعد لینک):
//        g++ -std=c++17 -Wall -Wextra -Wpedantic -c student.cpp -o student.o
//        g++ -std=c++17 -Wall -Wextra -Wpedantic -c exercise_01.cpp -o exercise_01.o
//        g++ student.o exercise_01.o -o student
//   ۳. همین سه دستور را در یک دستور ترکیبی هم امتحان کنید.
//
// نمونهٔ انتظاری:
//   --- دانشجوها ---
//     Sara: 18 — قبول
//     Ali: 7 — مردود
//   میانگین Sara و Ali: 12.5
//   --- تغییر نمره ---
//     Ali بعد از setGrade(12): 12 — قبول
//     setGrade(-5) رد شد، نمره ماند: 12
//   --- ثابت‌های هدر ---
//     نمرهٔ قبولی: 10

#include "student.h"

#include <iostream>
#include <string>
#include <vector>

int main() {
    std::vector<school::Student> students{
        school::Student{"Sara", 18},
        school::Student{"Ali", 7},
    };

    std::cout << "--- دانشجوها ---\n";
    for (const school::Student& student : students) {
        std::cout << "  " << student.name() << ": " << student.grade()
                  << " — " << (student.passed() ? "قبول" : "مردود") << "\n";
    }

    std::cout << "میانگین " << students[0].name() << " و " << students[1].name()
              << ": " << school::average(students[0].grade(), students[1].grade()) << "\n";

    std::cout << "--- تغییر نمره ---\n";
    students[1].setGrade(12);
    std::cout << "  " << students[1].name() << " بعد از setGrade(12): "
              << students[1].grade() << " — " << (students[1].passed() ? "قبول" : "مردود") << "\n";
    students[1].setGrade(-5);
    std::cout << "  setGrade(-5) رد شد، نمره ماند: " << students[1].grade() << "\n";

    std::cout << "--- ثابت‌های هدر ---\n";
    std::cout << "  نمرهٔ قبولی: " << school::kPassMark << "\n";
    return 0;
}
