const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');
let currPlayerIsCross = true
const size = 3
let field = [
    ['', '', ''],
    ['', '', ''],
    ['', '', ''],
]
let counter = 0


startGame();
addResetListener();

function startGame () {
    renderGrid(3);
}

function checkWin() {

    for (let i = 0; i < 3; i++) {
        if (
            field[i][0] &&
            field[i][0] === field[i][1] &&
            field[i][1] === field[i][2]
        ) {
            highlightCells([
                { row: i, col: 0 },
                { row: i, col: 1 },
                { row: i, col: 2 }
            ]);
            return field[i][0];
        }
    }

    for (let j = 0; j < 3; j++) {
        if (
            field[0][j] &&
            field[0][j] === field[1][j] &&
            field[1][j] === field[2][j]
        ) {
            highlightCells([
                { row: 0, col: j },
                { row: 1, col: j },
                { row: 2, col: j }
            ]);
            return field[0][j];
        }
    }

    if (
        field[0][0] &&
        field[0][0] === field[1][1] &&
        field[1][1] === field[2][2]
    ) {
        highlightCells([
            { row: 0, col: 0 },
            { row: 1, col: 1 },
            { row: 2, col: 2 }
        ]);
        return field[0][0];
    }

    if (
        field[0][2] &&
        field[0][2] === field[1][1] &&
        field[1][1] === field[2][0]
    ) {
        highlightCells([
            { row: 0, col: 2 },
            { row: 1, col: 1 },
            { row: 2, col: 0 }
        ]);
        return field[0][2];
    }

    return null;
}

function highlightCells(cells) {
    cells.forEach(({ row, col }) => {
        renderSymbolInCell(field[row][col], row, col, 'red');
    });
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

let gameOver = false;

function cellClickHandler(row, col) {

    if (field[row][col] !== '' || gameOver) {
        return;
    }

    const sym = currPlayerIsCross ? CROSS : ZERO;

    field[row][col] = sym;
    renderSymbolInCell(sym, row, col);
    counter++;

    const winner = checkWin();

    if (winner) {
        alert("Победил: " + winner);
        gameOver = true;
        return;
    }

    if (counter === 9) {
        alert("Победила дружба");
        gameOver = true;
        return;
    }

    currPlayerIsCross = !currPlayerIsCross;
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
    currPlayerIsCross = true
    field = [
        ['', '', ''],
        ['', '', ''],
        ['', '', ''],
    ]
    counter = 0;
    gameOver = false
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
