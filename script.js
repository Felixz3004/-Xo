const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const scoreXEl = document.getElementById("scoreX");
const scoreOEl = document.getElementById("scoreO");
const roundEl = document.getElementById("round");
const resetBtn = document.getElementById("resetBtn");

// เสียง
const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");
const drawSound = document.getElementById("drawSound");

let board = Array(9).fill("");
let currentPlayer = "X";
let scoreX = 0;
let scoreO = 0;
let round = 1;
let firstPlayer = "X";
let gameOver = false;

function createBoard() {
  boardEl.innerHTML = "";
  board.forEach((cell, index) => {
    const cellEl = document.createElement("div");
    cellEl.classList.add("cell");
    cellEl.dataset.index = index;
    cellEl.addEventListener("click", handleCellClick);
    cellEl.textContent = cell;
    boardEl.appendChild(cellEl);
  });
}

function handleCellClick(e) {
  const index = e.target.dataset.index;
  if (board[index] || gameOver) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add("taken");
  clickSound.currentTime = 0;
  clickSound.play();

  const winLine = checkWin(currentPlayer);
  if (winLine) {
    if (currentPlayer === "X") scoreX++;
    else scoreO++;
    updateScore();
    statusEl.textContent = `ผู้เล่น ${currentPlayer} ชนะรอบนี้!`;
    highlightWin(winLine);
    winSound.currentTime = 0;
    winSound.play();
    gameOver = true;
    nextRound();
  } else if (board.every(cell => cell !== "")) {
    statusEl.textContent = "เสมอ!";
    drawSound.currentTime = 0;
    drawSound.play();
    gameOver = true;
    nextRound();
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusEl.textContent = `ถึงตาของ ${currentPlayer}`;
  }
}

function checkWin(player) {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];
  for (let pattern of winPatterns) {
    if (pattern.every(index => board[index] === player)) {
      return pattern; // คืนตำแหน่งที่ชนะ
    }
  }
  return null;
}

function highlightWin(pattern) {
  const cells = document.querySelectorAll(".cell");
  pattern.forEach(i => cells[i].classList.add("win"));
}

function updateScore() {
  scoreXEl.textContent = scoreX;
  scoreOEl.textContent = scoreO;
}

function nextRound() {
  setTimeout(() => {
    if (round >= 5) {
      if (scoreX > scoreO) statusEl.textContent = "X ชนะเกม!";
      else if (scoreO > scoreX) statusEl.textContent = "O ชนะเกม!";
      else statusEl.textContent = "เกมเสมอกัน!";
      return;
    }
    round++;
    roundEl.textContent = round;
    firstPlayer = firstPlayer === "X" ? "O" : "X";
    currentPlayer = firstPlayer;
    board = Array(9).fill("");
    gameOver = false;
    statusEl.textContent = `รอบ ${round} เริ่มแล้ว! ${currentPlayer} เล่นก่อน`;
    createBoard();
  }, 1500);
}

resetBtn.addEventListener("click", () => {
  scoreX = 0;
  scoreO = 0;
  round = 1;
  firstPlayer = "X";
  currentPlayer = "X";
  board = Array(9).fill("");
  gameOver = false;
  updateScore();
  roundEl.textContent = round;
  statusEl.textContent = "เริ่มเกม! X เล่นก่อน";
  createBoard();
});

createBoard();
