cmake_minimum_required(VERSION 3.16)

project(json_parser
    VERSION 1.0.0
    DESCRIPTION "پروژهٔ ۳ — پارسر و سریالایزر JSON با گزارش خطای دقیق"
    LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(json_parser
    src/main.cpp
    src/value.cpp
    src/parser.cpp)

target_include_directories(json_parser PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/include)

target_compile_options(json_parser PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)
