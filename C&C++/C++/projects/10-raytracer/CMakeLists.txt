cmake_minimum_required(VERSION 3.10)
project(raytracer LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(raytracer src/main.cpp src/scene.cpp)
target_include_directories(raytracer PRIVATE include)