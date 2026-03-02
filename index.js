const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';
const FIELD_SIZE = 8;
let currentPlayer = CROSS;
let field = createEmptyField(FIELD_SIZE);
let isGameOver = false;

const container = document.getElementById('fieldWrapper');

startGame();
addResetListener();

function startGame () {
    field = createEmptyField(FIELD_SIZE);
    currentPlayer = CROSS;
    isGameOver = false;
    renderGrid(FIELD_SIZE);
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
    // Пиши код тут
    console.log(`Clicked on cell: ${row}, ${col}`);

    if (field[row][col] === EMPTY && !isGameOver && currentPlayer === CROSS) {
        field[row][col] = currentPlayer;
        renderSymbolInCell(currentPlayer, row, col);

        const winningLine = getWinningLine();
        if (winningLine) {
            for (const pair of winningLine) {
                renderSymbolInCell(currentPlayer, pair[0], pair[1], 'red');
            }
            alert("Победил " + currentPlayer);
            isGameOver = true;
            return;
        }

        currentPlayer = currentPlayer === CROSS ? ZERO : CROSS;
    }

    if (field.every(col => col.every(cell => cell !== EMPTY))) {
        alert("Победила дружба")
        isGameOver = true;
    }
}

function getWinningLine() {
    const size = field.length;

    for (let i = 0; i < size; i++) {
        const rowSymbol = field[i][0];
        if (rowSymbol !== EMPTY && field[i].every(cell => cell === rowSymbol)) {
            return field[i].map((_, col) => [i, col]);
        }

        const colSymbol = field[0][i];
        if (colSymbol !== EMPTY && field.every(row => row[i] === colSymbol)) {
            return field.map((_, row) => [row, i]);
        }
    }

    if (field[0][0] !== EMPTY && field.every((row, idx) => row[idx] === field[0][0])) {
        return field.map((_, idx) => [idx, idx]);
    }

    if (field[0][size - 1] !== EMPTY && field.every((row, idx) => row[size - 1 - idx] === field[0][size - 1])) {
        return field.map((_, idx) => [idx, size - 1 - idx]);
    }

    return null;
}

function createEmptyField(size) {
    return Array.from({ length: size }, () => Array(size).fill(EMPTY));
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
    console.log('reset!');
    currentPlayer = CROSS;
    field = createEmptyField(FIELD_SIZE);
    isGameOver = false;
    renderGrid(FIELD_SIZE);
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
