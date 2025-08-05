let currentPlayer = 'X';
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

function startGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = 'X';
  gameActive = true;
  document.getElementById("status").textContent = "";
  drawBoard();
}

function handleClick(index) {
  if (!gameActive || board[index] !== "") return;
  board[index] = currentPlayer;
  drawBoard();
  checkWinner();
  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

function checkWinner() {
  const winningCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (let combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      gameActive = false;
      document.getElementById("status").textContent = `${board[a]} wins!`;
      return;
    }
  }

  if (!board.includes("")) {
    gameActive = false;
    document.getElementById("status").textContent = "It's a draw!";
  }
}

function drawBoard() {
  const boardDiv = document.getElementById("board");
  boardDiv.innerHTML = "";
  board.forEach((cell, index) => {
    const cellDiv = document.createElement("div");
    cellDiv.classList.add("cell");
    cellDiv.textContent = cell;
    cellDiv.onclick = () => handleClick(index);
    boardDiv.appendChild(cellDiv);
  });
}

startGame();
