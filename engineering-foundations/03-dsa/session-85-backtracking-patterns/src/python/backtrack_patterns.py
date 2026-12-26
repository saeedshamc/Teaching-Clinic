def word_search(board, word):
    """Find word in 2D grid — adjacent cells, no reuse. Returns path or None."""
    if not board or not word: return None
    rows, cols = len(board), len(board[0])
    dirs = [(0,1),(0,-1),(1,0),(-1,0)]
    def backtrack(r, c, idx, visited):
        if idx == len(word): return True
        if r < 0 or r >= rows or c < 0 or c >= cols: return False
        if (r,c) in visited or board[r][c] != word[idx]: return False
        visited.add((r,c))
        for dr, dc in dirs:
            if backtrack(r+dr, c+dc, idx+1, visited): return True
        visited.remove((r,c))
        return False
    for r in range(rows):
        for c in range(cols):
            if board[r][c] == word[0]:
                if backtrack(r, c, 0, set()):
                    return True
    return False

def solve_sudoku(board):
    """Solve Sudoku in-place. board is 9x9 with 0 for empty."""
    def is_valid(r, c, num):
        for i in range(9):
            if board[r][i] == num or board[i][c] == num: return False
        br, bc = r//3*3, c//3*3
        for i in range(br, br+3):
            for j in range(bc, bc+3):
                if board[i][j] == num: return False
        return True
    def backtrack():
        for r in range(9):
            for c in range(9):
                if board[r][c] == 0:
                    for num in range(1, 10):
                        if is_valid(r, c, num):
                            board[r][c] = num
                            if backtrack(): return True
                            board[r][c] = 0
                    return False
        return True
    return backtrack()

def letter_combinations(phone_map, digits):
    """Phone letter combinations."""
    if not digits: return []
    mapping = {'2':'abc','3':'def','4':'ghi','5':'jkl',
               '6':'mno','7':'pqrs','8':'tuv','9':'wxyz'}
    result = []
    def backtrack(idx, path):
        if idx == len(digits):
            result.append(''.join(path))
            return
        for ch in mapping[digits[idx]]:
            path.append(ch)
            backtrack(idx + 1, path)
            path.pop()
    backtrack(0, [])
    return result

def maze_solve(maze, start, end):
    """Find path through maze. 0=open, 1=wall."""
    rows, cols = len(maze), len(maze[0])
    path = []
    visited = set()
    def backtrack(r, c):
        if (r,c) == end: return True
        if r < 0 or r >= rows or c < 0 or c >= cols: return False
        if maze[r][c] == 1 or (r,c) in visited: return False
        visited.add((r,c))
        path.append((r,c))
        for dr, dc in [(0,1),(0,-1),(1,0),(-1,0)]:
            if backtrack(r+dr, c+dc): return True
        path.pop()
        return False
    if backtrack(start[0], start[1]):
        path.append(end)
        return path
    return None

def rat_in_maze(maze):
    """Classic rat in maze — find path from (0,0) to (n-1,n-1)."""
    n = len(maze)
    path = []
    def backtrack(r, c):
        if r == n-1 and c == n-1:
            return True
        for dr, dc in [(1,0),(0,1),(-1,0),(0,-1)]:
            nr, nc = r+dr, c+dc
            if 0 <= nr < n and 0 <= nc < n and maze[nr][nc] == 0:
                path.append((nr, nc))
                if backtrack(nr, nc): return True
                path.pop()
        return False
    if backtrack(0, 0):
        return [(0,0)] + path
    return None
