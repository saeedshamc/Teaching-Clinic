cmake_minimum_required(VERSION 3.16)

project(inventory_app
    VERSION 1.0.0
    DESCRIPTION "پروژهٔ ۲ — سیستم انبارداری با گردش کالا، ارزش‌گذاری و هشدار موجودی"
    LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(inventory_app
    src/main.cpp
    src/format.cpp
    src/inventory.cpp)

target_include_directories(inventory_app PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/include)

target_compile_options(inventory_app PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)
