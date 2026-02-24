const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';
const COLOR_RED = '#ff0000';

let FIELD = [[EMPTY, EMPTY, EMPTY], [EMPTY, EMPTY, EMPTY], [EMPTY, EMPTY, EMPTY]];
let MAXCOUNT = 0;
let endFlag = false;
let winner = null;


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

function cellClickHandler (row, col) {
    if (endFlag) return;
<<<<<<< HEAD

=======
    
>>>>>>> c83a4e3b9f647f8a8ee4f830a5eab757fec31205
    currentPlayer = MAXCOUNT++ % 2 === 0 ? CROSS : ZERO;
    if (FIELD[row][col] !== EMPTY) {
        console.log('Cell is not empty!');
        return;
    }
    console.log(`Clicked on cell: ${row}, ${col}`);
    FIELD[row][col] = currentPlayer;
    renderSymbolInCell(currentPlayer, row, col);
    let winCells = checkWin();
    if (winCells !== null) {
<<<<<<< HEAD
        winCells.forEach(cell =>
            renderSymbolInCell(FIELD[cell[0]][cell[1]], cell[0], cell[1], COLOR_RED));
        endFlag = true;
    }
    PrintDrowIfEnd();
=======
        winCells.forEach(cell => 
            renderSymbolInCell(FIELD[cell[0]][cell[1]], cell[0], cell[1], COLOR_RED));
        endFlag = true;
    } else{
        PrintDrowIfEnd();
    }
}

function checkWin () {
    for (let i = 0; i < FIELD.length; i++) {
        if (FIELD[i][0] === FIELD[i][1] && FIELD[i][1] === FIELD[i][2] && FIELD[i][0] !== EMPTY) {
            alert('Победил игрок ' + FIELD[i][0]);
            return [[i, 0], [i, 1], [i, 2]];
        }
        if (FIELD[0][i] === FIELD[1][i] && FIELD[1][i] === FIELD[2][i] && FIELD[0][i] !== EMPTY) {
            alert('Победил игрок ' + FIELD[0][i]);
            return [[0, i], [1, i], [2, i]];
        }
    } 
    
    if (FIELD[0][0] === FIELD[1][1] && FIELD[1][1] === FIELD[2][2] && FIELD[0][0] !== EMPTY) {
        alert('Победил игрок ' + FIELD[0][0]);
        return [[0, 0], [1, 1], [2, 2]];
    }
    if (FIELD[0][2] === FIELD[1][1] && FIELD[1][1] === FIELD[2][0] && FIELD[0][2] !== EMPTY) {
        alert('Победил игрок ' + FIELD[0][2]);
        return [[0, 2], [1, 1], [2, 0]];
    }

    return null;
}

function PrintDrowIfEnd(){
    if (MAXCOUNT === 9){
        alert("Победила дружба");
        endFlag = true;
    }
}

function resetClickHandler () {
    FIELD = [[" ", " ", " "], [" ", " ", " "], [" ", " ", " "]];
    MAXCOUNT = 0;
    endFlag = false;
    console.log('reset!');
>>>>>>> c83a4e3b9f647f8a8ee4f830a5eab757fec31205
}

function checkWin () {
    for (let i = 0; i < FIELD.length; i++) {
        if (FIELD[i][0] === FIELD[i][1] && FIELD[i][1] === FIELD[i][2] && FIELD[i][0] !== EMPTY) {
            alert('Победил игрок ' + FIELD[i][0]);
            return [[i, 0], [i, 1], [i, 2]];
        }
        if (FIELD[0][i] === FIELD[1][i] && FIELD[1][i] === FIELD[2][i] && FIELD[0][i] !== EMPTY) {
            alert('Победил игрок ' + FIELD[0][i]);
            return [[0, i], [1, i], [2, i]];
        }
    }

    if (FIELD[0][0] === FIELD[1][1] && FIELD[1][1] === FIELD[2][2] && FIELD[0][0] !== EMPTY) {
        alert('Победил игрок ' + FIELD[0][0]);
        return [[0, 0], [1, 1], [2, 2]];
    }
    if (FIELD[0][2] === FIELD[1][1] && FIELD[1][1] === FIELD[2][0] && FIELD[0][2] !== EMPTY) {
        alert('Победил игрок ' + FIELD[0][2]);
        return [[0, 2], [1, 1], [2, 0]];
    }

    return null;
}

function PrintDrowIfEnd(){
    if (MAXCOUNT === 9){
        alert("Победила дружба");
        endFlag = true;
    }
}

function resetClickHandler() {
    console.log('reset!');
    counter = 0;
    winner = undefined;
    for (let i = 0; i < FIELD.length; i++) {
        for (let j = 0; j < FIELD[i].length; j++) {
            FIELD[i][j] = EMPTY;
            renderSymbolInCell(EMPTY, i, j);
        }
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

<<<<<<< HEAD
=======

>>>>>>> c83a4e3b9f647f8a8ee4f830a5eab757fec31205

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
