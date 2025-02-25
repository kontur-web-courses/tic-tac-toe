const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');
let currentPlayer = CROSS;
let board = [
    [' ', ' ', ' '],
    [' ', ' ', ' '],
    [' ', ' ', ' ']
];
let gameOver = false;
let winner = null;

startGame();
addResetListener();

function startGame () {
    renderGrid(3);
}

function renderGrid (dimension) {
    container.innerHTML = '';

    for (let i = 0; i < dimension; i++) {
        const row = document.createElement('tr');
        for (let j = 0; j < dimension; j++) {
            const cell = document.createElement('td');
            cell.textContent = EMPTY;
            cell.addEventListener('click', () => cellClickHandler(i, j));
            row.appendChild(cell);
        }
        container.appendChild(row);
    }
}

function cellClickHandler (row, col) {
    if (gameOver || board[row][col] !== EMPTY)
        return;

    board[row][col] = currentPlayer;
    renderSymbolInCell(currentPlayer, row, col);

    if (checkWinner()){
        gameOver = true;
        highlightWinningCells()
        alert(`Победили "${currentPlayer}"`)
    }
    else if (checkDraw()){
        gameOver = true;
        alert("Победила дружба!")
    }

    currentPlayer = currentPlayer === CROSS ? ZERO : CROSS;
}

function checkWinner() {
    for (let i = 0; i < 3; i++) {
        if (board[i][0] === board[i][1] && board[i][1] === board[i][2] && board[i][0] !== EMPTY) {
            winner = board[i][0];
            return true;
        }

        if (board[0][i] === board[1][i] && board[1][i] === board[2][i] && board[0][i] !== EMPTY) {
            winner = board[0][i];
            return true;
        }
    }

    if (board[0][0] === board[1][1] && board[1][1] === board[2][2] && board[0][0] !== EMPTY) {
        winner = board[0][0];
        return true;
    }
    if (board[0][2] === board[1][1] && board[1][1] === board[2][0] && board[0][2] !== EMPTY) {
        winner = board[0][2];
        return true;
    }

    return false;
}

function checkDraw() {
    return board.every(row => row.every(cell => cell !== EMPTY)) && !winner;
}

function highlightWinningCells() {
    if (winner === null)
        return;

    for (let i = 0; i < 3; i++) {
        if (board[i][0] === board[i][1] && board[i][1] === board[i][2] && board[i][0] !== EMPTY) {
            renderSymbolInCell(board[i][0], i, 0, 'red');
            renderSymbolInCell(board[i][0], i, 1, 'red');
            renderSymbolInCell(board[i][0], i, 2, 'red');

            return;
        }
        if (board[0][i] === board[1][i] && board[1][i] === board[2][i] && board[0][i] !== EMPTY) {
            renderSymbolInCell(board[0][i], 0, i, 'red');
            renderSymbolInCell(board[0][i], 1, i, 'red');
            renderSymbolInCell(board[0][i], 2, i, 'red');

            return;
        }
    }

    if (board[0][0] === board[1][1] && board[1][1] === board[2][2] && board[0][0] !== EMPTY) {
        renderSymbolInCell(board[0][0], 0, 0, 'red');
        renderSymbolInCell(board[0][0], 1, 1, 'red');
        renderSymbolInCell(board[0][0], 2, 2, 'red');
    } else if (board[0][2] === board[1][1] && board[1][1] === board[2][0] && board[0][2] !== EMPTY) {
        renderSymbolInCell(board[0][2], 0, 2, 'red');
        renderSymbolInCell(board[0][2], 1, 1, 'red');
        renderSymbolInCell(board[0][2], 2, 0, 'red');
    }
}

function renderSymbolInCell (symbol, row, col, color = '#333') {
    const targetCell = findCell(row, col);

    targetCell.textContent = symbol;
    targetCell.style.color = color;
}

function findCell (row, col) {
    const targetRow = container.querySelectorAll('tr')[row];
    return targetRow.querySelectorAll('td')[col];
}

function addResetListener () {
    const resetButton = document.getElementById('reset');
    resetButton.addEventListener('click', resetClickHandler);
}

function resetClickHandler () {
    currentPlayer = CROSS;
    board = [
        [' ', ' ', ' '],
        [' ', ' ', ' '],
        [' ', ' ', ' ']
    ];
    gameOver = false;
    winner = null;

    startGame();
}

/* Test Function */
/* Победа первого игрока */
function testWin () {
    clickOnCell(0, 2);
    clickOnCell(0, 0);
    clickOnCell(2, 0);
    clickOnCell(1, 1);
    clickOnCell(2, 2);
    clickOnCell(1, 2);
    clickOnCell(2, 1);
}

/* Ничья */
function testDraw () {
    clickOnCell(2, 0);
    clickOnCell(1, 0);
    clickOnCell(1, 1);
    clickOnCell(0, 0);
    clickOnCell(1, 2);
    clickOnCell(1, 2);
    clickOnCell(0, 2);
    clickOnCell(0, 1);
    clickOnCell(2, 1);
    clickOnCell(2, 2);
}

function clickOnCell (row, col) {
    findCell(row, col).click();
}
