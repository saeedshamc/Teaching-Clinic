/*
 * راه‌حل تمرین ۲ — مسیر در لابیرنت و چاپ آن با *
 */
#include <stdio.h>

#define SIZE 5

static int solve(char maze[SIZE][SIZE], int row, int col) {
    if (row < 0 || row >= SIZE || col < 0 || col >= SIZE) {
        return 0;
    }
    if (maze[row][col] == '#' || maze[row][col] == '*') {
        return 0;
    }
    if (maze[row][col] == 'E') {
        return 1;
    }

    char saved = maze[row][col];
    maze[row][col] = '*';

    if (solve(maze, row + 1, col) || solve(maze, row, col + 1) ||
        solve(maze, row - 1, col) || solve(maze, row, col - 1)) {
        return 1;
    }

    maze[row][col] = saved;          /* عقب‌گرد */
    return 0;
}

int main(void) {
    char maze[SIZE][SIZE] = {
        {'S', '.', '#', '.', '.'},
        {'#', '.', '#', '.', '#'},
        {'.', '.', '.', '.', '.'},
        {'.', '#', '#', '#', '.'},
        {'.', '.', '.', 'E', '.'},
    };

    if (solve(maze, 0, 0)) {
        printf("مسیر پیدا شد:\n");
        for (int r = 0; r < SIZE; r++) {
            for (int c = 0; c < SIZE; c++) {
                printf("%c ", maze[r][c]);
            }
            printf("\n");
        }
    } else {
        printf("مسیری وجود ندارد\n");
    }
    return 0;
}
