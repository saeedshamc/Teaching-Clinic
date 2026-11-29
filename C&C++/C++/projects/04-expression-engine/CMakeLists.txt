cmake_minimum_required(VERSION 3.16)

project(expression_engine
    VERSION 1.0.0
    DESCRIPTION "پروژهٔ ۴ — موتور عبارت ریاضی با پارسر، ارزیابی و مشتق نمادین"
    LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(expression_engine
    src/main.cpp
    src/expression.cpp)

target_include_directories(expression_engine PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/include)

target_compile_options(expression_engine PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)
