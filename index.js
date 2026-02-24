const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');

let current_player = CROSS;
let field = [[], [], []];
let counter = 0;
let hasWinner = false;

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
function checkWinner(field) {
    for (let i = 0; i < 3; i++) {
        if (
            field[i][0] &&
            field[i][0] === field[i][1] &&
            field[i][1] === field[i][2]
        ) {
            for (let j=0; j<3; j++)
                renderSymbolInCell(field[i][0], i, j, color = '#900')
            return field[i][0];
        }
    }

    for (let i = 0; i < 3; i++) {
        if (
            field[0][i] &&
            field[0][i] === field[1][i] &&
            field[1][i] === field[2][i]
        ) {
            for (let j=0; j<3; j++)
                renderSymbolInCell(field[0][i], j, i, color = '#900')
            return field[0][i];
        }
    }

    if (
        field[0][0] &&
        field[0][0] === field[1][1] &&
        field[1][1] === field[2][2]
    ) {
        for (let i=0; i<3; i++)
            renderSymbolInCell(field[i][i], i, i, color = '#900')
        return field[0][0];
    }

    if (
        field[0][2] &&
        field[0][2] === field[1][1] &&
        field[1][1] === field[2][0]
    ) {
        for (let i=0; i<3; i++)
            renderSymbolInCell(field[i][2 - i], i, 2 - i, color = '#900')
        return field[0][2];
    }

}
function cellClickHandler (row, col) {
    if (hasWinner) {
        return;
    }
    if (field[row][col] !== undefined) {
        return;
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
    const winner = checkWinner(field);

    if (winner) {
        alert(`Победил ${winner}`);
        hasWinner = true;
    } else if (counter === 9) {
        alert("Победила дружба")
    }

    console.log(`Clicked on cell: ${row}, ${col}`);
    console.log(field);


    /* Пользоваться методом для размещения символа в клетке так:
        renderSymbolInCell(ZERO, row, col);
     */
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
    for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 3; col++) {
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
