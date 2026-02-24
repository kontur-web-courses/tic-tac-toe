const CROSS = "X";
const ZERO = "O";
const EMPTY = " ";

const container = document.getElementById("fieldWrapper");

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

function startGame() {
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

function cellClickHandler(row, col) {
  // Пиши код тут
  console.log(`Clicked on cell: ${row}, ${col}`);
  if (gameField[row][col] === null) {
    gameField[row][col] = player;
    renderSymbolInCell(player ? CROSS : ZERO, row, col);
    player = !player;
    checkWinner();
    counter++;
  }
  if (winner !== null) {
    alert(winner ? "Крестики" : "Нолики");
  } else if (counter == size * size) {
    alert("Победила дружба");
  }
}

function checkWinner() {
  for (let i = 0; i < size; i++) {
    let found = true;
    console.log(i, size);
    for (let j = 0; j < size; j++) {
      if (j > 0 && gameField[i][j - 1] !== gameField[i][j] || gameField[i][j] === null) {
        found = false;
        break;
      }
    }
    if (found) {
      winner = gameField[i][0];
      winnerRow = i;
    }
    for (let j = 0; j < size; j++) {
      if (j > 0 && gameField[j - 1][i] !== gameField[j][i] || gameField[j][i] === null) {
        found = false;
        break;
      }
    }
    if (found) {
      winner = gameField[0][i];
      winnerCol = i;
      console.log(winner, "found")
      break;
    }
  }
  /*let found = true;
  for (let i = 1; i < size; i++) {
    if (gameField[i - 1][i - 1] !== gameField[i][i]) {
      found = false;
      break;
    }
  }
  if (found) {
    winnerDiagMain = true;
  }
  found = true;
  for (let i = 1; i < size; i++) {
    if (gameField[i - 1][size - i - 1] !== gameField[i][size - i]) {
      found = false;
      break;
    }
  }
  if (found) {
    winnerDiagOther = true;
  }*/
}

function colorWinner() {}

function renderSymbolInCell(symbol, row, col, color = "#333") {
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
