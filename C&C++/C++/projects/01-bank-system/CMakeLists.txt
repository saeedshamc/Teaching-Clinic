cmake_minimum_required(VERSION 3.16)

project(bank_app
    VERSION 1.0.0
    DESCRIPTION "پروژهٔ ۱ — سیستم بانکی چندحسابی با دفتر تراکنش و ذخیره‌سازی"
    LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(bank_app
    src/main.cpp
    src/money.cpp
    src/account.cpp
    src/bank.cpp)

target_include_directories(bank_app PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/include)

target_compile_options(bank_app PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)
