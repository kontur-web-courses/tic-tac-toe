const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');
let field = [
  [EMPTY, EMPTY, EMPTY],
  [EMPTY, EMPTY, EMPTY],
  [EMPTY, EMPTY, EMPTY]
];
let counter = 0;

let gameOver = false;
const dimension = 3;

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
    if (gameOver) return;

    console.log(`Clicked on cell: ${row}, ${col}`);

    if (field[row][col] !== EMPTY) return;

    const currentMove = counter % 2 === 0 ? CROSS : ZERO;

    field[row][col] = currentMove;
    renderSymbolInCell(currentMove, row, col);

    counter++;

    const winningLine = checkWinner();
    if (winningLine) {
        paintWinnerCells(winningLine);
        gameOver = true;
        return;
    }

    if (counter === dimension * dimension) {
        gameOver = true;
        alert("Победила дружба");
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
    field = Array.from({ length: dimension }, () => Array(dimension).fill(EMPTY));
    counter = 0;
    gameOver = false;
    renderGrid(dimension);
}

function checkWinner() {
    const winLines = [];

<<<<<<< HEAD
    // Строки и столбцы
=======
>>>>>>> origin/Full_solve
    for (let row = 0; row < dimension; row++) {
        const rowCells = [];
        const colCells = [];

        for (let col = 0; col < dimension; col++) {
            rowCells.push({ r: row, c: col });
            colCells.push({ r: col, c: row });
        }

        winLines.push(rowCells, colCells);
    }

<<<<<<< HEAD
    // Диагонали
=======
>>>>>>> origin/Full_solve
    const mainDiagonal = [];
    const secondaryDiagonal = [];

    for (let i = 0; i < dimension; i++) {
        mainDiagonal.push({ r: i, c: i });
        secondaryDiagonal.push({ r: i, c: dimension - 1 - i });
    }

    winLines.push(mainDiagonal, secondaryDiagonal);

<<<<<<< HEAD
    // Проверка линий
=======
>>>>>>> origin/Full_solve
    for (const currentLine of winLines) {
        const values = currentLine.map(cell => field[cell.r][cell.c]);

        if (values[0] !== EMPTY && values.every(v => v === values[0])) {
            alert(`Победил ${values[0]}`);
            return currentLine;
        }
    }

    return null;
}

function paintWinnerCells(winningLine) {
    for (const cell of winningLine) {
        renderSymbolInCell(field[cell.r][cell.c], cell.r, cell.c, 'red');
    }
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
