// ==================== CONTROL DE NAVEGACIÓN ====================

class NavigationManager {
    constructor() {
        this.menuToggle = document.querySelector('.menu-toggle');
        this.navDesktop = document.querySelector('.nav-desktop');
        this.header = document.querySelector('.header');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }

    init() {
        this.setupMenuToggle();
        this.setupNavLinks();
        this.setupHeaderScroll();
        this.setupActiveLink();
    }

    setupMenuToggle() {
        if (this.menuToggle) {
            this.menuToggle.addEventListener('click', () => {
                this.toggleMobileMenu();
            });
        }
    }

    toggleMobileMenu() {
        const navMobile = document.querySelector('.nav-mobile');
        if (!navMobile) {
            this.createMobileMenu();
        } else {
            navMobile.classList.toggle('active');
        }
    }

    createMobileMenu() {
        const nav = document.createElement('nav');
        nav.className = 'nav-mobile';
        nav.innerHTML = `
            <a href="index.html" class="nav-link">Inicio</a>
            <a href="historia.html" class="nav-link">Historia</a>
            <a href="por-que-elegirnos.html" class="nav-link">Por Qué Elegirnos</a>
            <a href="menu.html" class="nav-link">Menú</a>
            <a href="ofertas.html" class="nav-link">Ofertas</a>
            <a href="reservaciones.html" class="nav-link btn-primary">Reservaciones</a>
        `;
        
        nav.style.cssText = `
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            background: white;
            display: flex;
            flex-direction: column;
            gap: 1rem;
            padding: 1.5rem;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
            z-index: 90;
            max-height: 0;
            overflow: hidden;
            transition: max-height 0.3s ease;
        `;

        document.body.appendChild(nav);

        nav.addEventListener('click', (e) => {
            if (e.target.classList.contains('nav-link')) {
                nav.classList.remove('active');
            }
        });

        nav.classList.add('active');
        nav.style.maxHeight = '300px';

        this.menuToggle.addEventListener('click', () => {
            if (nav.classList.contains('active')) {
                nav.style.maxHeight = '300px';
            } else {
                nav.style.maxHeight = '0';
            }
        });
    }

    setupNavLinks() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Cerrar menú móvil si está abierto
                const navMobile = document.querySelector('.nav-mobile');
                if (navMobile && navMobile.classList.contains('active')) {
                    navMobile.classList.remove('active');
                }
            });
        });
    }

    setupHeaderScroll() {
        let lastScrollTop = 0;
        const delta = 5;

        window.addEventListener('scroll', throttle(() => {
            const st = window.pageYOffset;

            if (Math.abs(st - lastScrollTop) <= delta) return;

            if (st > lastScrollTop) {
                // Scrolling Down
                this.header.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling Up
                this.header.style.transform = 'translateY(0)';
            }

            lastScrollTop = st <= 0 ? 0 : st;
        }, 100));

        // Cambiar estilo del header basado en scroll
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 50) {
                this.header.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
            } else {
                this.header.style.boxShadow = 'none';
            }
        });
    }

    setupActiveLink() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        this.navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.style.color = 'var(--primary)';
                link.style.fontWeight = '700';
            }
        });
    }
}

/**
 * Breadcrumb navigation
 */
class BreadcrumbManager {
    constructor() {
        this.init();
    }

    init() {
        const breadcrumb = this.generateBreadcrumb();
        const headerContent = document.querySelector('.header-content');
        if (headerContent && window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
            headerContent.appendChild(breadcrumb);
        }
    }

    generateBreadcrumb() {
        const breadcrumbContainer = document.createElement('nav');
        breadcrumbContainer.className = 'breadcrumb';
        breadcrumbContainer.setAttribute('aria-label', 'breadcrumb');

        const pages = {
            'inicio.html': 'Inicio',
            'historia.html': 'Historia',
            'por-que-elegirnos.html': 'Por Qué Elegirnos',
            'menu.html': 'Menú',
            'ofertas.html': 'Ofertas',
            'reservaciones.html': 'Reservaciones'
        };

        const currentPage = window.location.pathname.split('/').pop();
        const pageName = pages[currentPage] || currentPage;

        breadcrumbContainer.innerHTML = `
            <ol style="display: flex; gap: 0.5rem; list-style: none; font-size: 0.9rem;">
                <li><a href="index.html" style="color: var(--text-muted-light); text-decoration: none;">Inicio</a></li>
                <li style="color: var(--text-muted-light);">/</li>
                <li style="color: var(--primary); font-weight: 600;">${pageName}</li>
            </ol>
        `;

        return breadcrumbContainer;
    }
}

// Inicializar navegación
document.addEventListener('DOMContentLoaded', () => {
    new NavigationManager();
    new BreadcrumbManager();
});
