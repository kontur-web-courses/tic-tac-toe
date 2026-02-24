const CROSS = "X";
const ZERO = "O";
const EMPTY = " ";

const container = document.getElementById("fieldWrapper");

let FIELD = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
let PLAYER_IS_CROSS = true;
let COUNTER = 0;
let SIZE = 3;
let WINNER = null;
let winnerRow = -1;
let winnerCol = -1;
let winnerRight = false;
let winnerLeft = false;
startGame();
addResetListener();
function startGame() {
  renderGrid(SIZE);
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
  if (WINNER !== null) return;
  if (FIELD[row][col] === null) {
    FIELD[row][col] = PLAYER_IS_CROSS;
    renderSymbolInCell(PLAYER_IS_CROSS ? CROSS : ZERO, row, col);
    PLAYER_IS_CROSS = !PLAYER_IS_CROSS;
    checkWinner();
    if (WINNER !== null) {
      console.log("winner", WINNER);
      colorWinner();
      alert(PLAYER_IS_CROSS ? "Нолики" : "Крестики");
    }
    COUNTER++;
  } else if (COUNTER === SIZE * SIZE) {
    alert("Победила дружба");
  }

  /* Пользоваться методом для размещения символа в клетке так:
        renderSymbolInCell(ZERO, row, col);
     */
}

function checkWinner() {
  for (let i = 0; i < SIZE; i++) {
    let found = true;
    for (let j = 0; j < SIZE; j++) {
      if ((j > 0 && FIELD[i][j - 1] !== FIELD[i][j]) || FIELD[i][j] === null) {
        found = false;
        break;
      }
    }
    if (found) {
      console.log("found row", i);
      WINNER = FIELD[i][0];
      winnerRow = i;
      break;
    }
  }

  for (let i = 0; i < SIZE; i++) {
    let found = true;
    for (let j = 0; j < SIZE; j++) {
      if ((j > 0 && FIELD[j - 1][i] !== FIELD[j][i]) || FIELD[j][i] === null) {
        found = false;
        break;
      }
    }
    if (found) {
      console.log("found column", i);
      WINNER = FIELD[0][i];
      winnerCol = i;
      break;
    }
  }

  let found = true;
  for (let i = 0; i < SIZE; i++) {
    if (
      (i > 0 && FIELD[i - 1][i - 1] !== FIELD[i][i]) ||
      FIELD[i][i] === null
    ) {
      found = false;
      break;
    }
  }
  console.log(found);
  if (found) {
    console.log("found on main diagonal");
    WINNER = FIELD[0][0];
    winnerRight = true;
  }
  found = true;
  for (let i = 0; i < SIZE; i++) {
    if (
      (i > 0 && FIELD[i - 1][SIZE - i] !== FIELD[i][SIZE - i - 1]) ||
      FIELD[i][SIZE - i - 1] === null
    ) {
      console.log(i);
      found = false;
    }
  }
  if (found) {
    WINNER = FIELD[0][SIZE - 1];
    winnerLeft = true;
  }
}

function colorWinner() {
  if (winnerCol !== -1) {
    for (let i = 0; i < SIZE; i++) {
      findCell(i, winnerCol).style.color = "red";
    }
  }
  if (winnerRow !== -1) {
    for (let i = 0; i < SIZE; i++) {
      findCell(winnerRow, i).style.color = "red";
    }
  }
  if (winnerRight) {
    for (let i = 0; i < SIZE; i++) {
      findCell(i, i).style.color = "red";
    }
  }
  if (winnerLeft) {
    for (let i = 0; i < SIZE; i++) {
      findCell(i, SIZE - i - 1).style.color = "red";
    }
  }
}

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
  FIELD = [
    [null, null, null],
    [null, null, null],
    [null, null, null],
  ];
  PLAYER_IS_CROSS = true;
  COUNTER = 0;
  SIZE = 3;
  WINNER = null;
  winnerRow = -1;
  winnerCol = -1;
  winnerRight = false;
  winnerLeft = false;
  for (let i = 0; i < SIZE; i++) {
    for (let j = 0; j < SIZE; j++) {
      findCell(i, j).textContent = EMPTY;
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
