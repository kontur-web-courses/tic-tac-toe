const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');
const field = [
    [EMPTY, EMPTY, EMPTY],
    [EMPTY, EMPTY, EMPTY],
    [EMPTY, EMPTY, EMPTY],
]

startGame();
addResetListener();

function startGame() {
    renderGrid(3);
}

function renderGrid(dimension) {
    container.innerHTML = '';
    let gameState = Object();
    gameState.hasWinner = false;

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

    const winner = checkWinner();
    if (winner) {
        gameState.hasWinner = true;
        const winnerName = (winner === CROSS) ? 'Крестики' : 'Нолики';
        alert(`Победитель: ${winnerName} (${winner})!`);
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
                return false; // Есть пустая клетка - игра не закончена
            }
        }
    }
    return true; // Все клетки заполнены
}


function checkWinner() {
    // горизонтали
    for (let i = 0; i < 3; i++) {
        if (field[i][0] !== EMPTY && 
            field[i][0] === field[i][1] && 
            field[i][1] === field[i][2]) {
            return field[i][0];
        }
    }
    
    // вертикали
    for (let j = 0; j < 3; j++) {
        if (field[0][j] !== EMPTY && 
            field[0][j] === field[1][j] && 
            field[1][j] === field[2][j]) {
            return field[0][j];
        }
    }
    
    // диагональ (слева направо)
    if (field[0][0] !== EMPTY && 
        field[0][0] === field[1][1] && 
        field[1][1] === field[2][2]) {
        return field[0][0];
    }
    
    // диагональ (справа налево)
    if (field[0][2] !== EMPTY && 
        field[0][2] === field[1][1] && 
        field[1][1] === field[2][0]) {
        return field[0][2];
    }
    
    return null;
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

function addResetListener() {
    const resetButton = document.getElementById('reset');
    resetButton.addEventListener('click', resetClickHandler);
}

function resetClickHandler() {
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            field[i][j] = EMPTY;
            renderSymbolInCell(EMPTY, i, j);
        }
    }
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
