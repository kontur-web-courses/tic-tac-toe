const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');
const field = [
    [EMPTY, EMPTY, EMPTY],
    [EMPTY, EMPTY, EMPTY],
    [EMPTY, EMPTY, EMPTY],
]

let gameState = Object();
gameState.hasWinner = false;

startGame(gameState);
addResetListener(gameState);

function startGame(gameState) {
    renderGrid(3, gameState);
}

function renderGrid(dimension, gameState) {
    container.innerHTML = '';

    for (let i = 0; i < dimension; i++) {
        const row = document.createElement('tr');
        for (let j = 0; j < dimension; j++) {
            const cell = document.createElement('td');
            cell.textContent = EMPTY;
            cell.addEventListener('click', () => cellClickHandler(i, j, gameState));
            row.appendChild(cell);
        }
        container.appendChild(row);
    }
}

function cellClickHandler (row, col, gameState) {
    if (gameState.hasWinner || field[row][col] !== EMPTY) {
        return;
    }

    let filledCount = 0;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (field[i][j] !== EMPTY) {
                filledCount++;
            }
        }
    }
    
    const currentPlayer = (filledCount % 2 === 0) ? CROSS : ZERO;

    field[row][col] = currentPlayer;

    renderSymbolInCell(currentPlayer, row, col);

    const winnerInfo = checkWinner();
    if (winnerInfo) {
        gameState.hasWinner = true;
        const winnerName = (winnerInfo.winner === CROSS) ? 'Крестики' : 'Нолики';

        highlightWinningCells(winnerInfo.cells);
        alert(`Победитель: ${winnerName} (${winnerInfo.winner})!`);
        return;
    }

    if (checkDraw()) {
        alert('Победила дружба!');
    }
}

function checkDraw() {
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (field[i][j] === EMPTY) {
                return false;
            }
        }
    }
    return true;
}


function checkWinner() {
    for (let i = 0; i < 3; i++) {
        if (field[i][0] !== EMPTY && 
            field[i][0] === field[i][1] && 
            field[i][1] === field[i][2]) {
            return {
                winner: field[i][0],
                cells: [[i, 0], [i, 1], [i, 2]]
            };
        }
    }

    for (let j = 0; j < 3; j++) {
        if (field[0][j] !== EMPTY && 
            field[0][j] === field[1][j] && 
            field[1][j] === field[2][j]) {
            return {
                winner: field[0][j],
                cells: [[0, j], [1, j], [2, j]]
            };
        }
    }

    if (field[0][0] !== EMPTY && 
        field[0][0] === field[1][1] && 
        field[1][1] === field[2][2]) {
        return {
            winner: field[0][0],
            cells: [[0, 0], [1, 1], [2, 2]]
        };
    }

    if (field[0][2] !== EMPTY && 
        field[0][2] === field[1][1] && 
        field[1][1] === field[2][0]) {
        return {
            winner: field[0][2],
            cells: [[0, 2], [1, 1], [2, 0]]
        };
    }
    
    return null;
}

function highlightWinningCells(cells) {
    cells.forEach(([row, col]) => {
        const cell = findCell(row, col);
        cell.style.color = 'red';
    });
}

function renderSymbolInCell (symbol, row, col, color = '#333') {
    const targetCell = findCell(row, col);

    targetCell.textContent = symbol;
    targetCell.style.color = color;
}

function findCell(row, col) {
    const targetRow = container.querySelectorAll('tr')[row];
    return targetRow.querySelectorAll('td')[col];
}

function addResetListener(gameState) {
    const resetButton = document.getElementById('reset');
    resetButton.addEventListener('click', () => resetClickHandler(gameState));
}

function resetClickHandler(gameState) {
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            field[i][j] = EMPTY;
            renderSymbolInCell(EMPTY, i, j);
        }
    }
    gameState.hasWinner = false;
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
