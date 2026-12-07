#include "image.h"

#include <stdlib.h>

void filter_grayscale(Image *img)
{
    if (img == NULL) {
        return;
    }
    for (int y = 0; y < img->h; y++) {
        for (int x = 0; x < img->w; x++) {
            unsigned char l = image_luma(img, x, y);

            image_set(img, x, y, l, l, l);
        }
    }
}

void filter_box_blur(const Image *src, Image *dst)
{
    if (src == NULL || dst == NULL || src->w != dst->w || src->h != dst->h) {
        return;
    }
    for (int y = 0; y < src->h; y++) {
        for (int x = 0; x < src->w; x++) {
            unsigned int sr = 0, sg = 0, sb = 0, n = 0;

            for (int dy = -1; dy <= 1; dy++) {
                for (int dx = -1; dx <= 1; dx++) {
                    unsigned char p[3];

                    if (x + dx < 0 || y + dy < 0 || x + dx >= src->w || y + dy >= src->h) {
                        continue;
                    }
                    image_get(src, x + dx, y + dy, p);
                    sr += p[0];
                    sg += p[1];
                    sb += p[2];
                    n++;
                }
            }
            image_set(dst, x, y,
                      (unsigned char)(sr / n),
                      (unsigned char)(sg / n),
                      (unsigned char)(sb / n));
        }
    }
}

void filter_sobel(const Image *src, Image *dst)
{
    static const int kx[3][3] = {
        { -1, 0, 1 },
        { -2, 0, 2 },
        { -1, 0, 1 }
    };
    static const int ky[3][3] = {
        { -1, -2, -1 },
        {  0,  0,  0 },
        {  1,  2,  1 }
    };

    if (src == NULL || dst == NULL || src->w != dst->w || src->h != dst->h) {
        return;
    }
    for (int y = 0; y < src->h; y++) {
        for (int x = 0; x < src->w; x++) {
            int gx = 0;
            int gy = 0;

            for (int dy = -1; dy <= 1; dy++) {
                for (int dx = -1; dx <= 1; dx++) {
                    int nx = x + dx;
                    int ny = y + dy;
                    int l;

                    if (nx < 0 || ny < 0 || nx >= src->w || ny >= src->h) {
                        continue;   /* لبه‌ها با تکرار پیکسل مرزی تقریب زده می‌شوند */
                    }
                    l = image_luma(src, nx, ny);
                    gx += l * kx[dy + 1][dx + 1];
                    gy += l * ky[dy + 1][dx + 1];
                }
            }
            {
                int mag = abs(gx) + abs(gy);

                if (mag > 255) {
                    mag = 255;
                }
                image_set(dst, x, y,
                          (unsigned char)mag,
                          (unsigned char)mag,
                          (unsigned char)mag);
            }
        }
    }
}

int filter_threshold(Image *img, unsigned char threshold)
{
    int white = 0;

    if (img == NULL) {
        return 0;
    }
    for (int y = 0; y < img->h; y++) {
        for (int x = 0; x < img->w; x++) {
            unsigned char l = image_luma(img, x, y);
            unsigned char v = (l >= threshold) ? 255 : 0;

            if (v == 255) {
                white++;
            }
            image_set(img, x, y, v, v, v);
        }
    }
    return white;
}
