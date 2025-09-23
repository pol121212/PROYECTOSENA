// ===== NAVEGACIÓN =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

// Navbar scroll effect
window.addEventListener('scroll', function() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu
hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
navLinks.addEventListener('click', function() {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
});

// ===== FORMULARIO DE CONTACTO =====
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const subjectSelect = document.getElementById('subject');
const messageTextarea = document.getElementById('message');

// Validación del formulario
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (validateForm()) {
        // Simular envío del formulario
        showNotification('¡Mensaje enviado con éxito! Te contactaremos pronto.', 'success');
        contactForm.reset();
    }
});

function validateForm() {
    let isValid = true;
    
    // Validar nombre
    if (nameInput.value.trim() === '') {
        showError('nameError', 'Por favor ingresa tu nombre completo');
        isValid = false;
    } else {
        hideError('nameError');
    }
    
    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value)) {
        showError('emailError', 'Por favor ingresa un email válido');
        isValid = false;
    } else {
        hideError('emailError');
    }
    
    // Validar teléfono (opcional)
    if (phoneInput.value.trim() !== '') {
        const phoneRegex = /^[0-9+\-\s()]{10,}$/;
        if (!phoneRegex.test(phoneInput.value)) {
            showError('phoneError', 'Por favor ingresa un número de teléfono válido');
            isValid = false;
        } else {
            hideError('phoneError');
        }
    }
    
    // Validar asunto
    if (subjectSelect.value === '') {
        showError('subjectError', 'Por favor selecciona un asunto');
        isValid = false;
    } else {
        hideError('subjectError');
    }
    
    // Validar mensaje
    if (messageTextarea.value.trim() === '') {
        showError('messageError', 'Por favor ingresa tu mensaje');
        isValid = false;
    } else if (messageTextarea.value.trim().length < 10) {
        showError('messageError', 'El mensaje debe tener al menos 10 caracteres');
        isValid = false;
    } else {
        hideError('messageError');
    }
    
    return isValid;
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    errorElement.style.display = 'none';
}

// ===== PREGUNTAS FRECUENTES =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        // Cerrar otros items abiertos
        faqItems.forEach(otherItem => {
            if (otherItem !== item && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        
        // Abrir/cerrar el item actual
        item.classList.toggle('active');
    });
});

// ===== CHAT FLOTANTE =====
const chatButton = document.getElementById('chatButton');
const chatWidget = document.getElementById('chatWidget');
const closeChat = document.getElementById('closeChat');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');
const sendMessage = document.getElementById('sendMessage');

// Abrir chat
chatButton.addEventListener('click', () => {
    chatWidget.classList.add('active');
});

// Cerrar chat
closeChat.addEventListener('click', () => {
    chatWidget.classList.remove('active');
});

// Enviar mensaje
sendMessage.addEventListener('click', sendChatMessage);

chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendChatMessage();
    }
});

function sendChatMessage() {
    const message = chatInput.value.trim();
    
    if (message !== '') {
        // Agregar mensaje del usuario
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Simular respuesta del bot después de un breve retraso
        setTimeout(() => {
            const botResponse = generateBotResponse(message);
            addMessage(botResponse, 'bot');
        }, 1000);
    }
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', `${sender}-message`);
    messageDiv.innerHTML = `<p>${text}</p>`;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function generateBotResponse(userMessage) {
    const responses = [
        "Entiendo tu consulta. Nuestro equipo de soporte se pondrá en contacto contigo pronto.",
        "Gracias por tu mensaje. ¿Necesitas información específica sobre algún producto?",
        "Para consultas detalladas sobre pedidos, te recomendamos contactarnos por teléfono.",
        "¿Te interesa conocer más sobre nuestras catas de chocolate? Tenemos eventos regulares.",
        "Puedo ayudarte con información general. Para consultas específicas, nuestro equipo te contactará."
    ];
    
    // Respuestas específicas basadas en palabras clave
    if (userMessage.toLowerCase().includes('precio') || userMessage.toLowerCase().includes('costo')) {
        return "Puedes encontrar todos nuestros precios en la sección de productos. ¿Te interesa algún producto en particular?";
    }
    
    if (userMessage.toLowerCase().includes('envío') || userMessage.toLowerCase().includes('entrega')) {
        return "Realizamos envíos a todo Colombia. El tiempo de entrega es de 2-5 días hábiles según la ubicación.";
    }
    
    if (userMessage.toLowerCase().includes('producto') || userMessage.toLowerCase().includes('chocolate')) {
        return "Tenemos una amplia variedad de chocolates premium. ¿Buscas algo específico como chocolate negro, con leche o especialidades?";
    }
    
    if (userMessage.toLowerCase().includes('tienda') || userMessage.toLowerCase().includes('visitar')) {
        return "Nuestra tienda principal está en Bogotá. Estamos abiertos de lunes a viernes de 8am a 6pm y sábados de 9am a 2pm.";
    }
    
    // Respuesta aleatoria por defecto
    return responses[Math.floor(Math.random() * responses.length)];
}

// ===== NOTIFICACIONES =====
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Estilos de la notificación
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: ${type === 'success' ? 'var(--verde-esmeralda)' : 'var(--dorado-lujo)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: var(--shadow-strong);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Remover notificación después de 5 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 5000);
}

// ===== ANIMACIONES AL HACER SCROLL =====
const animatedElements = document.querySelectorAll('.contact-card, .form-container, .map-container, .faq-item');

function checkScroll() {
    const windowHeight = window.innerHeight;
    
    animatedElements.forEach(element => {
        const position = element.getBoundingClientRect().top;
        
        if (position < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Inicializar estilos para animación
animatedElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});

// Verificar scroll al cargar y al hacer scroll
window.addEventListener('load', checkScroll);
window.addEventListener('scroll', checkScroll);

// ===== CONTADOR DEL CARRITO =====
// Simular items en el carrito (en una aplicación real esto vendría de una base de datos)
const cartCount = document.getElementById('cartCount');
let count = 0;

// Simular agregar productos al carrito después de un tiempo
setTimeout(() => {
    count = 3;
    cartCount.textContent = count;
    cartCount.style.animation = 'pulse 0.5s';
    setTimeout(() => {
        cartCount.style.animation = '';
    }, 500);
}, 3000);

// ===== EFECTO DE PARTICULAS DE CHOCOLATE =====
function createChocoParticles() {
    const container = document.querySelector('.chocolate-background');
    
    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'choco-particle';
        container.appendChild(particle);
        
        const size = Math.random() * 10 + 5;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        particle.style.animationDelay = (Math.random() * 5) + 's';
        particle.style.backgroundColor = ['#3A1F04', '#5D4037', '#6D4C41', '#8B4513'][Math.floor(Math.random() * 4)];
    }
}

// Añadir estilos para partículas
const style = document.createElement('style');
style.textContent = `
    .choco-particle {
        position: absolute;
        border-radius: 50%;
        opacity: 0.3;
        animation: floatParticle linear infinite;
        z-index: 0;
    }
    
    @keyframes floatParticle {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.3;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        gap: 1rem;
    }
`;
document.head.appendChild(style);

// Iniciar partículas
createChocoParticles();

// Mensaje de bienvenida al cargar la página
window.addEventListener('load', () => {
    setTimeout(() => {
        showNotification('¡Bienvenido a nuestra página de contacto! Estamos aquí para ayudarte.', 'info');
    }, 1000);
});