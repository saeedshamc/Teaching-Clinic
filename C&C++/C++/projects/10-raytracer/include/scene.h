#pragma once

#include "vec3.h"

#include <cstddef>
#include <optional>
#include <vector>

namespace rt {

struct Material {
    Vec3 albedo{0.8, 0.8, 0.8};
    double specular = 0.0;     // شدت بازتاب آینه‌ای (۰..۱)
    double shininess = 32.0;   // نمای درخشش
    double reflectivity = 0.0; // سهم بازتاب محیط
};

struct Ray {
    Vec3 origin;
    Vec3 direction;

    Vec3 at(double t) const { return origin + direction * t; }
};

struct Hit {
    bool valid = false;
    double t = 0.0;
    Vec3 point;
    Vec3 normal;
    const Material* material = nullptr;
};

struct Light {
    Vec3 position;
    Vec3 color{1.0, 1.0, 1.0};
    bool directional = false;
    Vec3 direction{0.0, -1.0, 0.0};  // برای نور جهت‌دار

    Vec3 directionFrom(const Vec3& point) const {
        return directional ? -direction.normalized() : (position - point).normalized();
    }
};

struct Sphere {
    Vec3 center;
    double radius = 1.0;
    Material material;

    Hit intersect(const Ray& ray, double tMin, double tMax) const;
};

struct Plane {
    Vec3 point{0.0, 0.0, 0.0};
    Vec3 normal{0.0, 1.0, 0.0};
    Material material;
    /// اگر بزرگ‌تر از صفر باشد، زمین شطرنجی می‌شود (اندازهٔ هر خانه).
    double checkerScale = 0.0;
    Material checkerMaterial{Vec3{0.25, 0.25, 0.28}, 0.05, 32.0, 0.15};

    Hit intersect(const Ray& ray, double tMin, double tMax) const;
};

class Scene {
public:
    std::vector<Sphere> spheres;
    std::optional<Plane> floor;
    std::vector<Light> lights;
    Vec3 ambient{0.08, 0.08, 0.10};

    /// نزدیک‌ترین برخورد از tMin تا tMax.
    Hit trace(const Ray& ray, double tMin = 1e-4, double tMax = 1e9) const;

    /// رنگ سطح در نقطهٔ برخورد (با سایه و بازتاب).
    Vec3 shade(const Ray& ray, const Hit& hit, int depth) const;
};

struct Camera {
    Vec3 origin{0.0, 0.0, 0.0};
    Vec3 forward{0.0, 0.0, -1.0};
    Vec3 up{0.0, 1.0, 0.0};
    double fovDegrees = 60.0;
    double aspect = 1.0;

    /// پرتو گذرنده از مختصات نرمال‌شدهٔ صفحهٔ تصویر (-1..1).
    Ray ray(double u, double v) const;
};

struct Image {
    int width = 0;
    int height = 0;
    std::vector<Vec3> pixels;

    const Vec3& at(int x, int y) const {
        return pixels[static_cast<std::size_t>(y) * static_cast<std::size_t>(width) +
                      static_cast<std::size_t>(x)];
    }
};

/// رندر با `samples × samples` نمونه در هر پیکسل.
Image render(const Scene& scene, const Camera& camera, int width, int height, int samples);

}  // namespace rt
