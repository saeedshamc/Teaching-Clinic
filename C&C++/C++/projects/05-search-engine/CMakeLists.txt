cmake_minimum_required(VERSION 3.16)

project(search_engine
    VERSION 1.0.0
    DESCRIPTION "پروژهٔ ۵ — موتور جستجوی معکوس با BM25، عبارت و پیشنهاد واژه"
    LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(search_engine
    src/main.cpp
    src/search.cpp)

target_include_directories(search_engine PRIVATE ${CMAKE_CURRENT_SOURCE_DIR}/include)

target_compile_options(search_engine PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)
