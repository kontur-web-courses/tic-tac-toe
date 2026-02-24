const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');
let grid = [];
let actionNum = 1;
let gameOver = false; 

startGame();
addResetListener();

function startGame() {
    renderGrid(3);
    grid = [
        [EMPTY, EMPTY, EMPTY],
        [EMPTY, EMPTY, EMPTY],
        [EMPTY, EMPTY, EMPTY]
    ];
    actionNum = 1;
    gameOver = false;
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

function cellClickHandler(row, col) {
    if (gameOver) return;
    if (grid[row][col] !== EMPTY) return;

    if (actionNum % 2 === 1) {
        grid[row][col] = CROSS;
        renderSymbolInCell(CROSS, row, col);
    } else {
        grid[row][col] = ZERO;
        renderSymbolInCell(ZERO, row, col);
    }

    const winner = getWinner(grid);
    if (winner) {
        alert(`${winner} победил`);
        highlightWinnerCells(grid, winner);
        gameOver = true;
        return;
    }

    actionNum++;

    if (actionNum > 9) {
        alert("Победила дружба");
        gameOver = true;
    }
}

function getWinner(grid) {
    for (let row = 0; row < 3; row++) {
        if (grid[row][0] !== EMPTY && 
            grid[row][0] === grid[row][1] && 
            grid[row][1] === grid[row][2]) {
            return grid[row][0];
        }
    }

    for (let col = 0; col < 3; col++) {
        if (grid[0][col] !== EMPTY && 
            grid[0][col] === grid[1][col] && 
            grid[1][col] === grid[2][col]) {
            return grid[0][col];
        }
    }

    if (grid[0][0] !== EMPTY && 
        grid[0][0] === grid[1][1] && 
        grid[1][1] === grid[2][2]) {
        return grid[0][0];
    }

    if (grid[0][2] !== EMPTY && 
        grid[0][2] === grid[1][1] && 
        grid[1][1] === grid[2][0]) {
        return grid[0][2];
    }

    return null;
}

function highlightWinnerCells(grid, winner) {
    for (let row = 0; row < 3; row++) {
        if (grid[row][0] === winner && 
            grid[row][1] === winner && 
            grid[row][2] === winner) {
            renderSymbolInCell(winner, row, 0, 'red');
            renderSymbolInCell(winner, row, 1, 'red');
            renderSymbolInCell(winner, row, 2, 'red');
            return;
        }
    }

    for (let col = 0; col < 3; col++) {
        if (grid[0][col] === winner && 
            grid[1][col] === winner && 
            grid[2][col] === winner) {
            renderSymbolInCell(winner, 0, col, 'red');
            renderSymbolInCell(winner, 1, col, 'red');
            renderSymbolInCell(winner, 2, col, 'red');
            return;
        }
    }

    if (grid[0][0] === winner && 
        grid[1][1] === winner && 
        grid[2][2] === winner) {
        renderSymbolInCell(winner, 0, 0, 'red');
        renderSymbolInCell(winner, 1, 1, 'red');
        renderSymbolInCell(winner, 2, 2, 'red');
        return;
    }

    if (grid[0][2] === winner && 
        grid[1][1] === winner && 
        grid[2][0] === winner) {
        renderSymbolInCell(winner, 0, 2, 'red');
        renderSymbolInCell(winner, 1, 1, 'red');
        renderSymbolInCell(winner, 2, 0, 'red');
        return;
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
    startGame();
}

/* Test Function */
function testWin() {
    clickOnCell(0, 2);
    clickOnCell(0, 0);
    clickOnCell(2, 0);
    clickOnCell(1, 1);
    clickOnCell(2, 2);
    clickOnCell(1, 2);
    clickOnCell(2, 1);
}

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