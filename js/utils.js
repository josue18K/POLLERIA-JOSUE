// ==================== UTILIDADES GENERALES ====================

/**
 * Función para parsear parámetros de URL
 */
function getUrlParams() {
    const params = {};
    const queryString = window.location.search.substring(1);
    const pairs = queryString.split('&');
    pairs.forEach(pair => {
        const [key, value] = pair.split('=');
        params[decodeURIComponent(key)] = decodeURIComponent(value || '');
    });
    return params;
}

/**
 * Función para verificar si un elemento está en viewport
 */
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom >= 0
    );
}

/**
 * Función para scroll suave a un elemento
 */
function scrollToElement(selector, offset = 0) {
    const element = document.querySelector(selector);
    if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
            top: elementPosition - offset,
            behavior: 'smooth'
        });
    }
}

/**
 * Función para validar email
 */
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Función para validar teléfono peruano
 */
function validatePhone(phone) {
    const phoneRegex = /^(\+51|0)?[1-9]\d{1,9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

/**
 * Función para formatear moneda
 */
function formatCurrency(amount, currency = 'PEN') {
    const formatter = new Intl.NumberFormat('es-PE', {
        style: 'currency',
        currency: currency
    });
    return formatter.format(amount);
}

/**
 * Función para formatear fecha
 */
function formatDate(date, locale = 'es-PE') {
    return new Date(date).toLocaleDateString(locale, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

/**
 * Función para localStorage
 */
const Storage = {
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error('Error guardando en localStorage:', error);
        }
    },
    get: (key) => {
        try {
            return JSON.parse(localStorage.getItem(key));
        } catch (error) {
            console.error('Error leyendo de localStorage:', error);
            return null;
        }
    },
    remove: (key) => {
        localStorage.removeItem(key);
    },
    clear: () => {
        localStorage.clear();
    }
};

/**
 * Función para hacer peticiones HTTP
 */
async function apiCall(url, options = {}) {
    const defaultOptions = {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    };

    const finalOptions = { ...defaultOptions, ...options };

    try {
        const response = await fetch(url, finalOptions);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('Error en apiCall:', error);
        throw error;
    }
}

/**
 * Función para debounce
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Función para throttle
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Notificación toast
 */
function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196f3'};
        color: white;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 9999;
        animation: slideInUp 0.3s ease;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideInDown 0.3s ease forwards';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

/**
 * Función para copiar al portapapeles
 */
async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        showToast('Copiado al portapapeles', 'success');
    } catch (error) {
        console.error('Error al copiar:', error);
        showToast('Error al copiar', 'error');
    }
}

/**
 * Función para generar ID único
 */
function generateId() {
    return '_' + Math.random().toString(36).substr(2, 9);
}

/**
 * Función para esperar
 */
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Función para obtener color aleatorio
 */
function getRandomColor() {
    const colors = ['#d4af37', '#8bc34a', '#004d40', '#f44336', '#2196f3'];
    return colors[Math.floor(Math.random() * colors.length)];
}

/**
 * Función para aplicar máscaras de entrada
 */
function applyInputMask(element, maskType) {
    element.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');

        if (maskType === 'phone') {
            if (value.length <= 9) {
                value = value.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3').trim();
            }
        } else if (maskType === 'date') {
            if (value.length > 8) value = value.slice(0, 8);
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2);
            }
            if (value.length >= 5) {
                value = value.slice(0, 5) + '/' + value.slice(5);
            }
        }

        e.target.value = value;
    });
}

/**
 * Función para medir rendimiento
 */
function measurePerformance(label) {
    performance.mark(`${label}-start`);
    return () => {
        performance.mark(`${label}-end`);
        performance.measure(label, `${label}-start`, `${label}-end`);
        const measure = performance.getEntriesByName(label)[0];
        console.log(`${label}: ${measure.duration.toFixed(2)}ms`);
    };
}
