const CROSS = "X";
const ZERO = "O";
const EMPTY = " ";

const container = document.getElementById('fieldWrapper');

const field = [[null, null, null],
    [null, null, null],
    [null, null, null],];
let player = true;
let counter = 0;
let size = 3;
let winner = false;
let winnerRow = -1;
let winnerCol = -1;
let winnerRight = false;
let winnerLeft = false;

const gameField = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
let player = true; // крестики
let counter = 0;
let size = 3;
let winner = null;
let winnerRow = -1;
let winnerCol = -1;
let winnerDiagMain = false;
let winnerDiagOther = false;
startGame();
addResetListener();
function startGame () {
    renderGrid(size);
}

function renderGrid(dimension) {
  container.innerHTML = "";

  for (let i = 0; i < dimension; i++) {
    const row = document.createElement("tr");
    for (let j = 0; j < dimension; j++) {
      const cell = document.createElement("td");
      cell.textContent = EMPTY;
      cell.addEventListener("click", () => cellClickHandler(i, j));
      row.appendChild(cell);
    }
    container.appendChild(row);
  }
}

function cellClickHandler (row, col) {
    // Пиши код тут
    console.log(`Clicked on cell: ${row}, ${col}`);
    if (field[row][col] === null) {
        field[row][col] = player;
        renderSymbolInCell(player
            ? CROSS
            : ZERO,
            row, col);
        player = !player;
        counter++;
    }
    else if (counter === size * size) {
        alert('Победила дружба')
    }


    /* Пользоваться методом для размещения символа в клетке так:
        renderSymbolInCell(ZERO, row, col);
     */
}

function checkWinner(){
    for (let i = 0; i < field.length; i++) {
        let found = true;
        for (let j = 1; j < field[i].length; j++) {
            if (field[i][j - 1] !== field[i][j]
                && field[i][i] === null){
                found = false;
            }
        }
        if (found){
            winner = field[i][0];
            winnerRow = i;
            colorWinner();
            alert(player
            ? 'Крестики'
            : 'Нолики')
            break;
        }
        for (let j = 1; j < field[i].length; j++) {
            if (field[j - 1][i] !== field[i][j]
                && field[i][i] === null) {
                found = false;
            }
        }
        if (found){
            winner = field[0][i];
            winnerCol = i;
            colorWinner();
            break;
        }
    }

    let found = true;
    for (let i = 1; i < size; i++) {
        if (field[i - 1][size - i - 1] !== field[i][i]
        && field[i][i] !== null) {
            found = false;
        }
        if (found){
            winner = field[i][0];
            winnerRight = true;
            break;
        }
    }
    for (let i = 1; i < size; i++) {
        if (field[i - 1][size - i - 1] !== field[i][size - i
        && field[i][i] !== null]) {
            found = false;
        }
        if (found){
            winner = field[i][0];
            winnerLeft = true;
            break;
        }
    }
}

function colorWinner(){
    if (winnerCol !== -1){
        for (let i = 0; i < size; i++) {
            findCell(i, winnerCol).style.color = 'red';
        }
    }
    else if (winnerRow !== -1){
        for (let i = 0; i < size; i++) {
            findCell(winnerRow, i).style.color = 'red';
        }
    }
}

function renderSymbolInCell (symbol, row, col, color = '#333') {
    const targetCell = findCell(row, col);

  targetCell.textContent = symbol;
  targetCell.style.color = color;
}

function findCell(row, col) {
  const targetRow = container.querySelectorAll("tr")[row];
  return targetRow.querySelectorAll("td")[col];
}

function addResetListener() {
  const resetButton = document.getElementById("reset");
  resetButton.addEventListener("click", resetClickHandler);
}

function resetClickHandler() {
  console.log("reset!");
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
