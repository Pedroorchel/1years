// Função para criar coração caindo
function createHeart() {
    const container = document.getElementById('hearts-container');
    const heart = document.createElement('div');
    heart.className = 'heart';
    
    const hearts = ['❤️', '💖', '💗', '💓', '💞', '💘'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 1.8 + 2) + 'rem';
    heart.style.animationDuration = (Math.random() * 6 + 7) + 's';
    heart.style.opacity = Math.random() * 0.6 + 0.5;
    
    container.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 15000);
}

// Iniciar chuva de corações
function startHearts() {
    // Cria vários corações iniciais
    for (let i = 0; i < 25; i++) {
        setTimeout(createHeart, i * 80);
    }
    
    // Continua criando novos corações
    setInterval(() => {
        if (Math.random() > 0.25) createHeart();
    }, 180);
}

// Controle da música
let isPlaying = false;
const audio = document.getElementById('romantic-audio');
const musicBtn = document.getElementById('music-btn');
const musicIcon = document.getElementById('music-icon');
const musicText = document.getElementById('music-text');

musicBtn.addEventListener('click', () => {
    if (!isPlaying) {
        audio.play().catch(() => {
            alert('Permita a reprodução de áudio para ouvir a música ❤️');
        });
        musicIcon.textContent = '⏹️';
        musicText.textContent = 'Pausar música';
        isPlaying = true;
    } else {
        audio.pause();
        musicIcon.textContent = '🎵';
        musicText.textContent = 'Tocar nossa música';
        isPlaying = false;
    }
});

// Inicialização
window.onload = function() {
    startHearts();
    
    console.log('%c💕 Site de 1 ano pronto! Abra no celular e adicione à tela inicial para virar um app lindo!', 
                'color:#e11d48; font-size:16px; font-family:Dancing Script');
};