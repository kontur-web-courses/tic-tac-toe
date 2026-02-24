const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';
const FIELD = [[EMPTY,EMPTY,EMPTY], [EMPTY,EMPTY,EMPTY], [EMPTY,EMPTY,EMPTY]]
const container = document.getElementById('fieldWrapper');
let currentField = CROSS;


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
            cell.addEventListener('click', () => winChecker());
            row.appendChild(cell);
        }
        container.appendChild(row);
    }
}

function cellClickHandler (row, col) {
    if (FIELD[row][col] !== EMPTY) {
        return;
    }

    FIELD[row][col] = currentField;
    renderSymbolInCell(currentField, row, col);

    console.log(`Игрок ${currentField} сходил в клетку: ${row}, ${col}`);

    if (FIELD.flat().every(cell => cell !== EMPTY)) {
        alert("Победила дружба");
    }

    currentField = currentField === CROSS ? ZERO : CROSS;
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
    console.log('reset!');
    for (let i = 0; i < FIELD.length; i++) {
        for (let j = 0; j < FIELD.length; j++) {
            FIELD[i][j] = EMPTY;
            renderSymbolInCell(EMPTY, i, j, '#333')

        }
    }
}

function checkWin() {
    for (let i = 0; i < FIELD.length; i++) {
        let colum = 0;
        let str = 0;
        for (let j = 0; j < FIELD.length; j++) {
                if (FIELD[i][j] === CROSS) {
                    colum++;
                }
                else if (FIELD[i][j] === ZERO) {
                    colum--;
                }
                if (FIELD[j][i] === CROSS) {
                    str++;
                }
                else if (FIELD[j][i] === ZERO) {
                    str--;
                }
            }}
        if (colum === 3) return [FIELD.length, i, CROSS]
        if (str === 3) return [i, FIELD.length, CROSS]
        if (colum === -3) return [FIELD.length, i, ZERO]
        if (str === -3) return [i, FIELD.length, ZERO]

        let d1 = 0;
        let d2 = 0;
        for (let j = 0; j < FIELD.length; j++) {
            if (FIELD[j][j] === CROSS) {
                d1++;
            }
            else if (FIELD[j][j] === CROSS) {
                d1--;
            }
            if (FIELD[j][FIELD.length - j] === CROSS) {
                d2++;
            }
            else if (FIELD[j][FIELD.length - j] === CROSS) {
                d2--;
            }
        }
        if (d1 === 3) return [FIELD.length, FIELD.length, CROSS];
        if (d2 === 3) return [FIELD.length, -1, CROSS];
        if (d1 === -3) return [FIELD.length,FIELD.length, ZERO];
        if (d2 === -3) return [FIELD.length, -1, ZERO];

        return false;

}




function winChecker() {
    let winObj = checkWin();

    if (winObj)
    {
        let str = winObj[0];
        let col = winObj[1];
        let symbol = winObj[2];
        if (str === col && col === FIELD.length){
            drawDiag1(symbol)
        }
        else if (col === -1 && str === FIELD.length){
            drawDiag2(symbol)
        }
        else if (str === FIELD.length){
            drawCol(col, symbol)
        }

        else if (col === FIELD.length){
            drawStr(str,symbol )
        }

        alert(`Победил ${symbol}`)
    }
}

function drawCol(col, symbol) {
    for (let i = 0; i < FIELD.length; i++) {
        renderSymbolInCell(symbol ,i,col,"red")
    }

}
function drawStr(str, symbol) {
    for (let i = 0; i < FIELD.length; i++) {
        renderSymbolInCell(symbol ,str,i,"red")
    }
}

function drawDiag2(symbol) {
    for (let i = 0; i < FIELD.length; i++) {
        renderSymbolInCell(symbol ,i,FIELD.length - i,"red")
    }
}
function drawDiag1(symbol) {
    for (let i = 0; i < FIELD.length; i++) {
        renderSymbolInCell(symbol ,i,i,"red")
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
