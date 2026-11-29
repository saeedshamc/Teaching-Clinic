cmake_minimum_required(VERSION 3.10)
project(matrix_linalg LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(matrix_linalg src/main.cpp src/matrix.cpp)
target_include_directories(matrix_linalg PRIVATE include)