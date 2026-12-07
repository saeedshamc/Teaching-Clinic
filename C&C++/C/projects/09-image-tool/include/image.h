#ifndef IMAGE_H
#define IMAGE_H

#include <stddef.h>

typedef struct {
    int            w;
    int            h;
    unsigned char *px;   /* RGB، سه بایت برای هر پیکسل، سطر‌به‌سطر */
} Image;

typedef struct {
    unsigned char min;
    unsigned char max;
    double        mean;
    unsigned long checksum;   /* FNV-1a روی همهٔ بایت‌های پیکسل */
} ImageStats;

Image *image_new(int w, int h);
void   image_free(Image *img);

Image *image_read_ppm(const char *path);
int    image_write_ppm(const Image *img, const char *path);

void image_set(const Image *img, int x, int y, unsigned char r, unsigned char g, unsigned char b);
void image_get(const Image *img, int x, int y, unsigned char out[3]);
unsigned char image_luma(const Image *img, int x, int y);

/* فیلترها؛ dst برای blur/sobel باید ابعاد یکسانی داشته باشد. */
void filter_grayscale(Image *img);
void filter_box_blur(const Image *src, Image *dst);
void filter_sobel(const Image *src, Image *dst);
int  filter_threshold(Image *img, unsigned char threshold);  /* تعداد پیکسل سفید */

void image_stats(const Image *img, ImageStats *st);

#endif /* IMAGE_H */
