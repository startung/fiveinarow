// js/uiManager.js
export function updateCurrentPlayerDisplay(currentPlayerSpan, currentPlayer) {
    currentPlayerSpan.textContent = currentPlayer;
    currentPlayerSpan.classList.remove('player1-turn', 'player2-turn');
    currentPlayerSpan.classList.add(`player${currentPlayer}-turn`);
}

export function displayGameStatus(gameStatusDiv, message) {
    gameStatusDiv.textContent = message;
}

export function highlightWinningPieces(gameBoardElement, winningPieces) {
    winningPieces.forEach(({row, col}) => {
        const cell = gameBoardElement.querySelector(`[data-row="${row}"][data-col="${col}"]`);
        if (cell) {
            cell.classList.add('winning-piece');
        }
    });
}

export function clearWinningPieces(gameBoardElement) {
    document.querySelectorAll('.winning-piece').forEach(piece => {
        piece.classList.remove('winning-piece');
    });
}

export function showInstructions(instructionsModal) {
    instructionsModal.style.display = 'flex';
}

export function hideInstructions(instructionsModal) {
    instructionsModal.style.display = 'none';
}