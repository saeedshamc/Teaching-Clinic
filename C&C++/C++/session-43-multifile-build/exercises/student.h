// student.h — واسط ماژول دانشجو (این فایل را تغییر ندهید)
#ifndef EXERCISE_STUDENT_H
#define EXERCISE_STUDENT_H

#include <string>

namespace school {

inline constexpr int kPassMark = 10;

class Student {
public:
    Student(std::string name, int grade);

    const std::string& name() const;
    int grade() const;
    bool passed() const;
    void setGrade(int grade);

private:
    std::string name_;
    int grade_;
};

// میانگین دو نمره
inline double average(int first, int second) {
    return (first + second) / 2.0;
}

}  // namespace school

#endif  // EXERCISE_STUDENT_H
