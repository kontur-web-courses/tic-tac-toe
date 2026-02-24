const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');
let board = [[null, null, null], [null, null, null], [null, null, null]];
let currentSign = CROSS;
let win = false;
let size = 3;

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
    if (win)
    {
        return;
    }
    if (board[row][col] === null) {
        board[row][col] = currentSign;
        renderSymbolInCell(currentSign, row, col)
        win = checkWinner(row, col);
        if (win)
        {
            alert(`Победил ${currentSign}`)
        }
        if (!friendship() && !win)
        {
            alert(`Победила дружба`)
            win = true;
        }
        currentSign = currentSign === CROSS ? ZERO : CROSS;
        console.log(`Clicked on cell: ${row}, ${col}`);
    }
}

function checkWinner(row, col)
{
    if (board[row][0] === board[row][1] && board[row][1] === board[row][2]) {
        renderSymbolInCell(currentSign, row, 0, "red");
        renderSymbolInCell(currentSign, row, 1, "red");
        renderSymbolInCell(currentSign, row, 2, "red");
        return true;
    }
    if (board[0][col] === board[1][col] && board[1][col] === board[2][col]) {
        renderSymbolInCell(currentSign, 0, col, "red");
        renderSymbolInCell(currentSign, 1, col, "red");
        renderSymbolInCell(currentSign, 2, col, "red");
        return true;
    }
    if (board[0][0] === board[1][1] && board[1][1] === board[2][2] && board[1][1] != null) {
        renderSymbolInCell(currentSign, 0, 0, "red");
        renderSymbolInCell(currentSign, 1, 1, "red");
        renderSymbolInCell(currentSign, 2, 2, "red");
        return true;
    }
    if (board[0][2] === board[1][1] && board[1][1] === board[2][0] && board[1][1] != null) {
        renderSymbolInCell(currentSign, 0, 2, "red");
        renderSymbolInCell(currentSign, 1, 1, "red");
        renderSymbolInCell(currentSign, 2, 0, "red");
        return true;
    }
    return false;
}



function friendship() {
    let flag = false;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[i][j] === null) {
                flag = true;
            }
        }
    }
    return flag;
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
    win = false;
    board = [[null, null, null], [null, null, null], [null, null, null]];
    for( let i = 0; i < 3; i++ )
    {
        for (let j = 0; j < 3; j++)
            renderSymbolInCell(EMPTY, i, j);
    }
    currentSign = CROSS;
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
