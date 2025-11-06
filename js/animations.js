// ==================== SISTEMA DE ANIMACIONES ====================

/**
 * Intersection Observer para animaciones al scroll
 */
class ScrollAnimationManager {
    constructor(options = {}) {
        this.options = {
            threshold: options.threshold || 0.1,
            rootMargin: options.rootMargin || '0px'
        };
        this.init();
    }

    init() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animate(entry.target);
                    this.observer.unobserve(entry.target);
                }
            });
        }, this.options);

        this.observeElements();
    }

    observeElements() {
        const animatedElements = document.querySelectorAll(
            '.fade-in-up, .fade-in-down, .fade-in-left, .fade-in-right, .scale-in, .scroll-fade-in, .scroll-scale-in'
        );

        animatedElements.forEach(element => {
            this.observer.observe(element);
        });
    }

    animate(element) {
        element.classList.add('visible');
        element.style.animation = 'none';
        
        setTimeout(() => {
            if (element.classList.contains('fade-in-up')) {
                element.style.animation = 'fadeInUp 0.6s ease-out forwards';
            } else if (element.classList.contains('fade-in-down')) {
                element.style.animation = 'fadeInDown 0.6s ease-out forwards';
            } else if (element.classList.contains('fade-in-left')) {
                element.style.animation = 'fadeInLeft 0.6s ease-out forwards';
            } else if (element.classList.contains('fade-in-right')) {
                element.style.animation = 'fadeInRight 0.6s ease-out forwards';
            } else if (element.classList.contains('scale-in')) {
                element.style.animation = 'scaleIn 0.6s ease-out forwards';
            }
        }, 10);
    }

    observeNew() {
        this.observeElements();
    }
}

/**
 * Contador animado para números
 */
class CounterAnimation {
    constructor(element, target, duration = 2000) {
        this.element = element;
        this.target = target;
        this.duration = duration;
        this.current = 0;
        this.animated = false;
    }

    start() {
        if (this.animated) return;
        this.animated = true;

        const increment = this.target / (this.duration / 16);
        const timer = setInterval(() => {
            this.current += increment;
            if (this.current >= this.target) {
                this.current = this.target;
                clearInterval(timer);
            }
            this.element.textContent = Math.floor(this.current).toLocaleString('es-PE');
        }, 16);
    }
}

/**
 * Gestor de animaciones de entrada de página
 */
class PageEntranceAnimations {
    constructor() {
        this.animateHero();
        this.animateStaggerItems();
    }

    animateHero() {
        const heroTitle = document.querySelector('.hero-title');
        const heroSubtitle = document.querySelector('.hero-subtitle');
        const heroButtons = document.querySelector('.hero-buttons');

        if (heroTitle) {
            heroTitle.style.animation = 'slideInDown 0.8s ease';
        }
        if (heroSubtitle) {
            heroSubtitle.style.animation = 'slideInUp 0.8s ease 0.2s both';
        }
        if (heroButtons) {
            heroButtons.style.animation = 'slideInUp 0.8s ease 0.4s both';
        }
    }

    animateStaggerItems() {
        const staggerItems = document.querySelectorAll('.stagger-item');
        staggerItems.forEach((item, index) => {
            item.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
        });
    }
}

/**
 * Parallax scroll effect
 */
class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('[data-parallax]');
        if (this.elements.length > 0) {
            window.addEventListener('scroll', () => this.update());
        }
    }

    update() {
        this.elements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            const yPos = window.pageYOffset * speed;
            element.style.backgroundPosition = `center ${yPos}px`;
        });
    }
}

/**
 * Fade in on scroll para textos
 */
class TextFadeAnimation {
    constructor(selector) {
        this.elements = document.querySelectorAll(selector);
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            const text = element.textContent;
            element.innerHTML = text
                .split('')
                .map(char => `<span class="fade-char">${char}</span>`)
                .join('');

            const spans = element.querySelectorAll('.fade-char');
            spans.forEach((span, index) => {
                span.style.opacity = '0';
                span.style.animation = `fadeIn 0.5s ease ${index * 0.05}s forwards`;
            });
        });
    }
}

/**
 * Hover effects mejorados
 */
class HoverEffects {
    constructor() {
        this.setupCardHovers();
        this.setupButtonHovers();
    }

    setupCardHovers() {
        const cards = document.querySelectorAll('.menu-card, .combo-card, .feature-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-10px) scale(1.02)';
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0) scale(1)';
            });
        });
    }

    setupButtonHovers() {
        const buttons = document.querySelectorAll('.btn');
        buttons.forEach(button => {
            button.addEventListener('mouseenter', (e) => {
                const rect = button.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    left: ${x}px;
                    top: ${y}px;
                    width: 0;
                    height: 0;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.5);
                    animation: ripple 0.6s ease-out;
                `;
                button.style.position = 'relative';
                button.style.overflow = 'hidden';
                button.appendChild(ripple);

                setTimeout(() => ripple.remove(), 600);
            });
        });
    }
}

/**
 * Smooth scroll para enlaces internos
 */
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    const offset = 80; // Altura del header
                    const targetPosition = target.offsetTop - offset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

/**
 * Inicializar todas las animaciones
 */
document.addEventListener('DOMContentLoaded', () => {
    new PageEntranceAnimations();
    new ScrollAnimationManager();
    new ParallaxEffect();
    new HoverEffects();
    new SmoothScroll();

    // Agregar estilos de ripple
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                width: 500px;
                height: 500px;
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
});
