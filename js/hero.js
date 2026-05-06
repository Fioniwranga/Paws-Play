/**
 * Hero Interaction Logic
 * Handles: Eye tracking, Blinking, Breathing, and Particles
 */

class HeroAnimation {
    constructor() {
        this.container = document.querySelector('.pet-container');
        this.overlay = document.querySelector('.eyes-overlay');
        this.eyes = [];
        this.particles = [];
        
        // Eye positions (percentage based)
        // These need to be tuned based on the generated image
        this.petEyes = [
            { id: 'dog-l', x: 28.0, y: 18.5, size: 18, pupilSize: 10, furColor: '#C08D50' },
            { id: 'dog-r', x: 38.0, y: 18.5, size: 18, pupilSize: 10, furColor: '#C08D50' },
            { id: 'cat-l', x: 66.0, y: 45.5, size: 14, pupilSize: 8, furColor: '#D68940' },
            { id: 'cat-r', x: 73.0, y: 45.5, size: 14, pupilSize: 8, furColor: '#D68940' }
        ];

        this.init();
    }

    init() {
        this.createEyes();
        this.createParticles();
        this.addEventListeners();
        this.startBlinkCycle();
    }

    createEyes() {
        this.petEyes.forEach(config => {
            const eye = document.createElement('div');
            eye.className = 'eye';
            eye.id = config.id;
            eye.style.left = `${config.x}%`;
            eye.style.top = `${config.y}%`;
            eye.style.width = `${config.size}px`;
            eye.style.height = `${config.size}px`;

            const pupil = document.createElement('div');
            pupil.className = 'pupil';

            const eyelid = document.createElement('div');
            eyelid.className = 'eyelid';
            if (config.furColor) eyelid.style.backgroundColor = config.furColor;

            eye.appendChild(pupil);
            eye.appendChild(eyelid);
            this.overlay.appendChild(eye);
            
            this.eyes.push({ el: eye, pupil: pupil, config: config });
        });
    }

    addEventListeners() {
        window.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            
            this.eyes.forEach(eyeObj => {
                const rect = eyeObj.el.getBoundingClientRect();
                const eyeX = rect.left + rect.width / 2;
                const eyeY = rect.top + rect.height / 2;

                const angle = Math.atan2(clientY - eyeY, clientX - eyeX);
                const distance = Math.min(3, Math.hypot(clientX - eyeX, clientY - eyeY) / 30);

                const moveX = Math.cos(angle) * distance;
                const moveY = Math.sin(angle) * distance;

                eyeObj.pupil.style.transform = `translate(${moveX}px, ${moveY}px)`;
            });
        });
    }

    startBlinkCycle() {
        const blink = () => {
            this.eyes.forEach(eye => {
                eye.el.classList.add('blinking');
            });
            
            setTimeout(() => {
                this.eyes.forEach(eye => {
                    eye.el.classList.remove('blinking');
                });
                
                // Random interval between 2-6 seconds
                const nextBlink = 2000 + Math.random() * 4000;
                setTimeout(blink, nextBlink);
            }, 200);
        };
        
        setTimeout(blink, 3000);
    }

    createParticles() {
        const hero = document.querySelector('.hero');
        for (let i = 0; i < 20; i++) {
            const p = document.createElement('div');
            p.className = 'particle';
            const size = Math.random() * 10 + 5;
            p.style.width = `${size}px`;
            p.style.height = `${size}px`;
            p.style.left = `${Math.random() * 100}%`;
            p.style.top = `${Math.random() * 100}%`;
            p.style.opacity = Math.random() * 0.5;
            
            hero.appendChild(p);
            this.animateParticle(p);
        }
    }

    animateParticle(p) {
        const duration = 5000 + Math.random() * 5000;
        const xMove = (Math.random() - 0.5) * 200;
        const yMove = (Math.random() - 0.5) * 200;

        p.animate([
            { transform: 'translate(0, 0)', opacity: p.style.opacity },
            { transform: `translate(${xMove}px, ${yMove}px)`, opacity: 0 }
        ], {
            duration: duration,
            iterations: Infinity,
            direction: 'alternate',
            easing: 'ease-in-out'
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new HeroAnimation();
});
