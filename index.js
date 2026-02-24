class GameLogic{
    constructor(){
        this.board = new Array(9);
        this.currentFigure = true;
    }

    CheckWin () {
        const win_coord = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]]
        for(const coords of win_coord){
            console.log(coords);
            console.log(this.currentFigure);
            console.log(this.board);
            if (this.board[coords[1]] && this.board[coords[0]] && this.board[coords[2]] && (this.board[coords[0]] == this.board[coords[1]]) && (this.board[coords[1]] == this.board[coords[2]]) && (this.board[coords[0]] == this.board[coords[2]])){
                return coords;
            }
        }
        return [];
    }

    PlaceFigure (row, col){
        const index = this.IndexCell(row, col);
        console.log(index);
        this.board[index] = this.currentFigure;
        this.currentFigure = !this.currentFigure;
        console.log(this.currentFigure);
    }

    IndexCell(row, col){
        return (row) * 3 + (col)
    }
}

const CROSS = 'X';
const ZERO = 'O';
const EMPTY = ' ';

const container = document.getElementById('fieldWrapper');

startGame();
addResetListener();
let game = new GameLogic();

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
    // Пиши код тут
    console.log(`Clicked on cell: ${row}, ${col}`);
    let figure = null;
    if (game.currentFigure){
        figure = CROSS;
    }
    else{
        figure = ZERO
    }
    renderSymbolInCell(figure, row, col);
    game.PlaceFigure(row, col);
    let finish = game.CheckWin();
    if (finish.length != 0){
        alert(figure);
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
