const target = document.getElementById('target');
const scoreDisplay = document.getElementById('score');
const timeDisplay = document.getElementById('time');
const startBtn = document.getElementById('start-btn');
const container = document.getElementById('game-container');

let score = 0;
let timeLeft = 10;
let timerInterval;
let moveInterval;

// 공의 위치와 크기를 랜덤하게 바꾸는 함수
function refreshTarget() {
    // 1. 랜덤 크기 (30px ~ 80px)
    const size = Math.floor(Math.random() * 51) + 30;
    target.style.width = size + 'px';
    target.style.height = size + 'px';

    // 2. 랜덤 위치 계산
    const maxX = container.clientWidth - size;
    const maxY = container.clientHeight - size;
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    target.style.left = randomX + 'px';
    target.style.top = randomY + 'px';
}

function startGame() {
    // 초기화
    score = 0;
    timeLeft = 10;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;
    
    startBtn.disabled = true;
    target.style.display = 'block';

    refreshTarget();

    // 1초마다 남은 시간 감소
    timerInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;
        if (timeLeft <= 0) endGame();
    }, 1000);

    // 0.8초마다 공이 자동으로 도망감
    moveInterval = setInterval(refreshTarget, 800);
}

function endGame() {
    clearInterval(timerInterval);
    clearInterval(moveInterval);
    target.style.display = 'none';
    startBtn.disabled = false;
    alert(`게임 종료! 최종 점수: ${score}점`);
}

// 공을 클릭했을 때
target.addEventListener('mousedown', (e) => {
    // 점수 증가
    score++;
    scoreDisplay.textContent = score;

    // 즉시 도망가기 위해 타이머 재설정
    clearInterval(moveInterval);
    refreshTarget();
    moveInterval = setInterval(refreshTarget, 800);
});

startBtn.addEventListener('click', startGame);