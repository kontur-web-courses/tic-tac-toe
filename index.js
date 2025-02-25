const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');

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

let cellsData = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]
let actualPlayer = CROSS;
let gameOver = false;

function cellClickHandler(row, col) {
    if (gameOver) {
        return;
    }
    if (cellsData[row][col] === 0) {
        cellsData[row][col] = actualPlayer;
        renderSymbolInCell(actualPlayer, row, col);
        findWinner()
        actualPlayer = actualPlayer === CROSS ? ZERO : CROSS;
    }

    let counter = 0;
    for (let elems of cellsData) {
        for (let elem of elems) {
            if (elem === 0) counter++;
        }
    }

    if (counter === 0)
        alert("Победила дружба")
    console.log(`Clicked on cell: ${row}, ${col}`);
}


function findWinner() {

    for (let i = 0; i < 3; i++) {
        if (
            cellsData[i][0] !== 0 &&
            cellsData[i][0] === cellsData[i][1] &&
            cellsData[i][1] === cellsData[i][2]
        ) {
            const winner = cellsData[i][0];
            alert("Победили " + winner);
            for (let j = 0; j < 3; j++) {
                renderSymbolInCell(winner, i, j, 'red');
            }
            gameOver = true;
        }
    }

    for (let j = 0; j < 3; j++) {
        if (
            cellsData[0][j] !== 0 &&
            cellsData[0][j] === cellsData[1][j] &&
            cellsData[1][j] === cellsData[2][j]
        ) {
            const winner = cellsData[0][j];
            alert("Победили " + winner);
            for (let i = 0; i < 3; i++) {
                renderSymbolInCell(winner, i, j, 'red');
            }
            gameOver = true;
        }
    }

    if (
        cellsData[0][0] !== 0 &&
        cellsData[0][0] === cellsData[1][1] &&
        cellsData[1][1] === cellsData[2][2]
    ) {
        const winner = cellsData[0][0];
        alert("Победили " + winner);
        renderSymbolInCell(winner, 0, 0, 'red');
        renderSymbolInCell(winner, 1, 1, 'red');
        renderSymbolInCell(winner, 2, 2, 'red');
        gameOver = true;
    }

    if (
        cellsData[0][2] !== 0 &&
        cellsData[0][2] === cellsData[1][1] &&
        cellsData[1][1] === cellsData[2][0]
    ) {
        const winner = cellsData[0][2];
        alert("Победили " + winner);
        renderSymbolInCell(winner, 0, 2, 'red');
        renderSymbolInCell(winner, 1, 1, 'red');
        renderSymbolInCell(winner, 2, 0, 'red');
        gameOver = true;
    }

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
    console.log('reset!');
    cellsData = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    actualPlayer = CROSS;
    gameOver = false;

    for (let row = 0; row < cellsData.length; row++) {
        for (let col = 0; col < cellsData[row].length; col++) {
            renderSymbolInCell('', row, col, '#333');
        }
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
