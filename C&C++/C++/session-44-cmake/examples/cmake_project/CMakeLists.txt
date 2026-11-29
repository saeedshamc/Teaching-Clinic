# CMakeLists.txt — پروژهٔ نمونهٔ جلسهٔ ۴۴
cmake_minimum_required(VERSION 3.16)

project(inventory
    VERSION 1.0.0
    DESCRIPTION "پروژهٔ نمونهٔ CMake برای دورهٔ C++"
    LANGUAGES CXX)

# --- استاندارد زبان ---
set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

# --- نوع ساخت پیش‌فرض ---
if(NOT CMAKE_BUILD_TYPE AND NOT CMAKE_CONFIGURATION_TYPES)
    set(CMAKE_BUILD_TYPE Debug CACHE STRING "نوع ساخت" FORCE)
endif()
if(CMAKE_CONFIGURATION_TYPES)
    message(STATUS "نوع ساخت: چندانتخابی (${CMAKE_CONFIGURATION_TYPES})")
else()
    message(STATUS "نوع ساخت: ${CMAKE_BUILD_TYPE}")
endif()
message(STATUS "کامپایلر: ${CMAKE_CXX_COMPILER_ID} ${CMAKE_CXX_COMPILER_VERSION}")

# --- کتابخانهٔ مدل ---
add_library(catalog STATIC src/book.cpp)
target_include_directories(catalog PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)
target_compile_options(catalog PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)

# --- کتابخانهٔ کوچک آمار ---
add_library(stats STATIC src/stats.cpp)
target_include_directories(stats PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)
target_compile_options(stats PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)

# --- برنامهٔ اجرایی ---
add_executable(inventory_app src/main.cpp)
target_link_libraries(inventory_app PRIVATE catalog stats)
target_compile_options(inventory_app PRIVATE
    $<$<COMPILE_LANG_AND_ID:CXX,GNU,Clang>:-Wall -Wextra -Wpedantic>)

message(STATUS "هدف‌ها: catalog (کتابخانه)، stats (کتابخانه)، inventory_app (برنامه)")
