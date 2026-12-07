/*
 * راه‌حل تمرین ۱ — نوشتن سه خط با fprintf و بازخوانی با fgets
 */
#include <stdio.h>

int main(void) {
    const char *path = "exercise_01_output.txt";

    FILE *out = fopen(path, "w");
    if (out == NULL) {
        perror("fopen برای نوشتن");
        return 1;
    }
    fprintf(out, "خط اول\n");
    fprintf(out, "خط دوم\n");
    fprintf(out, "خط سوم\n");
    fclose(out);

    FILE *in = fopen(path, "r");
    if (in == NULL) {
        perror("fopen برای خواندن");
        return 1;
    }
    char line[128];
    int number = 0;
    while (fgets(line, sizeof line, in) != NULL) {
        printf("%d: %s", ++number, line);
    }
    fclose(in);
    return 0;
}
