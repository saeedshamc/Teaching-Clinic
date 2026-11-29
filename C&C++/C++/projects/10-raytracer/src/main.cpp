#include "scene.h"
#include "vec3.h"

#include <algorithm>
#include <chrono>
#include <cmath>
#include <iomanip>
#include <iostream>
#include <string>
#include <vector>

namespace {

double luminance(const rt::Vec3& c) {
    return 0.2126 * c.x + 0.7152 * c.y + 0.0722 * c.z;
}

/// چاپ تصویر به‌صورت ASCII؛ روشنایی به بازهٔ [lo, hi] نرمال می‌شود تا کنتراست حفظ شود.
void printAscii(const rt::Image& image, int cols, int rows, double lo, double hi) {
    const std::string ramp = " .:-=+*#%@";
    const double span = (hi > lo) ? (hi - lo) : 1.0;
    for (int r = 0; r < rows; ++r) {
        std::string line;
        for (int c = 0; c < cols; ++c) {
            // میانگین یک ناحیه برای هر نویسه
            const int x0 = c * image.width / cols;
            const int x1 = std::max(x0 + 1, (c + 1) * image.width / cols);
            const int y0 = r * image.height / rows;
            const int y1 = std::max(y0 + 1, (r + 1) * image.height / rows);
            double sum = 0.0;
            int count = 0;
            for (int y = y0; y < y1 && y < image.height; ++y) {
                for (int x = x0; x < x1 && x < image.width; ++x) {
                    sum += luminance(image.at(x, y));
                    ++count;
                }
            }
            const double average = count > 0 ? sum / count : 0.0;
            const double normalized = std::clamp((average - lo) / span, 0.0, 1.0);
            const std::size_t index = static_cast<std::size_t>(
                std::round(normalized * static_cast<double>(ramp.size() - 1)));
            line.push_back(ramp[std::min<std::size_t>(index, ramp.size() - 1)]);
        }
        std::cout << "  " << line << '\n';
    }
}

}  // namespace

int main() {
    using namespace rt;

    Scene scene;
    scene.lights.push_back(Light{Vec3{-3.0, 5.0, 2.0}, Vec3{1.0, 0.97, 0.9}, false, {}});
    scene.lights.push_back(Light{Vec3{4.0, 3.0, -2.0}, Vec3{0.35, 0.45, 0.6}, false, {}});
    scene.ambient = Vec3{0.10, 0.10, 0.13};

    // زمین: صفحهٔ براق
    Plane floorPlane;
    floorPlane.point = Vec3{0.0, -1.0, 0.0};
    floorPlane.normal = Vec3{0.0, 1.0, 0.0};
    floorPlane.material.albedo = Vec3{0.62, 0.62, 0.64};
    floorPlane.material.specular = 0.15;
    floorPlane.material.shininess = 64.0;
    floorPlane.material.reflectivity = 0.25;
    floorPlane.checkerScale = 1.5;
    floorPlane.checkerMaterial = Material{Vec3{0.22, 0.24, 0.28}, 0.05, 32.0, 0.15};
    scene.floor = floorPlane;

    // کرهٔ قرمز مات
    Sphere red;
    red.center = Vec3{-1.6, -0.1, -4.0};
    red.radius = 0.9;
    red.material.albedo = Vec3{0.85, 0.18, 0.15};
    red.material.specular = 0.35;
    red.material.shininess = 48.0;
    scene.spheres.push_back(red);

    // کرهٔ آبی براق با بازتاب
    Sphere blue;
    blue.center = Vec3{0.2, 0.0, -5.0};
    blue.radius = 1.0;
    blue.material.albedo = Vec3{0.15, 0.35, 0.85};
    blue.material.specular = 0.8;
    blue.material.shininess = 128.0;
    blue.material.reflectivity = 0.35;
    scene.spheres.push_back(blue);

    // کرهٔ کوچک زرد
    Sphere yellow;
    yellow.center = Vec3{1.9, -0.6, -3.4};
    yellow.radius = 0.4;
    yellow.material.albedo = Vec3{0.92, 0.82, 0.2};
    yellow.material.specular = 0.25;
    yellow.material.shininess = 96.0;
    scene.spheres.push_back(yellow);

    Camera camera;
    camera.origin = Vec3{0.0, 0.4, 0.5};
    camera.forward = Vec3{0.0, -0.05, -1.0};
    camera.up = Vec3{0.0, 1.0, 0.0};
    camera.fovDegrees = 55.0;

    const int width = 160;
    const int height = 64;
    camera.aspect = static_cast<double>(width) / static_cast<double>(height);

    std::cout << "=== صحنه ===\n";
    std::cout << "  کره‌ها: " << scene.spheres.size();
    std::cout << "، صفحه (زمین): " << (scene.floor.has_value() ? "دارد" : "ندارد");
    std::cout << "، نورها: " << scene.lights.size() << '\n';
    std::cout << "  دوربین: (" << camera.origin.x << ", " << camera.origin.y << ", "
              << camera.origin.z << ")  fov=" << camera.fovDegrees << " درجه\n";
    std::cout << "  رزولوشن: " << width << "×" << height << "، نمونه در هر پیکسل: 2×2\n\n";

    const auto start = std::chrono::steady_clock::now();
    const Image image = render(scene, camera, width, height, 2);
    const auto elapsed = std::chrono::steady_clock::now() - start;

    // آمار روشنایی
    double minLum = 1e9;
    double maxLum = -1e9;
    double sumLum = 0.0;
    std::vector<int> histogram(5, 0);
    for (const Vec3& pixel : image.pixels) {
        const double lum = luminance(pixel);
        minLum = std::min(minLum, lum);
        maxLum = std::max(maxLum, lum);
        sumLum += lum;
        const int bucket = std::min(4, static_cast<int>(lum * 5.0));
        ++histogram[static_cast<std::size_t>(bucket)];
    }
    const double count = static_cast<double>(image.pixels.size());

    std::cout << "=== آمار رندر ===\n";
    std::cout << "  پیکسل‌ها: " << image.pixels.size() << '\n';
    std::cout << std::fixed << std::setprecision(4);
    std::cout << "  روشنایی: کمینه " << minLum << "، بیشینه " << maxLum << "، میانگین "
              << (sumLum / count) << '\n';
    std::cout << "  زمان: "
              << std::chrono::duration_cast<std::chrono::milliseconds>(elapsed).count()
              << " ms\n\n";

    std::cout << "=== هیستوگرام روشنایی ===\n";
    const char* labels[] = {"[0.0,0.2)", "[0.2,0.4)", "[0.4,0.6)", "[0.6,0.8)", "[0.8,1.0]"};
    for (std::size_t i = 0; i < histogram.size(); ++i) {
        const double percent = 100.0 * histogram[i] / count;
        std::cout << "  " << labels[i] << " ";
        const int bars = static_cast<int>(percent / 2.0);
        for (int b = 0; b < bars; ++b) std::cout << '#';
        std::cout << " " << std::setprecision(1) << percent << "%\n";
    }

    std::cout << "\n=== تصویر ASCII (160×64 فشرده به 78×26) ===\n";
    printAscii(image, 78, 26, minLum, maxLum);

    std::cout << "\n=== بررسی چند پیکسل ===\n";
    const std::size_t probes[][2] = {{80, 10}, {53, 40}, {80, 40}, {99, 44}, {10, 60}};
    for (const auto& p : probes) {
        const Vec3& c = image.at(static_cast<int>(p[0]), static_cast<int>(p[1]));
        std::cout << "  (" << p[0] << ", " << p[1] << ") = (" << std::setprecision(3) << c.x
                  << ", " << c.y << ", " << c.z << ")\n";
    }
    std::cout << std::setprecision(6);

    return 0;
}