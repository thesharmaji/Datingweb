// Application State
class DatingApp {
    constructor() {
        this.currentScreen = 'welcome';
        this.selectedLocation = null;
        this.selectedAddress = null;
        this.noButtonPressed = false;
        this.whatsappNumber = '919153541079'; // Your WhatsApp number

        this.init();
    }

    init() {
        this.bindEvents();
        this.startHeartAnimation();
        console.log('🌈 Cute Dating App Initialized! 💕');
    }

    bindEvents() {
        // Welcome Screen
        const startBtn = document.getElementById('start-btn');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.goToDecision());
        }

        // Decision Screen
        const yesBtn = document.getElementById('yes-btn');
        const noBtn = document.getElementById('no-btn');

        if (yesBtn) {
            yesBtn.addEventListener('click', () => this.handleYesClick());
        }

        if (noBtn) {
            noBtn.addEventListener('click', () => this.handleNoClick());
        }

        // Location Cards
        const locationCards = document.querySelectorAll('.location-card');
        locationCards.forEach(card => {
            card.addEventListener('click', () => this.selectLocation(card));
        });

        // Confirmation Screen
        const confirmBtn = document.getElementById('confirm-btn');
        const backBtn = document.getElementById('back-btn');

        if (confirmBtn) {
            confirmBtn.addEventListener('click', () => this.confirmDate());
        }

        if (backBtn) {
            backBtn.addEventListener('click', () => this.goToLocations());
        }
    }

    // Screen Navigation
    switchScreen(from, to) {
        const fromScreen = document.getElementById(`${from}-screen`);
        const toScreen = document.getElementById(`${to}-screen`);

        if (fromScreen) {
            fromScreen.classList.remove('active');
        }

        setTimeout(() => {
            if (toScreen) {
                toScreen.classList.add('active');
                this.currentScreen = to;
            }
        }, 300);
    }

    goToDecision() {
        this.vibrateDevice();
        this.playButtonSound();
        this.switchScreen('welcome', 'decision');
    }

    goToLocations() {
        this.vibrateDevice();
        this.showConfetti();
        this.switchScreen(this.currentScreen, 'location');
    }

    goToConfirmation() {
        this.vibrateDevice();
        this.switchScreen('location', 'confirmation');
        this.updateConfirmationScreen();
    }

    // Decision Screen Logic
    handleYesClick() {
        this.vibrateDevice();
        this.playButtonSound();

        // Happy teddy animation
        const teddy = document.getElementById('decision-teddy');
        if (teddy) {
            teddy.classList.add('excited');
        }

        setTimeout(() => {
            this.goToLocations();
        }, 1000);
    }

    handleNoClick() {
        this.vibrateDevice();

        if (!this.noButtonPressed) {
            this.noButtonPressed = true;
            this.makeAngryTeddy();
            this.convertNoToYes();
        }
    }

    makeAngryTeddy() {
        const teddy = document.getElementById('decision-teddy');
        const knife = document.getElementById('knife');
        const questionText = document.getElementById('question-text');
        const teddyMouth = document.getElementById('teddy-mouth');
        const leftArm = document.getElementById('arm-left');

        // Make teddy angry
        if (teddy) {
            teddy.classList.add('angry');
        }

        // Show knife
        if (knife) {
            knife.classList.add('show');
        }

        // Change text
        if (questionText) {
            questionText.innerHTML = 'You HAVE to click YES! 😤💕';
            questionText.style.color = '#FF69B4';
            questionText.style.animation = 'pulse 0.5s infinite';
        }

        // Angry mouth
        if (teddyMouth) {
            teddyMouth.classList.add('angry');
        }

        // Threatening arm animation
        if (leftArm) {
            leftArm.style.animation = 'threatenLeft 0.5s ease-in-out forwards';
        }
    }

    convertNoToYes() {
        const noBtn = document.getElementById('no-btn');

        if (noBtn) {
            // Add converting animation
            noBtn.classList.add('converting');

            setTimeout(() => {
                // Change text and style
                noBtn.innerHTML = '<span>YES 💕</span><div class="btn-sparkle"></div>';
                noBtn.classList.remove('no-btn', 'converting');
                noBtn.classList.add('yes-btn');

                // Update question text
                const questionText = document.getElementById('question-text');
                if (questionText) {
                    questionText.innerHTML = "That's better! Now pick YES! 🥰";
                    questionText.style.color = '#FFFFFF';
                }

                // Rebind click event
                noBtn.removeEventListener('click', () => this.handleNoClick());
                noBtn.addEventListener('click', () => this.handleYesClick());

            }, 2000);
        }
    }

    // Location Selection
    selectLocation(card) {
        this.vibrateDevice();
        this.playButtonSound();

        // Remove previous selection
        document.querySelectorAll('.location-card').forEach(c => {
            c.classList.remove('selected');
        });

        // Select current card
        card.classList.add('selected');

        // Store selection data
        this.selectedLocation = card.getAttribute('data-location');
        this.selectedAddress = card.getAttribute('data-address');

        // Add selection animation
        card.style.animation = 'pulse 0.5s ease-in-out';

        setTimeout(() => {
            this.goToConfirmation();
        }, 800);
    }

    updateConfirmationScreen() {
        const selectedIcon = document.getElementById('selected-icon');
        const selectedName = document.getElementById('selected-name');
        const selectedAddress = document.getElementById('selected-address');

        // Get the icon from the selected location card
        const selectedCard = document.querySelector('.location-card.selected');
        let icon = '📍';

        if (selectedCard) {
            const iconElement = selectedCard.querySelector('.location-icon');
            if (iconElement) {
                icon = iconElement.textContent;
            }
        }

        if (selectedIcon) selectedIcon.textContent = icon;
        if (selectedName) selectedName.textContent = this.selectedLocation;
        if (selectedAddress) selectedAddress.textContent = this.selectedAddress;

        // Excited teddy animation
        const smallTeddy = document.querySelector('.small-teddy');
        if (smallTeddy) {
            smallTeddy.classList.add('excited');
        }
    }

    // WhatsApp Integration
    confirmDate() {
        this.vibrateDevice();
        this.showConfetti();

        // Create WhatsApp message
        const message = this.createWhatsAppMessage();
        const whatsappURL = this.generateWhatsAppURL(message);

        // Add loading state
        const confirmBtn = document.getElementById('confirm-btn');
        if (confirmBtn) {
            confirmBtn.classList.add('loading');
            confirmBtn.innerHTML = '<span>Opening WhatsApp... 💕</span>';
        }

        // Delay for effect, then redirect
        setTimeout(() => {
            this.redirectToWhatsApp(whatsappURL);
        }, 1500);
    }

    createWhatsAppMessage() {
        const messages = [
            `Hi! 💕 I want to go on a cute date with you! 🥰`,
            ``,
            `📍 Location: ${this.selectedLocation}`,
            `🗺️ Address: ${this.selectedAddress}`,
            ``,
            `When are you free? Can't wait to see you! 💖✨`
        ];

        return messages.join('\n');
    }

    generateWhatsAppURL(message) {
        const encodedMessage = encodeURIComponent(message);
        return `https://wa.me/${this.whatsappNumber}?text=${encodedMessage}`;
    }

    redirectToWhatsApp(url) {
        try {
            // Try to open in new tab/window
            const newWindow = window.open(url, '_blank');

            // Fallback if popup blocked
            if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
                window.location.href = url;
            }

            console.log('🚀 Redirecting to WhatsApp!');

        } catch (error) {
            console.error('Error opening WhatsApp:', error);
            // Ultimate fallback
            window.location.href = url;
        }
    }

    // Animation Effects
    showConfetti() {
        const confetti = document.getElementById('confetti');
        if (confetti) {
            confetti.classList.remove('hidden');
            confetti.classList.add('show');

            // Create more confetti pieces dynamically
            this.createDynamicConfetti();

            setTimeout(() => {
                confetti.classList.remove('show');
                confetti.classList.add('hidden');
            }, 3000);
        }
    }

    createDynamicConfetti() {
        const confettiContainer = document.getElementById('confetti');
        const colors = ['#FF69B4', '#8A2BE2', '#FFFFFF', '#E6E6FA', '#C21E56'];

        for (let i = 0; i < 30; i++) {
            const piece = document.createElement('div');
            piece.className = 'confetti-piece';
            piece.style.left = Math.random() * 100 + '%';
            piece.style.background = colors[Math.floor(Math.random() * colors.length)];
            piece.style.animationDelay = Math.random() * 2 + 's';
            piece.style.animationDuration = (Math.random() * 2 + 2) + 's';

            confettiContainer.appendChild(piece);

            // Remove piece after animation
            setTimeout(() => {
                if (piece.parentNode) {
                    piece.parentNode.removeChild(piece);
                }
            }, 4000);
        }
    }

    startHeartAnimation() {
        const heartsContainer = document.querySelector('.hearts-container');
        const heartEmojis = ['💕', '💖', '💗', '💘', '💝', '💞'];

        setInterval(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 2 + 3) + 's';
            heart.style.fontSize = (Math.random() * 10 + 15) + 'px';

            heartsContainer.appendChild(heart);

            // Remove heart after animation
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 5000);
        }, 2000);
    }

    // Device Interaction
    vibrateDevice() {
        if (navigator.vibrate) {
            navigator.vibrate([100, 30, 100]);
        }
    }

    playButtonSound() {
        // Create a subtle click sound using Web Audio API
        try {
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, audioContext.currentTime + 0.1);

            gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);

            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.1);
        } catch (error) {
            // Silently fail if Web Audio is not supported
            console.log('Audio not supported');
        }
    }
}

// Touch gesture enhancements
document.addEventListener('touchstart', function(e) {
    if (e.target.classList.contains('cute-btn') || e.target.classList.contains('location-card')) {
        e.target.style.transform = 'scale(0.95)';
    }
}, { passive: true });

document.addEventListener('touchend', function(e) {
    if (e.target.classList.contains('cute-btn') || e.target.classList.contains('location-card')) {
        setTimeout(() => {
            e.target.style.transform = '';
        }, 100);
    }
}, { passive: true });

// Prevent zoom on double tap
let lastTouchEnd = 0;
document.addEventListener('touchend', function (event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.datingApp = new DatingApp();
});

// Handle visibility change to pause/resume animations
document.addEventListener('visibilitychange', function() {
    const bears = document.querySelectorAll('.teddy-bear');
    if (document.hidden) {
        bears.forEach(bear => bear.style.animationPlayState = 'paused');
    } else {
        bears.forEach(bear => bear.style.animationPlayState = 'running');
    }
});

// Service Worker registration for PWA capabilities (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Register service worker for offline capabilities
        // This would require a separate service-worker.js file
        console.log('💡 PWA capabilities available');
    });
}

// Error handling for production
window.addEventListener('error', function(e) {
    console.error('💔 App Error:', e.error);
    // Could send error reports to a logging service in production
});

// Export for testing purposes
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DatingApp;
}