// Game State
let gameActive = false;
let score = 0;
let lives = 3;
let canvas, ctx;
let player, bullets, enemies;
let keys = {};
let animationId;

// Player Object
class Player {
    constructor() {
        this.width = 40;
        this.height = 40;
        this.x = 400;
        this.y = 500;
        this.speed = 5;
        this.color = '#52B043';
    }

    draw() {
        // Draw ship body
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        
        // Ship shape
        ctx.beginPath();
        ctx.moveTo(this.x + this.width / 2, this.y);
        ctx.lineTo(this.x, this.y + this.height);
        ctx.lineTo(this.x + this.width / 2, this.y + this.height - 10);
        ctx.lineTo(this.x + this.width, this.y + this.height);
        ctx.closePath();
        ctx.fill();
        
        // Cockpit
        ctx.fillStyle = '#0078D4';
        ctx.beginPath();
        ctx.arc(this.x + this.width / 2, this.y + 15, 8, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.shadowBlur = 0;
    }

    move() {
        if (keys['ArrowLeft'] && this.x > 0) {
            this.x -= this.speed;
        }
        if (keys['ArrowRight'] && this.x < canvas.width - this.width) {
            this.x += this.speed;
        }
        if (keys['ArrowUp'] && this.y > 0) {
            this.y -= this.speed;
        }
        if (keys['ArrowDown'] && this.y < canvas.height - this.height) {
            this.y += this.speed;
        }
    }
}

// Bullet Object
class Bullet {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 4;
        this.height = 15;
        this.speed = 7;
        this.color = '#52B043';
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.shadowBlur = 0;
    }

    update() {
        this.y -= this.speed;
    }
}

// Enemy Object
class Enemy {
    constructor() {
        this.width = 35;
        this.height = 35;
        this.x = Math.random() * (canvas.width - this.width);
        this.y = -this.height;
        this.speed = 2 + Math.random() * 2;
        this.color = '#FF6B35';
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        
        // Enemy ship
        ctx.beginPath();
        ctx.moveTo(this.x + this.width / 2, this.y + this.height);
        ctx.lineTo(this.x, this.y);
        ctx.lineTo(this.x + this.width / 2, this.y + 10);
        ctx.lineTo(this.x + this.width, this.y);
        ctx.closePath();
        ctx.fill();
        
        ctx.shadowBlur = 0;
    }

    update() {
        this.y += this.speed;
    }
}

// Particle Effect
class Particle {
    constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1;
        this.speedX = (Math.random() - 0.5) * 4;
        this.speedY = (Math.random() - 0.5) * 4;
        this.color = color;
        this.life = 1;
    }

    draw() {
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.life;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.life -= 0.02;
    }
}

let particles = [];

// GitHub Repository Links (CHANGE THESE TO YOUR ACTUAL GITHUB LINKS)
const GITHUB_LINKS = {
    'space-shooter': 'https://github.com/yourusername/space-shooter/releases/latest',
    'racing': 'https://github.com/yourusername/turbo-racing/releases/latest',
    'adventure': 'https://github.com/yourusername/epic-quest/releases/latest',
    'puzzle': 'https://github.com/yourusername/mind-bender/releases/latest'
};

// External game URL (CHANGE THIS TO THE ACTUAL GAME URL)
const GAME_URL = 'https://www.crazygames.com/embed/space-blaze-2';
// Alternative free game sites you can use:
// 'https://www.crazygames.com/embed/space-blaze-2'
// 'https://html5.gamedistribution.com/c3d29e6b26fe4c1ab1ef83a7c3f3ecf6/'
// Or use any other HTML5 game URL you prefer

// Game Functions
function openGame() {
    const modal = document.getElementById('gameModal');
    const iframe = document.getElementById('gameFrame');
    
    // Set the game URL
    iframe.src = GAME_URL;
    
    modal.classList.add('active');
    gameActive = true;
}

function closeGame() {
    const modal = document.getElementById('gameModal');
    const iframe = document.getElementById('gameFrame');
    
    // Stop the game by clearing the iframe
    iframe.src = '';
    
    modal.classList.remove('active');
    gameActive = false;
}

// Download game from GitHub
function downloadGame(gameType) {
    const link = GITHUB_LINKS[gameType];
    
    if (link) {
        // Show notification
        showNotification(`A abrir página de download do GitHub...`);
        
        // Open GitHub releases page in new tab
        setTimeout(() => {
            window.open(link, '_blank');
        }, 500);
    } else {
        showNotification(`Link de download não disponível`);
    }
}

function gameLoop() {
    if (!gameActive) return;
    
    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw stars background
    drawStars();
    
    // Update and draw player
    player.move();
    player.draw();
    
    // Update and draw bullets
    bullets.forEach((bullet, index) => {
        bullet.update();
        bullet.draw();
        
        // Remove off-screen bullets
        if (bullet.y < 0) {
            bullets.splice(index, 1);
        }
    });
    
    // Update and draw enemies
    enemies.forEach((enemy, enemyIndex) => {
        enemy.update();
        enemy.draw();
        
        // Check collision with bullets
        bullets.forEach((bullet, bulletIndex) => {
            if (checkCollision(bullet, enemy)) {
                // Create explosion particles
                createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, '#FF6B35');
                
                enemies.splice(enemyIndex, 1);
                bullets.splice(bulletIndex, 1);
                score += 10;
                updateUI();
            }
        });
        
        // Check collision with player
        if (checkCollision(player, enemy)) {
            createExplosion(enemy.x + enemy.width / 2, enemy.y + enemy.height / 2, '#FF6B35');
            enemies.splice(enemyIndex, 1);
            lives--;
            updateUI();
            
            if (lives <= 0) {
                gameOver();
            }
        }
        
        // Remove off-screen enemies
        if (enemy.y > canvas.height) {
            enemies.splice(enemyIndex, 1);
        }
    });
    
    // Update and draw particles
    particles.forEach((particle, index) => {
        particle.update();
        particle.draw();
        
        if (particle.life <= 0) {
            particles.splice(index, 1);
        }
    });
    
    animationId = requestAnimationFrame(gameLoop);
}

function drawStars() {
    ctx.fillStyle = '#FFF';
    for (let i = 0; i < 50; i++) {
        const x = (i * 137.5) % canvas.width;
        const y = (i * 211.3 + Date.now() * 0.02) % canvas.height;
        const size = Math.random() * 1.5;
        ctx.globalAlpha = Math.random();
        ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;
}

function checkCollision(obj1, obj2) {
    return obj1.x < obj2.x + obj2.width &&
           obj1.x + obj1.width > obj2.x &&
           obj1.y < obj2.y + obj2.height &&
           obj1.y + obj1.height > obj2.y;
}

function createExplosion(x, y, color) {
    for (let i = 0; i < 15; i++) {
        particles.push(new Particle(x, y, color));
    }
}

function shoot() {
    if (gameActive) {
        bullets.push(new Bullet(player.x + player.width / 2 - 2, player.y));
        
        // Sound effect simulation with particle
        createExplosion(player.x + player.width / 2, player.y, '#52B043');
    }
}

function gameOver() {
    gameActive = false;
    
    // Draw game over screen
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = '#FF6B35';
    ctx.font = 'bold 48px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('GAME OVER', canvas.width / 2, canvas.height / 2 - 40);
    
    ctx.fillStyle = '#FFF';
    ctx.font = '24px Inter';
    ctx.fillText(`Pontuação Final: ${score}`, canvas.width / 2, canvas.height / 2 + 20);
    
    ctx.font = '18px Inter';
    ctx.fillStyle = '#52B043';
    ctx.fillText('Pressiona ESC para sair', canvas.width / 2, canvas.height / 2 + 60);
    
    setTimeout(() => {
        if (confirm(`Game Over! Pontuação: ${score}\n\nJogar novamente?`)) {
            initGame();
        } else {
            closeGame();
        }
    }, 500);
}

function updateUI() {
    document.getElementById('score').textContent = score;
    document.getElementById('lives').textContent = lives;
}

// Event Listeners
document.addEventListener('keydown', (e) => {
    keys[e.key] = true;
    
    if (e.key === ' ' && gameActive) {
        e.preventDefault();
        shoot();
    }
    
    if (e.key === 'Escape') {
        closeGame();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key] = false;
});

// Version navigation functionality
document.querySelectorAll('.version-tag').forEach(tag => {
    tag.addEventListener('click', function(e) {
        e.stopPropagation();
        
        // Get parent card
        const card = this.closest('.game-card');
        const versions = card.querySelectorAll('.version-tag');
        
        // Remove active class from all versions in this card
        versions.forEach(v => v.classList.remove('active'));
        
        // Add active class to clicked version
        this.classList.add('active');
        
        // Show notification (in a real app, this would load different version)
        showNotification(`Selecionada versão ${this.textContent}`);
    });
});

function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #107C10 0%, #52B043 100%);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll for navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#home') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
        
        // Update active class
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});
