document.addEventListener('DOMContentLoaded', () => {
    // Generate background floating elements
    const container = document.getElementById('floatingElements');
    const items = ['🌼', '💛', '✨', '🎈', '⭐', '🧸'];
    const numItems = 25;
    
    for (let i = 0; i < numItems; i++) {
        const element = document.createElement('div');
        element.classList.add('floating-item');
        element.textContent = items[Math.floor(Math.random() * items.length)];
        
        // Random position, size, and animation variables
        const left = Math.random() * 100;
        const size = Math.random() * 15 + 15; // 15px to 30px
        const delay = Math.random() * 20; // Spread out arrival
        const duration = Math.random() * 15 + 10; // 10s to 25s for slow elegant floating
        const opacity = Math.random() * 0.4 + 0.3; // 0.3 to 0.7 opacity
        const drift = Math.random() * 100 - 50; // Drift left/right by up to 50px
        const rotate = Math.random() * 360 + 180; // Spin as it floats
        
        element.style.left = `${left}%`;
        element.style.setProperty('--item-size', `${size}px`);
        element.style.setProperty('--item-opacity', `${opacity}`);
        element.style.setProperty('--item-drift', `${drift}px`);
        element.style.setProperty('--item-rotate', `${rotate}deg`);
        element.style.animationDelay = `${delay}s`;
        element.style.animationDuration = `${duration}s`;
        
        container.appendChild(element);
    }

    // Gift Button Interaction
    const giftBtn = document.getElementById('giftBtn');
    const backBtn = document.getElementById('backBtn');
    const mainContainer = document.querySelector('.container');

    function fireConfetti() {
        const duration = 3000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#ffc857', '#ffdd67', '#f4a261', '#ffffff']
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#ffc857', '#ffdd67', '#f4a261', '#ffffff']
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }

    giftBtn.addEventListener('click', () => {
        mainContainer.classList.add('flipped');
        setTimeout(() => {
            fireConfetti();
        }, 300); // Fire confetti slightly after flip starts
    });

    backBtn.addEventListener('click', () => {
        mainContainer.classList.remove('flipped');
    });
});
