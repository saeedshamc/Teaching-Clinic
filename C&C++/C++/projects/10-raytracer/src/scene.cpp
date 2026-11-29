#include "scene.h"

#include <algorithm>
#include <cmath>

namespace rt {

Hit Sphere::intersect(const Ray& ray, double tMin, double tMax) const {
    const Vec3 oc = ray.origin - center;
    const double a = ray.direction.dot(ray.direction);
    const double b = oc.dot(ray.direction);
    const double c = oc.dot(oc) - radius * radius;
    const double discriminant = b * b - a * c;
    if (discriminant < 0.0 || a == 0.0) {
        return {};
    }
    const double root = std::sqrt(discriminant);
    double t = (-b - root) / a;
    if (t < tMin || t > tMax) {
        t = (-b + root) / a;
        if (t < tMin || t > tMax) {
            return {};
        }
    }
    Hit hit;
    hit.valid = true;
    hit.t = t;
    hit.point = ray.at(t);
    hit.normal = (hit.point - center) * (1.0 / radius);
    hit.material = &material;
    return hit;
}

Hit Plane::intersect(const Ray& ray, double tMin, double tMax) const {
    const Vec3 n = normal.normalized();
    const double denom = n.dot(ray.direction);
    if (std::fabs(denom) < 1e-9) {
        return {};
    }
    const double t = (point - ray.origin).dot(n) / denom;
    if (t < tMin || t > tMax) {
        return {};
    }
    Hit hit;
    hit.valid = true;
    hit.t = t;
    hit.point = ray.at(t);
    hit.normal = denom < 0.0 ? n : -n;

    const Material* chosen = &material;
    if (checkerScale > 0.0 && hit.normal.y > 0.5) {
        // شطرنجی بر اساس x و z؛ کف کردن با std::floor برای منفی‌ها درست است.
        const auto ix = static_cast<long long>(std::floor(hit.point.x / checkerScale));
        const auto iz = static_cast<long long>(std::floor(hit.point.z / checkerScale));
        if (((ix + iz) & 1LL) != 0) {
            chosen = &checkerMaterial;
        }
    }
    hit.material = chosen;
    return hit;
}

Hit Scene::trace(const Ray& ray, double tMin, double tMax) const {
    Hit best;
    best.t = tMax;
    for (const Sphere& sphere : spheres) {
        const Hit hit = sphere.intersect(ray, tMin, best.t);
        if (hit.valid && hit.t < best.t) {
            best = hit;
        }
    }
    if (floor.has_value()) {
        const Hit hit = floor->intersect(ray, tMin, best.t);
        if (hit.valid && hit.t < best.t) {
            best = hit;
        }
    }
    return best;
}

namespace {

Vec3 clampColor(const Vec3& c) {
    return {std::clamp(c.x, 0.0, 1.0), std::clamp(c.y, 0.0, 1.0), std::clamp(c.z, 0.0, 1.0)};
}

}  // namespace

Vec3 Scene::shade(const Ray& ray, const Hit& hit, int depth) const {
    const Material& material = *hit.material;
    const Vec3 normal = hit.normal;
    const Vec3 viewDir = -ray.direction.normalized();
    // نقطهٔ شروع پرتو ثانویه، کمی بالای سطح تا خودش را سایه نکند.
    const Vec3 origin = hit.point + normal * 1e-3;

    Vec3 color{material.albedo.x * ambient.x, material.albedo.y * ambient.y,
               material.albedo.z * ambient.z};

    for (const Light& light : lights) {
        const Vec3 toLight = light.directionFrom(hit.point);
        const double diffuse = std::max(0.0, normal.dot(toLight));
        if (diffuse <= 0.0) {
            continue;
        }
        // پرتو سایه: اگر چیزی بین سطح و نور باشد، این نور سهمی ندارد.
        const Ray shadowRay{origin, toLight};
        const double shadowLimit = light.directional ? 1e9 : (light.position - origin).length();
        if (trace(shadowRay, 1e-4, shadowLimit).valid) {
            continue;
        }
        const Vec3 lightColor = light.color * diffuse;
        color += Vec3{material.albedo.x * lightColor.x, material.albedo.y * lightColor.y,
                      material.albedo.z * lightColor.z};

        if (material.specular > 0.0) {
            const Vec3 halfDir = (toLight + viewDir).normalized();
            const double spec =
                std::pow(std::max(0.0, normal.dot(halfDir)), material.shininess) *
                material.specular;
            color += light.color * spec;
        }
    }

    if (material.reflectivity > 0.0 && depth > 0) {
        const Vec3 reflectedDir = ray.direction.normalized().reflect(normal);
        const Ray reflectedRay{origin, reflectedDir};
        const Hit reflectedHit = trace(reflectedRay, 1e-4, 1e9);
        Vec3 reflectedColor{0.0, 0.0, 0.0};
        if (reflectedHit.valid) {
            reflectedColor = shade(reflectedRay, reflectedHit, depth - 1);
        }
        color = color * (1.0 - material.reflectivity) + reflectedColor * material.reflectivity;
    }

    return clampColor(color);
}

Ray Camera::ray(double u, double v) const {
    const double halfHeight = std::tan(fovDegrees * 0.5 * 3.14159265358979323846 / 180.0);
    const double halfWidth = halfHeight * aspect;
    const Vec3 f = forward.normalized();
    const Vec3 r = f.cross(up).normalized();
    const Vec3 u2 = r.cross(f).normalized();
    const Vec3 dir = f + r * (u * halfWidth) + u2 * (v * halfHeight);
    return Ray{origin, dir.normalized()};
}

Image render(const Scene& scene, const Camera& camera, int width, int height, int samples) {
    Image image;
    image.width = width;
    image.height = height;
    image.pixels.resize(static_cast<std::size_t>(width) * static_cast<std::size_t>(height));
    const int grid = std::max(1, samples);
    const double weight = 1.0 / static_cast<double>(grid * grid);

    for (int y = 0; y < height; ++y) {
        for (int x = 0; x < width; ++x) {
            Vec3 accum{0.0, 0.0, 0.0};
            for (int sy = 0; sy < grid; ++sy) {
                for (int sx = 0; sx < grid; ++sx) {
                    // نمونه‌برداری شبکه‌ای با جابه‌جایی نیم‌پیکسل — قطعی، بدون تصادف.
                    const double u = 2.0 * (x + (sx + 0.5) / grid) / width - 1.0;
                    const double v = 1.0 - 2.0 * (y + (sy + 0.5) / grid) / height;
                    const Ray ray = camera.ray(u, v);
                    const Hit hit = scene.trace(ray);
                    if (hit.valid) {
                        accum += scene.shade(ray, hit, 3);
                    } else {
                        // آسمان: گرادیان ساده بر اساس جهت پرتو.
                        const double t = std::clamp(ray.direction.y * 0.5 + 0.5, 0.0, 1.0);
                        accum += Vec3{0.35 + 0.45 * t, 0.5 + 0.35 * t, 0.75 + 0.2 * t};
                    }
                }
            }
            image.pixels[static_cast<std::size_t>(y) * static_cast<std::size_t>(width) +
                         static_cast<std::size_t>(x)] = accum * weight;
        }
    }
    return image;
}

}  // namespace rt
