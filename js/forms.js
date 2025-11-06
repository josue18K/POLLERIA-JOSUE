// ==================== MANEJO DE FORMULARIOS ====================

class FormManager {
    constructor(formSelector) {
        this.form = document.querySelector(formSelector);
        if (this.form) {
            this.init();
        }
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        this.setupValidation();
        this.setupMasks();
    }

    handleSubmit(e) {
        e.preventDefault();

        if (!this.validate()) {
            showToast('Por favor completa todos los campos correctamente', 'error');
            return;
        }

        const formData = this.getFormData();
        this.submitForm(formData);
    }

    getFormData() {
        const formData = new FormData(this.form);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        return data;
    }

    validate() {
        const inputs = this.form.querySelectorAll('input, textarea, select');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value && input.hasAttribute('required')) {
                this.showInputError(input, 'Este campo es requerido');
                isValid = false;
            } else if (input.type === 'email' && input.value && !validateEmail(input.value)) {
                this.showInputError(input, 'Email inválido');
                isValid = false;
            } else if (input.type === 'tel' && input.value && !validatePhone(input.value)) {
                this.showInputError(input, 'Teléfono inválido');
                isValid = false;
            } else {
                this.clearInputError(input);
            }
        });

        return isValid;
    }

    setupValidation() {
        const inputs = this.form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                if (input.value) {
                    if (input.type === 'email' && !validateEmail(input.value)) {
                        this.showInputError(input, 'Email inválido');
                    } else if (input.type === 'tel' && !validatePhone(input.value)) {
                        this.showInputError(input, 'Teléfono inválido');
                    } else {
                        this.clearInputError(input);
                    }
                }
            });

            input.addEventListener('focus', () => {
                this.clearInputError(input);
            });
        });
    }

    setupMasks() {
        const phoneInput = this.form.querySelector('input[type="tel"]');
        if (phoneInput) {
            applyInputMask(phoneInput, 'phone');
        }
    }

    showInputError(input, message) {
        input.classList.add('error');
        input.style.borderColor = '#f44336';

        let errorElement = input.nextElementSibling;
        if (!errorElement || !errorElement.classList.contains('error-message')) {
            errorElement = document.createElement('small');
            errorElement.className = 'error-message';
            errorElement.style.cssText = 'color: #f44336; display: block; margin-top: 0.25rem;';
            input.parentNode.insertBefore(errorElement, input.nextSibling);
        }
        errorElement.textContent = message;
    }

    clearInputError(input) {
        input.classList.remove('error');
        input.style.borderColor = '';

        const errorElement = input.nextElementSibling;
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.remove();
        }
    }

    async submitForm(data) {
        try {
            const button = this.form.querySelector('button[type="submit"]');
            button.disabled = true;
            button.textContent = 'Enviando...';

            // Simular envío
            await sleep(1500);

            showToast('¡Reserva confirmada! Nos contactaremos pronto.', 'success');
            this.form.reset();

            // Guardar en localStorage
            Storage.set('lastReservation', {
                ...data,
                date: new Date().toISOString()
            });

            // Redirigir después de 2 segundos
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);

        } catch (error) {
            showToast('Error al enviar la reserva. Intenta de nuevo.', 'error');
            console.error('Error:', error);
        } finally {
            const button = this.form.querySelector('button[type="submit"]');
            button.disabled = false;
            button.textContent = 'Confirmar Reserva';
        }
    }
}

/**
 * Contacto en tiempo real
 */
class ContactForm {
    constructor() {
        this.form = document.querySelector('#contact-form');
        if (this.form) {
            this.init();
        }
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const formData = {
            nombre: this.form.querySelector('#name').value,
            email: this.form.querySelector('#email').value,
            telefono: this.form.querySelector('#phone').value,
            mensaje: this.form.querySelector('#message').value
        };

        try {
            console.log('Contacto enviado:', formData);
            showToast('Mensaje enviado exitosamente. Te contactaremos pronto.', 'success');
            this.form.reset();
        } catch (error) {
            showToast('Error al enviar el mensaje', 'error');
        }
    }
}

// Inicializar formularios
document.addEventListener('DOMContentLoaded', () => {
    new FormManager('#reservation-form');
    new ContactForm();
});
