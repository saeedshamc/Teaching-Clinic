# CMakeLists.txt — تمرین: این فایل ناقص است
#
# ساخت:
#   cmake -S . -B build
#   cmake --build build
#
# هدف: دو فایل منبع داریم (src/mathlib.cpp و src/main.cpp) و یک هدر در include/.
# الان CMake فقط main.cpp را می‌سازد و لینک شکست می‌خورد، چون mathlib.cpp
# هیچ‌جا کامپایل نمی‌شود و include/ هم در مسیر جست‌وجوی هدر نیست.
#
# TODO ۱: کتابخانهٔ mathlib را از src/mathlib.cpp بسازید (STATIC).
# TODO ۲: پوشهٔ include را برای mathlib با PUBLIC عمومی کنید.
# TODO ۳: برنامهٔ mathdemo را به mathlib لینک کنید (PRIVATE).

cmake_minimum_required(VERSION 3.16)
project(mathdemo LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# TODO ۱ و ۲ اینجا

add_executable(mathdemo src/main.cpp)

# TODO ۳ اینجا
