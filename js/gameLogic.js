// js/gameLogic.js
export function checkWin(board, ROWS, COLS, row, col, winningPiecesArray) {
    const player = board[row][col];

    const directions = [
        [0, 1],   // Horizontal
        [1, 0],   // Vertical
        [1, 1],   // Diagonal /
        [1, -1]   // Diagonal 
    ];

    for (let [dr, dc] of directions) {
        let count = 1;
        let currentLine = [{row, col}];

        for (let i = 1; i < 5; i++) {
            const r = row + dr * i;
            const c = col + dc * i;
            if (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === player) {
                count++;
                currentLine.push({row: r, col: c});
            } else {
                break;
            }
        }

        for (let i = 1; i < 5; i++) {
            const r = row - dr * i;
            const c = col - dc * i;
            if (r >= 0 && r < ROWS && c >= 0 && c < COLS && board[r][c] === player) {
                count++;
                currentLine.push({row: r, col: c});
            } else {
                break;
            }
        }

        if (count >= 5) {
            winningPiecesArray.push(...currentLine);
            return true;
        }
    }
    return false;
}

export function checkTie(board, ROWS, COLS) {
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            if (board[r][c] === 0) {
                return false;
            }
        }
    }
    return true;
}