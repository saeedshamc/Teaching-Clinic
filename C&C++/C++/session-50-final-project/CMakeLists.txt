cmake_minimum_required(VERSION 3.16)

project(library_app
    VERSION 1.0.0
    DESCRIPTION "پروژهٔ نهایی دورهٔ C++ — سیستم مدیریت کتابخانه"
    LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(library_app
    src/main.cpp
    src/book.cpp
    src/library.cpp
    src/repository.cpp)

target_include_directories(library_app PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/include)

target_compile_options(library_app PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)
