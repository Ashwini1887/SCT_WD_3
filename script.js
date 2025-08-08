const boardEl = document.getElementById('board');
const statusEl = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const modeRadios = document.querySelectorAll('input[name="mode"]');

// Score elements
const xWinsEl = document.getElementById('xWins');
const oWinsEl = document.getElementById('oWins');
const drawsEl = document.getElementById('draws');

let board;
let currentPlayer;
let gameActive;
let mode;

let xWins = 0;
let oWins = 0;
let draws = 0;

const winningCombos = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function init() {
  board = Array(9).fill(null);
  currentPlayer = 'X';
  gameActive = true;
  mode = document.querySelector('input[name="mode"]:checked').value;
  statusEl.textContent = `Next player: ${currentPlayer}`;
  clearBoardUI();
  enableBoard();
}

function clearBoardUI() {
  boardEl.querySelectorAll('.square').forEach(sq => {
    sq.textContent = '';
    sq.classList.remove('disabled');
  });
}

function disableBoard() {
  boardEl.querySelectorAll('.square').forEach(sq => {
    sq.classList.add('disabled');
  });
}

function enableBoard() {
  boardEl.querySelectorAll('.square').forEach(sq => {
    sq.classList.remove('disabled');
  });
}

function handleSquareClick(e) {
  const sq = e.target;
  if (!gameActive) return;
  const idx = parseInt(sq.dataset.index);
  if (board[idx] !== null) return;

  makeMove(idx, currentPlayer);

  if (checkWin(currentPlayer)) {
    statusEl.textContent = `Player ${currentPlayer} wins!`;
    updateScore(currentPlayer);
    gameActive = false;
    disableBoard();
    setTimeout(init, 2000);
    return;
  }

  if (board.every(cell => cell !== null)) {
    statusEl.textContent = `It's a draw!`;
    draws++;
    updateScore();
    gameActive = false;
    setTimeout(init, 2000);
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusEl.textContent = `Next player: ${currentPlayer}`;

  if (gameActive && mode === 'computer' && currentPlayer === 'O') {
    disableBoard();
    setTimeout(() => {
      computerMove();
      enableBoard();

      if (checkWin(currentPlayer)) {
        statusEl.textContent = `Player ${currentPlayer} wins!`;
        updateScore(currentPlayer);
        gameActive = false;
        disableBoard();
        setTimeout(init, 2000);
        return;
      }

      if (board.every(cell => cell !== null)) {
        statusEl.textContent = `It's a draw!`;
        draws++;
        updateScore();
        gameActive = false;
        setTimeout(init, 2000);
        return;
      }

      currentPlayer = 'X';
      statusEl.textContent = `Next player: ${currentPlayer}`;
    }, 500);
  }
}

function makeMove(idx, player) {
  board[idx] = player;
  const sq = boardEl.querySelector(`.square[data-index='${idx}']`);
  if (sq) sq.textContent = player;
  sq.classList.add('disabled');
}

function checkWin(player) {
  return winningCombos.some(combo => {
    return combo.every(idx => board[idx] === player);
  });
}

function computerMove() {
  const emptyIndices = board
    .map((val, idx) => val === null ? idx : null)
    .filter(v => v !== null);
  if (emptyIndices.length === 0) return;

  const randomIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  makeMove(randomIdx, 'O');
}

function updateScore(winner) {
  if (winner === 'X') xWins++;
  else if (winner === 'O') oWins++;

  xWinsEl.textContent = xWins;
  oWinsEl.textContent = oWins;
  drawsEl.textContent = draws;
}

// Event listeners
boardEl.addEventListener('click', handleSquareClick);
resetBtn.addEventListener('click', () => {
  xWins = 0;
  oWins = 0;
  draws = 0;
  updateScore();
  init();
});
modeRadios.forEach(radio => {
  radio.addEventListener('change', () => {
    init();
  });
});

init();
