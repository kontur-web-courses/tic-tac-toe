const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');

let size = 3;
let field = [];
let currentPlayer = CROSS;
let gameOver = false;

startGame();
addResetListener();

function startGame() {
    field = Array.from({ length: size }, () => Array(size).fill(EMPTY));
    currentPlayer = CROSS;
    gameOver = false;
    renderGrid(size);
}

function renderGrid(dimension) {
    container.innerHTML = '';

    for (let i = 0; i < dimension; i++) {
        const row = document.createElement('tr');

        for (let j = 0; j < dimension; j++) {
            const cell = document.createElement('td');
            cell.textContent = field[i][j];
            cell.addEventListener('click', () => cellClickHandler(i, j));
            row.appendChild(cell);
        }

        container.appendChild(row);
    }
}

function cellClickHandler(row, col) {

    if (gameOver) return;

    if (field[row][col] !== EMPTY) return;

    field[row][col] = currentPlayer;
    renderSymbolInCell(currentPlayer, row, col);

    const win = checkWinner();

    if (win) {
        gameOver = true;

        win.cells.forEach(([r, c]) =>
            renderSymbolInCell(field[r][c], r, c, 'red')
        );

        alert(`Победил ${win.player}`);
        return;
    }

    if (isDraw()) {
        gameOver = true;
        alert('Победила дружба');
        return;
    }

    currentPlayer = currentPlayer === CROSS ? ZERO : CROSS;
}

function checkWinner() {

    const lines = [];

    // строки
    for (let i = 0; i < size; i++)
        lines.push(field[i].map((_, j) => [i, j]));


    for (let j = 0; j < size; j++)
        lines.push(field.map((_, i) => [i, j]));

 
    lines.push(field.map((_, i) => [i, i]));

    lines.push(field.map((_, i) => [i, size - i - 1]));

    for (const line of lines) {
        const symbols = line.map(([r, c]) => field[r][c]);

        if (symbols.every(s => s === CROSS))
            return { player: CROSS, cells: line };

        if (symbols.every(s => s === ZERO))
            return { player: ZERO, cells: line };
    }

    return null;
}

function isDraw() {
    return field.flat().every(cell => cell !== EMPTY);
}

function renderSymbolInCell(symbol, row, col, color = '#333') {
    const targetCell = findCell(row, col);
    targetCell.textContent = symbol;
    targetCell.style.color = color;
}

function findCell(row, col) {
    const targetRow = container.querySelectorAll('tr')[row];
    return targetRow.querySelectorAll('td')[col];
}

function addResetListener() {
    const resetButton = document.getElementById('reset');
    resetButton.addEventListener('click', resetClickHandler);
}

function resetClickHandler() {
    startGame();
}