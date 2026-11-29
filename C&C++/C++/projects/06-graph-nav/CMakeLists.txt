cmake_minimum_required(VERSION 3.10)
project(graph_nav LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(graph_nav src/main.cpp src/graph.cpp)
target_include_directories(graph_nav PRIVATE include)