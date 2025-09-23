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

// ===== CARRUSEL =====
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.slider-dot');
const arrowLeft = document.querySelector('.arrow-left');
const arrowRight = document.querySelector('.arrow-right');
let currentSlide = 0;
let slideInterval;

// Función para cambiar slide
function goToSlide(n) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    
    currentSlide = (n + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

// Next slide
function nextSlide() {
    goToSlide(currentSlide + 1);
}

// Previous slide
function prevSlide() {
    goToSlide(currentSlide - 1);
}

// Event listeners para flechas
arrowRight.addEventListener('click', nextSlide);
arrowLeft.addEventListener('click', prevSlide);

// Event listeners para dots
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        goToSlide(index);
        resetInterval();
    });
});

// Auto slide
function startInterval() {
    slideInterval = setInterval(nextSlide, 5000);
}

function resetInterval() {
    clearInterval(slideInterval);
    startInterval();
}

// Iniciar carrusel
startInterval();

// Pausar carrusel al pasar el mouse
const slider = document.querySelector('.hero-slider');
slider.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
});

slider.addEventListener('mouseleave', startInterval);

// ===== ANIMACIONES AL HACER SCROLL =====
const animatedElements = document.querySelectorAll('.product-card, .welcome-text, .welcome-image, .story-text, .story-image');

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
    element.style.transform = 'translateY(50px)';
    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});

// Verificar scroll al cargar y al hacer scroll
window.addEventListener('load', checkScroll);
window.addEventListener('scroll', checkScroll);

// ===== NEWSLETTER =====
const newsletterForm = document.querySelector('.newsletter-form');

newsletterForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input').value;
    
    // Aquí iría la lógica para enviar el email
    alert(`¡Gracias por suscribirte con el email: ${email}!`);
    this.reset();
});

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

// ===== EFECTO DE LETRAS FLOTANTES PARA TÍTULOS =====
const titles = document.querySelectorAll('.slide-title');

titles.forEach(title => {
    const letters = title.textContent.split('');
    title.textContent = '';
    
    letters.forEach((letter, i) => {
        const span = document.createElement('span');
        span.textContent = letter;
        span.style.animationDelay = `${i * 0.1}s`;
        title.appendChild(span);
    });
});

// ===== EFECTO DE CONFETI AL HACER CLIC EN BOTONES =====
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function(e) {
        createConfetti(e);
    });
});

function createConfetti(e) {
    const x = e.clientX;
    const y = e.clientY;
    
    for (let i = 0; i < 20; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = x + 'px';
        confetti.style.top = y + 'px';
        confetti.style.backgroundColor = ['var(--dorado-lujo)', 'var(--rojo-pasion)', 'var(--verde-esmeralda)', 'var(--marron-claro)'][Math.floor(Math.random() * 4)];
        document.body.appendChild(confetti);
        
        const size = Math.random() * 10 + 5;
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        
        const angle = Math.random() * 360;
        const distance = Math.random() * 100 + 50;
        
        confetti.style.transform = `translate(${Math.cos(angle) * distance}px, ${Math.sin(angle) * distance}px) rotate(${angle}deg)`;
        confetti.style.opacity = '0';
        
        setTimeout(() => {
            confetti.remove();
        }, 1000);
    }
}

// ===== EFECTO DE PARTICULAS DE CHOCOLATE =====
function createChocoParticles() {
    const container = document.querySelector('.chocolate-background');
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'choco-particle';
        container.appendChild(particle);
        
        const size = Math.random() * 15 + 5;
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
    .confetti {
        position: fixed;
        pointer-events: none;
        border-radius: 50%;
        z-index: 10000;
        transition: all 1s ease;
        opacity: 1;
    }
    
    .choco-particle {
        position: absolute;
        border-radius: 50%;
        opacity: 0.3;
        animation: floatParticle linear infinite;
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
    
    .slide-title span {
        display: inline-block;
        opacity: 0;
        animation: fadeInUp 0.5s ease forwards;
    }
`;
document.head.appendChild(style);

// Iniciar partículas
createChocoParticles();