#include "image.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static Image *clone_image(const Image *src)
{
    Image *copy = image_new(src->w, src->h);

    if (copy != NULL) {
        memcpy(copy->px, src->px, (size_t)src->w * (size_t)src->h * 3u);
    }
    return copy;
}

static void report(const char *label, const Image *img)
{
    ImageStats st;

    image_stats(img, &st);
    printf("  %-12s %2dx%-2d  کمینه %3u  بیشینه %3u  میانگین %6.2f  checksum %08lx\n",
           label, img->w, img->h, st.min, st.max, st.mean,
           st.checksum & 0xfffffffful);
}

static void build_pattern(Image *img)
{
    int cx = img->w / 2;
    int cy = img->h / 2;

    for (int y = 0; y < img->h; y++) {
        for (int x = 0; x < img->w; x++) {
            unsigned char r = (unsigned char)(x * 255 / (img->w - 1));
            unsigned char g = (unsigned char)(y * 255 / (img->h - 1));
            unsigned char b = (((x / 8) + (y / 8)) % 2 == 0) ? 200u : 40u;
            int           dx = x - cx;
            int           dy = y - cy;

            if (dx * dx + dy * dy < 20 * 20) {
                r = 250;
                g = 60;
                b = 40;
            }
            image_set(img, x, y, r, g, b);
        }
    }
}

int main(void)
{
    Image *orig;
    Image *gray;
    Image *sobel;
    Image *blur;
    Image *thresh;
    Image *loaded;
    ImageStats a, b;
    int    white;

    printf("=== ابزار تصویر: PPM، فیلترها و آمار ===\n");
    orig = image_new(96, 64);
    if (orig == NULL) {
        return EXIT_FAILURE;
    }
    build_pattern(orig);

    printf("\n[۱] تصویر اصلی (گرادیان + شطرنجی + دایره)\n");
    report("original", orig);
    if (image_write_ppm(orig, "out_original.ppm") != 0) {
        printf("  نوشتن فایل ناموفق\n");
    }

    printf("\n[۲] خاکستری‌کردن (وزن luminancé: 0.299/0.587/0.114)\n");
    gray = clone_image(orig);
    filter_grayscale(gray);
    report("gray", gray);
    if (image_write_ppm(gray, "out_gray.ppm") != 0) {
        printf("  نوشتن فایل ناموفق\n");
    }

    printf("\n[۳] لبه‌یابی سوبل\n");
    sobel = clone_image(orig);
    filter_sobel(orig, sobel);
    report("sobel", sobel);
    if (image_write_ppm(sobel, "out_sobel.ppm") != 0) {
        printf("  نوشتن فایل ناموفق\n");
    }

    printf("\n[۴] تاری جعبه‌ای ۳×۳\n");
    blur = clone_image(orig);
    filter_box_blur(orig, blur);
    report("blur", blur);
    if (image_write_ppm(blur, "out_blur.ppm") != 0) {
        printf("  نوشتن فایل ناموفق\n");
    }
    {
        unsigned char p0[3], p1[3];
        int           pts[3][2] = { { 0, 0 }, { 20, 20 }, { 95, 63 } };

        printf("  نمونه‌های پیکسل (خام → تاری‌شده):\n");
        for (int i = 0; i < 3; i++) {
            image_get(orig, pts[i][0], pts[i][1], p0);
            image_get(blur, pts[i][0], pts[i][1], p1);
            printf("    (%2d,%2d): (%3u,%3u,%3u) → (%3u,%3u,%3u)\n",
                   pts[i][0], pts[i][1], p0[0], p0[1], p0[2], p1[0], p1[1], p1[2]);
        }
    }

    printf("\n[۵] آستانه‌گذاری روی ۱۲۸\n");
    thresh = clone_image(gray);
    white  = filter_threshold(thresh, 128);
    report("threshold", thresh);
    printf("  پیکسل سفید: %d از %d (%.1f%%)\n",
           white, thresh->w * thresh->h,
           100.0 * white / (double)(thresh->w * thresh->h));
    if (image_write_ppm(thresh, "out_threshold.ppm") != 0) {
        printf("  نوشتن فایل ناموفق\n");
    }

    printf("\n[۶] بازخوانی فایل PPM و بررسی دور کامل\n");
    loaded = image_read_ppm("out_sobel.ppm");
    if (loaded == NULL) {
        printf("  فایل خوانده نشد\n");
    } else {
        image_stats(sobel, &a);
        image_stats(loaded, &b);
        printf("  ابعاد خوانده‌شده: %dx%d\n", loaded->w, loaded->h);
        printf("  checksum اصلی: %08lx | خوانده‌شده: %08lx → %s\n",
               a.checksum & 0xfffffffful, b.checksum & 0xfffffffful,
               (a.checksum == b.checksum && loaded->w == sobel->w &&
                loaded->h == sobel->h) ? "یکسان" : "متفاوت");
    }

    printf("\n[۷] فایل‌های خروجی\n");
    printf("  out_original.ppm، out_gray.ppm، out_sobel.ppm، out_blur.ppm، out_threshold.ppm\n");
    printf("  حجم هر فایل تقریبی: ۱۵ بایت سرصفحه + W*H*3 بایت داده\n");

    image_free(orig);
    image_free(gray);
    image_free(sobel);
    image_free(blur);
    image_free(thresh);
    image_free(loaded);
    printf("\nهمهٔ تصاویر آزاد شدند.\n");
    return EXIT_SUCCESS;
}
