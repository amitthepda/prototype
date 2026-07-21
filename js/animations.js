// Animation utilities

class Particle {
    constructor(x, y, text, color = '#667eea') {
        this.x = x;
        this.y = y;
        this.text = text;
        this.color = color;
        this.create();
    }

    create() {
        const particle = document.createElement('div');
        particle.className = 'particle float-up';
        particle.textContent = this.text;
        particle.style.left = this.x + 'px';
        particle.style.top = this.y + 'px';
        particle.style.color = this.color;
        particle.style.fontSize = '2em';
        
        const container = document.getElementById('particleContainer');
        container.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1000);
    }
}

// Create multiple particles for celebration
function celebrateCorrectAnswer(x, y) {
    const emojis = ['✨', '⭐', '🎉', '🎊', '💫', '🌟'];
    for (let i = 0; i < 5; i++) {
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        const offsetX = (Math.random() - 0.5) * 100;
        const offsetY = (Math.random() - 0.5) * 100;
        new Particle(x + offsetX, y + offsetY, emoji, '#667eea');
    }
}

// Create particles for wrong answer
function createWrongAnswerEffect(x, y) {
    const emojis = ['❌', '😢', '🤔'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    new Particle(x, y, emoji, '#f44336');
}

// Confetti effect
function createConfetti() {
    const colors = ['#667eea', '#764ba2', '#f44336', '#4caf50', '#ffeb3b', '#ff9800'];
    const confettiContainer = document.getElementById('particleContainer');
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';
        
        confettiContainer.appendChild(confetti);
        
        const duration = 2 + Math.random() * 1;
        const distance = 300 + Math.random() * 200;
        const angle = (Math.random() * 60 - 30) * Math.PI / 180;
        
        confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${distance}px) translateX(${Math.tan(angle) * distance}px) rotate(360deg)`, opacity: 0 }
        ], {
            duration: duration * 1000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });
        
        setTimeout(() => confetti.remove(), duration * 1000);
    }
}

// Shake effect for wrong answer
function shakeScreen() {
    const container = document.querySelector('.game-container');
    container.style.animation = 'none';
    setTimeout(() => {
        container.style.animation = 'shake 0.5s ease-in-out';
    }, 10);
}

// Create floating text feedback
function showFeedback(text, color = '#4caf50', duration = 2000) {
    const feedback = document.createElement('div');
    feedback.style.position = 'fixed';
    feedback.style.top = '50%';
    feedback.style.left = '50%';
    feedback.style.transform = 'translate(-50%, -50%)';
    feedback.style.fontSize = '2em';
    feedback.style.fontWeight = 'bold';
    feedback.style.color = color;
    feedback.style.textShadow = '0 2px 10px rgba(0,0,0,0.2)';
    feedback.style.zIndex = '2000';
    feedback.style.pointerEvents = 'none';
    feedback.textContent = text;
    
    document.body.appendChild(feedback);
    
    feedback.animate([
        { opacity: 1, transform: 'translate(-50%, -50%) scale(0.5)' },
        { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
        { opacity: 0, transform: 'translate(-50%, -50%) scale(1)' }
    ], {
        duration,
        easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)'
    });
    
    setTimeout(() => feedback.remove(), duration);
}

// Pulse effect for score update
function pulseScore() {
    const scoreElement = document.getElementById('score');
    scoreElement.style.animation = 'none';
    setTimeout(() => {
        scoreElement.style.animation = 'bounce 0.5s ease-in-out';
    }, 10);
}