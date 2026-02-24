const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

let arr;
let hasWinner = false;

const container = document.getElementById('fieldWrapper');

startGame();
addResetListener();

function startGame () {
    renderGrid(3);
}

function renderGrid (dimension) {
    container.innerHTML = '';
    arr = new Array(dimension);
    let countClicks = 0;
    for (let i = 0; i < dimension; i++) {
        const row = document.createElement('tr');
        arr[i] = new Array(dimension);
        for (let j = 0; j < dimension; j++) {
            const cell = document.createElement('td');
            cell.textContent = EMPTY;
            cell.addEventListener('click', () => {
                if(arr[i][j]==undefined && !hasWinner) {cellClickHandler(i, j, countClicks++)}
                if(countClicks === dimension*dimension){
                    alert("Победила дружба")
                }
            });


            row.appendChild(cell);
        }
        container.appendChild(row);
    }
}

function cellClickHandler (row, col, countClicks) {
    // Пиши код тут
    console.log(`Clicked on cell: ${row}, ${col}, countClicks: ${countClicks}`);

    let symbol;
    if(countClicks%2==0) {
        symbol = CROSS;
    }
    else {
        symbol = ZERO;
    }

    arr[row][col] = symbol;
    renderSymbolInCell(symbol, row, col);
    checkWinner(row, col);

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

function checkWinner(row, col)
{

    for (let i = row-2; i <= row; i++) {
        try {
            if (arr[i][col] === arr[i + 1][col] && arr[i + 1][col] === arr[i + 2][col]) {
                alert(arr[row][col]);
                findCell(i, col).style.color = '#ff0000';
                findCell(i+1, col).style.color = '#ff0000';
                findCell(i+2, col).style.color = '#ff0000';
                hasWinner = true;
                return;
            }
        }
        catch(err) {}
    }
    for (let i = col-2; i <= col; i++) {
        try {


            if(arr[row][i]===arr[row][i+1] && arr[row][i+1]===arr[row][i+2]){
                alert(arr[row][col]);
                hasWinner = true;
                findCell(row, i).style.color = '#ff0000';
                findCell(row, i+1).style.color = '#ff0000';
                findCell(row, i+2).style.color = '#ff0000';
                return
            }}
        catch(err) {}
    }
    for(let i = 0; i <= 2; i++) {
        try {
            if (arr[row - i][col - i] === arr[row - i + 1][col - i + 1] && arr[row - i + 1][col - i + 1] === arr[row - i + 2][col - i + 2]) {
                alert(arr[row][col]);
                hasWinner = true;
                findCell(row-i, col-i).style.color = '#ff0000';
                findCell(row-i+1, col-i+1).style.color = '#ff0000';
                findCell(row-i+2, col-i+2).style.color = '#ff0000';
                return;
            }
        }
        catch(err) {}
    }
    for(let i = 0; i <= 2; i++) {
        try{
            if (arr[row + i][col - i] === arr[row + i - 1][col - i + 1] && arr[row + i - 1][col - i + 1] === arr[row + i - 2][col - i + 2]) {
                alert(arr[row][col]);
                hasWinner = true;
                findCell(row+i, col-i).style.color = '#ff0000';
                findCell(row+i-1, col-i+1).style.color = '#ff0000';
                findCell(row+i-2, col-i+2).style.color = '#ff0000';
                return;
            }
        }
        catch(err) {}
    }

}


function resetClickHandler () {
    console.log('reset!');
    renderGrid(3)
    hasWinner = false;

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

