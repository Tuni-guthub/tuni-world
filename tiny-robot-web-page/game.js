const robot = document.getElementById('robot-target');
const scoreBoard = document.getElementById('score-board');
const startBtn = document.getElementById('start-btn');
const container = document.getElementById('game-container');

let score = 0;
let gameActive = false;
let moveInterval;

function moveRobot() {
    const maxX = container.clientWidth - 50;
    const maxY = container.clientHeight - 50;
    
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);
    
    robot.style.left = randomX + 'px';
    robot.style.top = randomY + 'px';
}

function handleRobotClick(e) {
    if (!gameActive) return;
    
    score++;
    scoreBoard.textContent = 'Score: ' + score;
    moveRobot();
    
    // Small visual feedback
    robot.style.transform = 'scale(1.5)';
    setTimeout(() => {
        robot.style.transform = 'scale(1)';
    }, 100);
}

function startGame() {
    score = 0;
    gameActive = true;
    scoreBoard.textContent = 'Score: 0';
    startBtn.textContent = 'Reset Game';
    robot.style.display = 'block';
    
    moveRobot();
    
    if (moveInterval) clearInterval(moveInterval);
    moveInterval = setInterval(moveRobot, 1000);
}

robot.addEventListener('mousedown', handleRobotClick);
robot.addEventListener('touchstart', (e) => {
    e.preventDefault();
    handleRobotClick(e);
});

startBtn.addEventListener('click', startGame);