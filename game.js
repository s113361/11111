document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const startButton = document.getElementById('start-button');
    const gameContainer = document.getElementById('game-container');
    const playerDiv = document.getElementById('player');
    const track = document.getElementById('track');
    const scoreboard = document.getElementById('scoreboard');
    const scoreElement = document.getElementById('score');

    let score = 0;
    const keys = { ArrowLeft: false, ArrowRight: false, Shift: false };
    let animationFrameId;

    let player = {
        x: (window.innerWidth / 2) - 25,
        y: window.innerHeight - 150,
        speed: 5
    };

    let trackScrollPosition = 0;
    const scenery = [];
    let scenerySpawnTimer = 0;
    const obstacles = [];
    let obstacleSpawnTimer = 0;
    let gameOver = false;

    startButton.addEventListener('click', () => {
        startScreen.style.display = 'none';
        gameContainer.style.display = 'block';
        startGame();
    });

    function startGame() {
        playerDiv.style.left = player.x + 'px';
        playerDiv.style.top = player.y + 'px';

        window.addEventListener('keydown', (e) => { if (e.key in keys) keys[e.key] = true; });
        window.addEventListener('keyup', (e) => { if (e.key in keys) keys[e.key] = false; });

        gameLoop();
    }

    function gameLoop() {
        trackScrollPosition += player.speed;
        track.style.backgroundPositionY = trackScrollPosition + 'px';

        if (keys.ArrowLeft) player.x -= player.speed;
        if (keys.ArrowRight) player.x += player.speed;

        const trackRect = track.getBoundingClientRect();
        if (player.x < trackRect.left) player.x = trackRect.left;
        if (player.x > trackRect.right - playerDiv.offsetWidth) player.x = trackRect.right - playerDiv.offsetWidth;

        playerDiv.style.left = player.x + 'px';

        scenerySpawnTimer++;
        if (scenerySpawnTimer > 50) {
            scenerySpawnTimer = 0;
            const star = document.createElement('div');
            star.className = 'scenery-star';
            star.innerText = '⭐';
            const spawnSide = Math.random() < 0.5 ? 'left' : 'right';
            const x = spawnSide === 'left' ? trackRect.left - 50 : trackRect.right + 20;
            const y = -50;
            star.style.left = x + 'px';
            star.style.top = y + 'px';
            gameContainer.appendChild(star);
            scenery.push({ element: star, y: y });
        }

        for (let i = scenery.length - 1; i >= 0; i--) {
            const item = scenery[i];
            item.y += player.speed;
            item.element.style.top = item.y + 'px';
            if (item.y > window.innerHeight) {
                item.element.remove();
                scenery.splice(i, 1);
            }
        }
        
        score++;
        scoreElement.textContent = score;

        animationFrameId = requestAnimationFrame(gameLoop);
    }
});