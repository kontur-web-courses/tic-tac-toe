const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');

startGame();
addResetListener();

function startGame () {
    field = [EMPTY, EMPTY, EMPTY,
            EMPTY, EMPTY, EMPTY,
            EMPTY, EMPTY, EMPTY,];
    turn = 1;
    isEnded = false;
    win_conditions = [[0,1,2], [3,4,5], [6,7,8],
                     [0,3,6], [1,4,7], [2,5,8],
                     [0,4,8], [2,4,6],]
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
    if (field[3 * row + col] != EMPTY || isEnded)
        return;
    else if (turn % 2 == 1) {
        field[3 * row + col] = CROSS;
        turn++;
        renderSymbolInCell(CROSS, row, col);
    }
    else {
        field[3 * row + col] = ZERO;
        turn++;
        renderSymbolInCell(ZERO, row, col);
    }
    checkWin();
    if (turn === 10)
        alert("Победила дружба");
    console.log(`Clicked on cell: ${row}, ${col}`);
}

function checkWin() {
    for(let indexes of win_conditions) {
        checkIndexesForWin(indexes[0], indexes[1], indexes[2]);
    }
}

function renderWinnerCell(index){
    const targetCell = findCell(Math.floor(index / 3), index % 3);
    targetCell.style.color = '#ff0000';
}

function checkIndexesForWin(ind1, ind2, ind3){
    if (field[ind1] === field[ind2] && field[ind2] === field[ind3] && field[ind3] === CROSS){
        isEnded = true;
        renderWinnerCell(ind1);
        renderWinnerCell(ind2);
        renderWinnerCell(ind3);
        alert("CROSS");
    }
    else if (field[ind1] === field[ind2] && field[ind2] === field[ind3] && field[ind3] === ZERO){
        isEnded = true;
        renderWinnerCell(ind1);
        renderWinnerCell(ind2);
        renderWinnerCell(ind3);
        alert("ZERO");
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
    startGame();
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
