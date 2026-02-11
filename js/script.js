// js/script.js - Main entry point
import { initializeBoard, renderPiece, highlightColumn } from './gameBoard.js';
import { checkWin, checkTie } from './gameLogic.js';
import { updateCurrentPlayerDisplay, displayGameStatus, highlightWinningPieces, clearWinningPieces, showInstructions, hideInstructions } from './uiManager.js';
import { playDropSound, playWinSound } from './soundManager.js';

document.addEventListener('DOMContentLoaded', () => {
    console.log("script.js: DOMContentLoaded started");
    const gameBoardElement = document.getElementById('game-board');
    const currentPlayerSpan = document.getElementById('current-player');
    const gameStatusDiv = document.getElementById('game-status');
    const resetButton = document.getElementById('reset-button');
    const instructionsModal = document.getElementById('instructions-modal');
    const closeButtons = document.querySelectorAll('.close-button, #close-instructions');
    const muteButton = document.getElementById('mute-button');

    const ROWS = 6;
    const COLS = 9;
    let board = [];
    let currentPlayer = 1;
    let gameActive = true;
    let winSoundPlayed = false;
    let isMuted = true; // Mute by default

    // Set initial mute button text
    muteButton.textContent = isMuted ? 'Unmute Sound' : 'Mute Sound';

    // Show instructions on load
    showInstructions(instructionsModal);

    // Add event listeners to close buttons
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            hideInstructions(instructionsModal);
        });
    });

    // Mute button functionality
    muteButton.addEventListener('click', () => {
        isMuted = !isMuted;
        muteButton.textContent = isMuted ? 'Unmute Sound' : 'Mute Sound';
    });

    // Handle a column click (equivalent to dropping a piece)
    function handleColumnClick(col) {
        if (!gameActive) return;

        for (let r = ROWS - 1; r >= 0; r--) {
            if (board[r][col] === 0) {
                board[r][col] = currentPlayer;
                renderPiece(gameBoardElement, r, col, currentPlayer, () => gameActive, isMuted);
                let winCoords = [];
                if (checkWin(board, ROWS, COLS, r, col, winCoords)) {
                    displayGameStatus(gameStatusDiv, `Player ${currentPlayer} wins!`);
                    gameActive = false;
                    highlightWinningPieces(gameBoardElement, winCoords);
                    if (!winSoundPlayed && !isMuted) { // Only play if not muted
                        playWinSound();
                        winSoundPlayed = true;
                    }
                } else if (checkTie(board, ROWS, COLS)) {
                    displayGameStatus(gameStatusDiv, 'It\'s a tie!');
                    gameActive = false;
                } else {
                    currentPlayer = currentPlayer === 1 ? 2 : 1;
                    updateCurrentPlayerDisplay(currentPlayerSpan, currentPlayer);
                }
                return;
            }
        }
        displayGameStatus(gameStatusDiv, 'Column is full! Try another column.');
    }

    // Reset game
    resetButton.addEventListener('click', () => {
        board = initializeBoard(() => board, gameBoardElement, ROWS, COLS, handleColumnClick, () => gameActive);
        clearWinningPieces(gameBoardElement); // Clear highlights before new game
        currentPlayer = 1;
        gameActive = true;
        winSoundPlayed = false;
        updateCurrentPlayerDisplay(currentPlayerSpan, currentPlayer);
        displayGameStatus(gameStatusDiv, '');
    });

    // Initial board setup
    board = initializeBoard(() => board, gameBoardElement, ROWS, COLS, handleColumnClick, () => gameActive);
    console.log("script.js: initializeBoard called, returned board:", board);
    updateCurrentPlayerDisplay(currentPlayerSpan, currentPlayer);
});