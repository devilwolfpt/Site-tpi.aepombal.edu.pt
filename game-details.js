// Game Database with Details
const GAMES_DATABASE = {
    'space-shooter': {
        title: 'Hard Jump',
        logo: 'assets/pngegg.png',
        rating: 4.6,
        reviews: 1823,
        downloads: '18.2K',
        size: '28 MB',
        releaseDate: '2024',
        description: 'Hard Jump é um jogo clássico e divertido de plataformas onde a precisão e o timing são essenciais. Salta através de obstáculos desafiantes, evita armadilhas mortais e testa os teus reflexos em níveis progressivamente mais difíceis. Simples de aprender, difícil de dominar - um verdadeiro teste de habilidade!',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        screenshots: [
            'assets/Captura de ecrã 2025-11-30 175247.png',
            'assets/transferir.webp',
            'assets/pngegg.png'
        ],
        versions: [
            { number: 'v1.0', date: '15/01/2024', type: 'stable' },
            { number: 'v2.0', date: '20/06/2024', type: 'latest' }
        ],
        playable: true,
        gameUrl: 'https://www.crazygames.com/embed/space-blaze-2',
        downloadUrl: 'https://github.com/yourusername/hard-jump/releases/latest'
    },
    'racing': {
        title: 'Road Paradise',
        logo: 'assets/Captura de ecrã 2025-12-03 082651.png',
        rating: 4.8,
        reviews: 2941,
        downloads: '32.5K',
        size: '65 MB',
        releaseDate: '2023',
        description: 'Road Paradise é um jogo de corrida infinita onde conduzes a alta velocidade por estradas cheias de obstáculos. Desvia de barreiras, cones e perigos inesperados enquanto tentas alcançar a maior pontuação possível. Velocidade, reflexos e precisão são essenciais para chegares ao verdadeiro paraíso da estrada.',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        screenshots: [
            'assets/Captura de ecrã 2025-12-03 082651.png',
            'assets/wmremove-transformed.jpeg',
            'assets/logo1.jpg'
        ],
        versions: [
            { number: 'v1.0', date: '10/05/2023', type: 'latest' }
        ],
        playable: false,
        downloadUrl: 'https://github.com/yourusername/road-paradise/releases/latest'
    },
    'adventure': {
        title: 'Fear Behind the Door',
        logo: 'assets/Design sem nome.png',
        rating: 4.9,
        reviews: 3567,
        downloads: '41.8K',
        size: '145 MB',
        releaseDate: '2023',
        description: 'Quando os espelhos quebram, Alice cai em uma dimensão distorcida onde nada é o que parece. Puzzles intrigantes, personagens icônicos e decisões perigosas guiam sua jornada através de um mundo de mistério e suspense. O relógio do Coelho não para — e você também não pode. Uma experiência de horror psicológico e puzzles inesquecível.',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        screenshots: [
            'assets/Captura de ecrã 2025-12-02 085700.png',
            'assets/Design sem nome.png',
            'assets/logo.png'
        ],
        versions: [
            { number: 'v1.0', date: '15/03/2023', type: 'latest' }
        ],
        playable: false,
        downloadUrl: 'https://github.com/yourusername/fear-behind-door/releases/latest'
    },
    'puzzle': {
        title: 'Space Run',
        logo: 'assets/Gemini_Generated_Image_1ixyss1ixyss1ixy.jpg',
        rating: 4.7,
        reviews: 2134,
        downloads: '25.6K',
        size: '42 MB',
        releaseDate: '2024',
        description: 'Space Run é um shooter espacial frenético de sobrevivência. Pilote uma nave contra ondas infinitas de inimigos alienígenas, jogue em modos desafiantes como 1v1 e Boss Run, e use moedas conquistadas para melhorar sua nave com upgrades de dano, vida e escudo. Ação rápida, estratégia de upgrades e adrenalina pura!',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
        screenshots: [
            'assets/Gemini_Generated_Image_1ixyss1ixyss1ixy.jpg',
            'assets/transferir.webp',
            'assets/logo1.jpg'
        ],
        versions: [
            { number: 'v1.0', date: '05/02/2024', type: 'stable' },
            { number: 'v1.3', date: '18/09/2024', type: 'latest' }
        ],
        playable: false,
        downloadUrl: 'https://github.com/yourusername/space-run/releases/latest'
    }
};

// Current game being viewed
let currentGame = null;

// Open game details
function openGameDetails(gameId) {
    const game = GAMES_DATABASE[gameId];
    if (!game) return;
    
    currentGame = gameId;
    const modal = document.getElementById('gameDetailsModal');
    
    // Set title and logo
    document.getElementById('detailsGameTitle').textContent = game.title;
    document.getElementById('detailsLogo').src = game.logo;
    
    // Set rating
    const stars = generateStars(game.rating);
    document.getElementById('detailsStars').innerHTML = stars;
    document.getElementById('detailsRating').textContent = `${game.rating}/5`;
    document.querySelector('.reviews-count').textContent = `(${game.reviews.toLocaleString()} avaliações)`;
    
    // Set stats
    document.getElementById('detailsDownloads').textContent = game.downloads;
    document.getElementById('detailsSize').textContent = game.size;
    document.getElementById('detailsDate').textContent = game.releaseDate;
    
    // Set description
    document.getElementById('detailsDescription').textContent = game.description;
    
    // Set video
    document.getElementById('detailsVideo').src = game.videoUrl;
    
    // Set screenshots
    const screenshotsContainer = document.getElementById('detailsScreenshots');
    screenshotsContainer.innerHTML = '';
    game.screenshots.forEach(screenshot => {
        const div = document.createElement('div');
        div.className = 'screenshot-item';
        div.innerHTML = `<img src="${screenshot}" alt="Screenshot">`;
        screenshotsContainer.appendChild(div);
    });
    
    // Set versions
    const versionsContainer = document.getElementById('detailsVersions');
    versionsContainer.innerHTML = '';
    game.versions.forEach(version => {
        const div = document.createElement('div');
        div.className = 'version-item';
        div.innerHTML = `
            <div class="version-info">
                <div class="version-number">${version.number}</div>
                <div class="version-date">${version.date}</div>
            </div>
            <span class="version-badge ${version.type}">${version.type === 'latest' ? 'Mais Recente' : 'Est ável'}</span>
        `;
        versionsContainer.appendChild(div);
    });
    
    // Configure buttons
    const playBtn = document.getElementById('detailsPlayBtn');
    const downloadBtn = document.getElementById('detailsDownloadBtn');
    
    if (game.playable) {
        playBtn.style.display = 'flex';
        downloadBtn.style.display = 'flex';
    } else {
        playBtn.style.display = 'none';
        downloadBtn.style.display = 'flex';
        downloadBtn.style.flex = '1';
    }
    
    // Show modal
    modal.classList.add('active');
    
    // Track view (increment downloads when shown)
    incrementDownloadCount(gameId);
}

// Generate star rating HTML
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars += '<span class="star filled">★</span>';
        } else if (i === fullStars && hasHalfStar) {
            stars += '<span class="star half">★</span>';
        } else {
            stars += '<span class="star empty">☆</span>';
        }
    }
    
    return stars;
}

// Close game details
function closeDetails() {
    const modal = document.getElementById('gameDetailsModal');
    modal.classList.remove('active');
    
    // Stop video
    document.getElementById('detailsVideo').src = '';
    currentGame = null;
}

// Open game from details page
function openGameFromDetails() {
    if (!currentGame) return;
    const game = GAMES_DATABASE[currentGame];
    
    if (game.playable && game.gameUrl) {
        closeDetails();
        const iframe = document.getElementById('gameFrame');
        iframe.src = game.gameUrl;
        document.getElementById('gameModal').classList.add('active');
    }
}

// Download from details page
function downloadFromDetails() {
    if (!currentGame) return;
    const game = GAMES_DATABASE[currentGame];
    
    if (game.downloadUrl) {
        showNotification('A abrir página de download...');
        setTimeout(() => {
            window.open(game.downloadUrl, '_blank');
        }, 500);
    }
}

// Increment download count (in real app, this would update database)
function incrementDownloadCount(gameId) {
    console.log(`Download count incremented for ${gameId}`);
}

// Navigate to game details page
function openGameDetails(gameId) {
    window.location.href = `game-details.html?game=${gameId}`;
}

// Add click listeners to all game cards
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.game-card').forEach(card => {
        card.addEventListener('click', (e) => {
            // Don't open if clicking on buttons/tags
            if (e.target.closest('.version-tag') || e.target.closest('.btn-play')) {
                return;
            }
            
            const gameId = card.dataset.game;
            openGameDetails(gameId);
        });
    });
});
