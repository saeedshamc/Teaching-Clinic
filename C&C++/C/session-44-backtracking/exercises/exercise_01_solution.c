/*
 * راه‌حل تمرین ۱ — همهٔ راه‌حل‌های N-Queen برای N=4
 */
#include <stdio.h>

#define N 4

static int solutions = 0;

static int is_safe(const int board[N], int row, int col) {
    for (int r = 0; r < row; r++) {
        int c = board[r];
        if (c == col || (c - col) == (r - row) || (c - col) == (row - r)) {
            return 0;
        }
    }
    return 1;
}

static void print_board(const int board[N]) {
    solutions++;
    printf("راه‌حل %d:\n", solutions);
    for (int r = 0; r < N; r++) {
        for (int c = 0; c < N; c++) {
            printf(board[r] == c ? " Q" : " .");
        }
        printf("\n");
    }
}

static void solve(int board[N], int row) {
    if (row == N) {
        print_board(board);
        return;
    }
    for (int col = 0; col < N; col++) {
        if (is_safe(board, row, col)) {
            board[row] = col;
            solve(board, row + 1);      /* عقب‌گرد */
        }
    }
}

int main(void) {
    int board[N] = {0};
    solve(board, 0);
    printf("تعداد راه‌حل‌ها: %d\n", solutions);
    return 0;
}
