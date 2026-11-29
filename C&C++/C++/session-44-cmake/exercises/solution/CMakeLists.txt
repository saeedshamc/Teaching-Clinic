# CMakeLists.txt — راه‌حل تمرین
#
# ساخت:
#   cmake -S . -B build
#   cmake --build build

cmake_minimum_required(VERSION 3.16)
project(mathdemo LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# ۱) کتابخانهٔ کوچک
add_library(mathlib STATIC ${CMAKE_CURRENT_SOURCE_DIR}/../src/mathlib.cpp)

# ۲) هدرها برای هر مصرف‌کننده‌ای که به mathlib لینک شود پیدا می‌شوند
target_include_directories(mathlib PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/../include)

# ۳) برنامه و لینک به کتابخانه
add_executable(mathdemo ${CMAKE_CURRENT_SOURCE_DIR}/../src/main.cpp)
target_link_libraries(mathdemo PRIVATE mathlib)
