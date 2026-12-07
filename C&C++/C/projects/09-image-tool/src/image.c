#include "image.h"

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

Image *image_new(int w, int h)
{
    Image *img;

    if (w <= 0 || h <= 0 || (long)w * h > 64L * 1024L * 1024L) {
        return NULL;
    }
    img = (Image *)malloc(sizeof *img);
    if (img == NULL) {
        return NULL;
    }
    img->px = (unsigned char *)calloc((size_t)w * (size_t)h * 3u, 1);
    if (img->px == NULL) {
        free(img);
        return NULL;
    }
    img->w = w;
    img->h = h;
    return img;
}

void image_free(Image *img)
{
    if (img == NULL) {
        return;
    }
    free(img->px);
    free(img);
}

void image_set(const Image *img, int x, int y, unsigned char r, unsigned char g, unsigned char b)
{
    size_t i;

    if (img == NULL || x < 0 || y < 0 || x >= img->w || y >= img->h) {
        return;
    }
    i = ((size_t)y * (size_t)img->w + (size_t)x) * 3u;
    img->px[i + 0] = r;
    img->px[i + 1] = g;
    img->px[i + 2] = b;
}

void image_get(const Image *img, int x, int y, unsigned char out[3])
{
    size_t i;

    out[0] = out[1] = out[2] = 0;
    if (img == NULL || x < 0 || y < 0 || x >= img->w || y >= img->h) {
        return;
    }
    i = ((size_t)y * (size_t)img->w + (size_t)x) * 3u;
    out[0] = img->px[i + 0];
    out[1] = img->px[i + 1];
    out[2] = img->px[i + 2];
}

unsigned char image_luma(const Image *img, int x, int y)
{
    unsigned char p[3];

    image_get(img, x, y, p);
    return (unsigned char)((77u * p[0] + 150u * p[1] + 29u * p[2]) >> 8);
}

/* ---------- PPM (P6) --------------------------------------------------- */

static int skip_space_and_comments(FILE *fp)
{
    int c;

    for (;;) {
        c = fgetc(fp);
        if (c == '#') {
            while (c != '\n' && c != EOF) {
                c = fgetc(fp);
            }
            continue;
        }
        if (c == ' ' || c == '\t' || c == '\r' || c == '\n') {
            continue;
        }
        return c;
    }
}

static int read_int(FILE *fp)
{
    int c = skip_space_and_comments(fp);
    int v = 0;

    if (c < '0' || c > '9') {
        return -1;
    }
    while (c >= '0' && c <= '9') {
        v = v * 10 + (c - '0');
        c = fgetc(fp);
    }
    return v;
}

Image *image_read_ppm(const char *path)
{
    FILE  *fp = fopen(path, "rb");
    Image *img;
    int    magic1, magic2, w, h, maxv;
    size_t n;

    if (fp == NULL) {
        return NULL;
    }
    magic1 = fgetc(fp);
    magic2 = fgetc(fp);
    if (magic1 != 'P' || magic2 != '6') {
        fclose(fp);
        return NULL;
    }
    w    = read_int(fp);
    h    = read_int(fp);
    maxv = read_int(fp);
    if (w <= 0 || h <= 0 || maxv != 255) {
        fclose(fp);
        return NULL;
    }
    img = image_new(w, h);
    if (img == NULL) {
        fclose(fp);
        return NULL;
    }
    n = fread(img->px, 1, (size_t)w * (size_t)h * 3u, fp);
    fclose(fp);
    if (n != (size_t)w * (size_t)h * 3u) {
        image_free(img);
        return NULL;
    }
    return img;
}

int image_write_ppm(const Image *img, const char *path)
{
    FILE *fp;

    if (img == NULL || path == NULL) {
        return -1;
    }
    fp = fopen(path, "wb");
    if (fp == NULL) {
        return -1;
    }
    if (fprintf(fp, "P6\n%d %d\n255\n", img->w, img->h) < 0) {
        fclose(fp);
        return -1;
    }
    if (fwrite(img->px, 1, (size_t)img->w * (size_t)img->h * 3u, fp) !=
        (size_t)img->w * (size_t)img->h * 3u) {
        fclose(fp);
        return -1;
    }
    return (fclose(fp) == 0) ? 0 : -1;
}

/* ---------- آمار -------------------------------------------------------- */

void image_stats(const Image *img, ImageStats *st)
{
    unsigned long h = 2166136261u;
    unsigned long long sum = 0;
    size_t             n;
    unsigned char      mn = 255;
    unsigned char      mx = 0;

    if (img == NULL || st == NULL) {
        return;
    }
    n = (size_t)img->w * (size_t)img->h * 3u;
    for (size_t i = 0; i < n; i++) {
        unsigned char v = img->px[i];

        h ^= v;
        h *= 16777619u;
    }
    for (int y = 0; y < img->h; y++) {
        for (int x = 0; x < img->w; x++) {
            unsigned char l = image_luma(img, x, y);

            if (l < mn) {
                mn = l;
            }
            if (l > mx) {
                mx = l;
            }
            sum += l;
        }
    }
    st->min      = mn;
    st->max      = mx;
    st->mean     = (double)sum / (double)((size_t)img->w * (size_t)img->h);
    st->checksum = h;
}
