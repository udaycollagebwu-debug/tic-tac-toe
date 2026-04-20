let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let gameActive = true;
let scores = { X: 0, O: 0, draw: 0 };
let timerInterval = null;
let nextStarter = 'O';

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Sound functions using Web Audio API
function playSound(frequency, duration) {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = frequency;
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration);
}

function playMoveSound() {
    playSound(400, 0.1);
}

function playWinSound() {
    playSound(523, 0.15);
    setTimeout(() => playSound(659, 0.15), 150);
    setTimeout(() => playSound(784, 0.3), 300);
}

function playDrawSound() {
    playSound(440, 0.1);
    setTimeout(() => playSound(440, 0.1), 150);
    setTimeout(() => playSound(440, 0.2), 300);
}

function makeMove(index) {
    if (board[index] !== '' || !gameActive) return;

    board[index] = currentPlayer;
    playMoveSound();
    updateBoard();
    checkWinner();

    if (gameActive) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        updateCurrentPlayer();
    }
}

function updateBoard() {
    const cells = document.querySelectorAll('.cell');
    cells.forEach((cell, index) => {
        cell.textContent = board[index];
        cell.className = 'cell';
        if (board[index] === 'X') cell.classList.add('x');
        if (board[index] === 'O') cell.classList.add('o');
    });
}

function checkWinner() {
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            gameActive = false;
            scores[currentPlayer]++;
            updateScores();
            document.getElementById('game-status').textContent = `🎉 Player ${currentPlayer} Wins!`;
            document.getElementById('game-status').className = 'game-status status-winner';
            document.querySelector('.container').classList.add('glow');
            playWinSound();
            showTimer();
            return;
        }
    }

    if (!board.includes('')) {
        gameActive = false;
        scores.draw++;
        updateScores();
        document.getElementById('game-status').textContent = "🤝 It's a Draw!";
        document.getElementById('game-status').className = 'game-status status-draw';
        playDrawSound();
        showTimer();
        return;
    }

    document.getElementById('game-status').textContent = 'Game in progress';
    document.getElementById('game-status').className = 'game-status status-active';
}

function updateCurrentPlayer() {
    document.getElementById('current-player').textContent = currentPlayer;
}

function updateScores() {
    document.getElementById('score-x').textContent = scores.X;
    document.getElementById('score-o').textContent = scores.O;
    document.getElementById('score-draw').textContent = scores.draw;
}

function showTimer() {
    // Clear any existing timer
    if (timerInterval) {
        clearInterval(timerInterval);
    }
    
    let timeLeft = 3;
    const timerElement = document.getElementById('timer');
    timerElement.classList.add('show');
    timerElement.textContent = `Next round in ${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft--;
        if (timeLeft > 0) {
            timerElement.textContent = `Next round in ${timeLeft}s`;
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            timerElement.classList.remove('show');
            autoResetGame();
        }
    }, 1000);
}

function autoResetGame() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = nextStarter;
    nextStarter = nextStarter === 'X' ? 'O' : 'X';
    gameActive = true;
    updateBoard();
    updateCurrentPlayer();
    document.getElementById('game-status').textContent = 'Game in progress';
    document.getElementById('game-status').className = 'game-status status-active';
    document.querySelector('.container').classList.remove('glow');
}

function resetGame() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    nextStarter = 'O';
    gameActive = true;
    scores = { X: 0, O: 0, draw: 0 };
    updateBoard();
    updateCurrentPlayer();
    updateScores();
    document.getElementById('game-status').textContent = 'Game in progress';
    document.getElementById('game-status').className = 'game-status status-active';
    document.querySelector('.container').classList.remove('glow');
    const timerElement = document.getElementById('timer');
    timerElement.classList.remove('show');
}

function refreshBoard() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = nextStarter;
    nextStarter = nextStarter === 'X' ? 'O' : 'X';
    gameActive = true;
    updateBoard();
    updateCurrentPlayer();
    document.getElementById('game-status').textContent = 'Game in progress';
    document.getElementById('game-status').className = 'game-status status-active';
    document.querySelector('.container').classList.remove('glow');
    const timerElement = document.getElementById('timer');
    timerElement.classList.remove('show');
}

// Initialize the game
updateCurrentPlayer();
