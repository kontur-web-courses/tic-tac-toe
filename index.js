const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';
let FIELD = [[], [], []];
let move = CROSS;
let count = 0;

const container = document.getElementById('fieldWrapper');

startGame();
addResetListener();

function startGame() {
    renderGrid(3);
}

function renderGrid(dimension) {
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

function checkWin(field) {
    if (field[0][0] && field[0][0] === field[0][1] && field[0][1] === field[0][2]) {
        renderSymbolInCell(field[0][0], 0, 0, 'red');
        renderSymbolInCell(field[0][0], 0, 1, 'red');
        renderSymbolInCell(field[0][0], 0, 2, 'red');
        alert(field[0][0]);
    }

    if (field[1][0] && field[1][0] === field[1][1] && field[1][1] === field[1][2]) {
        renderSymbolInCell(field[1][0], 1, 0, 'red');
        renderSymbolInCell(field[1][0], 1, 1, 'red');
        renderSymbolInCell(field[1][0], 1, 2, 'red');
        alert(field[1][0]);
    }

    if (field[2][0] && field[2][0] === field[2][1] && field[2][1] === field[2][2]) {
        renderSymbolInCell(field[2][0], 2, 0, 'red');
        renderSymbolInCell(field[2][0], 2, 1, 'red');
        renderSymbolInCell(field[2][0], 2, 2, 'red');
        alert(field[2][0]);
    }

    if (field[0][0] && field[0][0] === field[1][0] && field[1][0] === field[2][0]) {
        renderSymbolInCell(field[0][0], 0, 0, 'red');
        renderSymbolInCell(field[0][0], 1, 0, 'red');
        renderSymbolInCell(field[0][0], 2, 0, 'red');
        alert(field[0][0]);
    }

    if (field[0][1] && field[0][1] === field[1][1] && field[1][1] === field[2][1]) {
        renderSymbolInCell(field[0][1], 0, 1, 'red');
        renderSymbolInCell(field[0][1], 1, 1, 'red');
        renderSymbolInCell(field[0][1], 2, 1, 'red');
        alert(field[0][1]);
    }

    if (field[0][2] && field[0][2] === field[1][2] && field[1][2] === field[2][2]) {
        // Все ячейки третьего столбца равны
        renderSymbolInCell(field[0][2], 0, 2, 'red');
        renderSymbolInCell(field[0][2], 1, 2, 'red');
        renderSymbolInCell(field[0][2], 2, 2, 'red');
        alert(field[0][2])
    }

    if (field[0][0] && field[0][0] === field[1][1] && field[1][1] === field[2][2]) {
        renderSymbolInCell(field[0][0], 0, 0, 'red');
        renderSymbolInCell(field[0][0], 1, 1, 'red');
        renderSymbolInCell(field[0][0], 2, 2, 'red');
        alert(field[0][0])
    }

    if (field[0][2] && field[0][2] === field[1][1] && field[1][1] === field[2][0]) {
        renderSymbolInCell(field[0][2], 0, 2, 'red');
        renderSymbolInCell(field[0][2], 1, 1, 'red');
        renderSymbolInCell(field[0][2], 2, 0, 'red');
        alert(field[0][2])
    }
}

function cellClickHandler(row, col) {
    if (FIELD[row][col] !== undefined) {
        return
    }
    if (move === ZERO) {
        renderSymbolInCell(ZERO, row, col);
        FIELD[row][col] = ZERO;
        move = CROSS;
    } else if (move === CROSS) {
        renderSymbolInCell(CROSS, row, col);
        FIELD[row][col] = CROSS;
        move = ZERO;
    }
    console.log(`Clicked on cell: ${row}, ${col}, ${move}`);
    count += 1;
    if (count === 9) {
        alert("Победила дружба")
    }
    console.log(checkWin(FIELD));


    /* Пользоваться методом для размещения символа в клетке так:
        renderSymbolInCell(ZERO, row, col);
     */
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
    FIELD = [[], [], []];
    count = 0;
    move = CROSS;
    renderGrid(3);
}


/* Test Function */

/* Победа первого игрока */
function testWin() {
    clickOnCell(0, 2);
    clickOnCell(0, 0);
    clickOnCell(2, 0);
    clickOnCell(1, 1);
    clickOnCell(2, 2);
    clickOnCell(1, 2);
    clickOnCell(2, 1);
}

/* Ничья */
function testDraw() {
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

function clickOnCell(row, col) {
    findCell(row, col).click();
}
