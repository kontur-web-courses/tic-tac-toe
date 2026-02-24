const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');
let size = prompt('Введите размер поля', 3);

let current_player = CROSS;
const field = [];
for (let i = 0; i < size; i++) {
    field.push([])
}
let counter = 0;
let hasWinner = false;

startGame();
addResetListener();

function startGame () {
    renderGrid(size);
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
function checkWinner() {

    for (let i = 0; i < size; i++) {
        if (field[i][0]) {
            let same = true;

            for (let j = 1; j < size; j++) {
                if (field[i][j] !== field[i][0]) {
                    same = false;
                }
            }

            if (same) {
                for (let j = 0; j < size; j++) {
                    renderSymbolInCell(field[i][0], i, j, '#900');
                }
                return field[i][0];
            }
        }
    }

    for (let i = 0; i < size; i++) {
        if (field[0][i]) {
            let same = true;

            for (let j = 1; j < size; j++) {
                if (field[j][i] !== field[0][i]) {
                    same = false;
                }
            }

            if (same) {
                for (let j = 0; j < size; j++) {
                    renderSymbolInCell(field[0][i], j, i, '#900');
                }
                return field[0][i];
            }
        }
    }

    if (field[0][0]) {
        let same = true;

        for (let i = 1; i < size; i++) {
            if (field[i][i] !== field[0][0]) {
                same = false;
            }
        }

        if (same) {
            for (let i = 0; i < size; i++) {
                renderSymbolInCell(field[0][0], i, i, '#900');
            }
            return field[0][0];
        }
    }

    if (field[0][size - 1]) {
        let same = true;

        for (let i = 1; i < size; i++) {
            if (field[i][size - 1 - i] !== field[0][size - 1]) {
                same = false;
            }
        }

        if (same) {
            for (let i = 0; i < size; i++) {
                renderSymbolInCell(field[0][size - 1], i, size - 1 - i, '#900');
            }
            return field[0][size - 1];
        }
    }

    return null;
}

function aIclick() {
    if (hasWinner) {
        return;
    }

    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {

            if (field[row][col] === undefined) {

                field[row][col] = ZERO;

                if (checkWinner() === ZERO) {
                    field[row][col] = undefined;
                    cellClickHandler(row, col);
                    return;
                }

                field[row][col] = undefined;
            }
        }
    }

    let row, col;

    do {
        row = Math.floor(Math.random() * size);
        col = Math.floor(Math.random() * size);
    } while (field[row][col] !== undefined);

    cellClickHandler(row, col);
}

function cellClickHandler (row, col) {
    if (hasWinner) {
        return;
    }
    if (field[row][col] !== undefined) {
        return false;
    }
    if (current_player === CROSS) {
        field[row][col] = CROSS;
        renderSymbolInCell(CROSS, row, col);
        current_player = ZERO;
    } else {
        field[row][col] = ZERO;
        renderSymbolInCell(ZERO, row, col);
        current_player = CROSS;
    }
    counter++;
    const winner = checkWinner();

    if (winner) {
        alert(`Победил ${winner}`);
        hasWinner = true;
    } else if (counter === size * size) {
        alert("Победила дружба")
    } else if (current_player === ZERO) {
        aIclick();
    }

    console.log(`Clicked on cell: ${row}, ${col}`);
    console.log(field);
    return true;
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
    current_player = CROSS;
    counter = 0;
    hasWinner = false;
    for (let row = 0; row < size; row++) {
        for (let col = 0; col < size; col++) {
            renderSymbolInCell(EMPTY, row, col);
            field[row][col] = undefined;
        }
    }
    console.log('reset!');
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
