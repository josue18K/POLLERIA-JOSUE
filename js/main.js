// ==================== LÓGICA PRINCIPAL ====================

class MainApp {
    constructor() {
        this.init();
    }

    init() {
        this.setupLoadingScreen();
        this.setupMetatags();
        this.trackPageView();
        this.setupErrorHandling();
    }

    setupLoadingScreen() {
        window.addEventListener('load', () => {
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                setTimeout(() => {
                    loadingScreen.classList.remove('active');
                }, 1500);
            }
        });

        // Mostrar pantalla de carga al cambiar de página
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.href && !link.href.includes('#') && link.target !== '_blank') {
                const loadingScreen = document.getElementById('loading-screen');
                if (loadingScreen) {
                    loadingScreen.classList.add('active');
                }
            }
        });
    }

    setupMetatags() {
        // Verificar si los metatags están configurados
        const metaTags = {
            'viewport': 'width=device-width, initial-scale=1.0',
            'description': '21 años compartiendo el auténtico sabor del pollo a la brasa',
            'theme-color': '#004d40'
        };

        Object.entries(metaTags).forEach(([name, content]) => {
            if (!document.querySelector(`meta[name="${name}"]`)) {
                const meta = document.createElement('meta');
                meta.name = name;
                meta.content = content;
                document.head.appendChild(meta);
            }
        });
    }

    trackPageView() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        console.log(`📍 Página visitada: ${currentPage}`);

        // Guardar en localStorage
        const pageViews = Storage.get('pageViews') || [];
        pageViews.push({
            page: currentPage,
            timestamp: new Date().toISOString()
        });
        Storage.set('pageViews', pageViews.slice(-50)); // Mantener últimas 50
    }

    setupErrorHandling() {
        window.addEventListener('error', (e) => {
            console.error('Error:', e.error);
            showToast('Ocurrió un error. Por favor, intenta de nuevo.', 'error');
        });

        window.addEventListener('unhandledrejection', (e) => {
            console.error('Promise rejection:', e.reason);
        });
    }
}

/**
 * Gestor de filtros de menú
 */
class MenuFilterManager {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.menuGrids = document.querySelectorAll('.menu-grid');
        this.init();
    }

    init() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', (e) => this.handleFilter(e));
        });
    }

    handleFilter(e) {
        const filterValue = e.target.dataset.filter;

        // Actualizar botones activos
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');

        // Filtrar menú
        this.menuGrids.forEach(grid => {
            const category = grid.dataset.category;
            if (filterValue === 'all' || filterValue === category) {
                grid.style.display = 'grid';
                grid.style.animation = 'fadeIn 0.5s ease';
            } else {
                grid.style.display = 'none';
            }
        });

        // Animar las categorías visibles
        const visibleCategories = document.querySelectorAll('[data-category]');
        visibleCategories.forEach(cat => {
            if (cat.style.display !== 'none') {
                cat.style.animation = 'fadeInUp 0.5s ease';
            }
        });
    }
}

/**
 * Carrito de compras simple
 */
class ShoppingCart {
    constructor() {
        this.items = Storage.get('cart') || [];
        this.setupAddToCartButtons();
    }

    setupAddToCartButtons() {
        const buttons = document.querySelectorAll('.btn-add');
        buttons.forEach(button => {
            button.addEventListener('click', (e) => {
                const card = e.target.closest('.menu-card, .combo-card');
                if (card) {
                    this.addItem(card);
                }
            });
        });
    }

    addItem(card) {
        const title = card.querySelector('h3').textContent;
        const priceText = card.querySelector('.price, .combo-price').textContent;
        const price = parseFloat(priceText.replace('S/ ', ''));

        const item = {
            id: generateId(),
            title,
            price,
            quantity: 1,
            addedAt: new Date().toISOString()
        };

        this.items.push(item);
        Storage.set('cart', this.items);

        showToast(`${title} añadido al carrito`, 'success');
        console.log('Carrito actualizado:', this.items);
    }

    getTotal() {
        return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
    }

    clear() {
        this.items = [];
        Storage.set('cart', []);
    }
}

/**
 * Gestor de suscripciones
 */
class NewsletterManager {
    constructor() {
        this.setupForm();
    }

    setupForm() {
        const form = document.querySelector('.newsletter-form');
        if (form) {
            form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    async handleSubmit(e) {
        e.preventDefault();
        const input = e.target.querySelector('input[type="email"]');
        const email = input.value;

        if (!validateEmail(email)) {
            showToast('Email inválido', 'error');
            return;
        }

        try {
            // Simular suscripción
            await sleep(800);
            Storage.set('newsletter_' + email, true);
            showToast('¡Suscripción exitosa! Recibirás nuestras ofertas.', 'success');
            input.value = '';
        } catch (error) {
            showToast('Error al suscribirse', 'error');
        }
    }
}

/**
 * Inicialización global
 */
document.addEventListener('DOMContentLoaded', () => {
    // Aplicaciones principales
    new MainApp();
    new MenuFilterManager();
    new ShoppingCart();
    new NewsletterManager();

    // Log de inicialización
    console.log('✅ Pollería Josue - Aplicación iniciada');
    console.log('🎨 Animaciones cargadas');
    console.log('📱 Responsive activo');
});

// Manejador de visibilidad de página
document.addEventListener('visibilitychange', () => {
    if (document.visibilityChange) {
        console.log('⏸️ Página en background');
    } else {
        console.log('▶️ Página en foreground');
    }
});

// Service Worker para PWA (opcional)
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/sw.js').then(registration => {
        console.log('✅ Service Worker registrado');
    }).catch(error => {
        console.log('❌ Service Worker error:', error);
    });
}
