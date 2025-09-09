// ===== VARIABLES GLOBALES =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentAwardIndex = 0;
let timelineEvents = [];
let filteredEvents = [];
let currentDecade = 'all';
let awardsInterval;

// ===== BASE DE DATOS DE EVENTOS HISTÓRICOS =====
const historyDatabase = [
    {
        year: 1940,
        decade: '1940s',
        title: 'Fundación de Cacao de los Andes',
        description: 'Don Eduardo Morales establece la primera fábrica artesanal de chocolate en las montañas del Huila. Con una receta secreta familiar y técnicas de fermentación únicas, nace una tradición que perdurará por generaciones.',
        highlights: ['Primera fábrica', 'Receta secreta', 'Técnicas únicas', 'Tradición familiar'],
        image: '🏭',
        side: 'right'
    },
    {
        year: 1945,
        decade: '1940s',
        title: 'Primer Reconocimiento Local',
        description: 'El chocolate de Don Eduardo gana el primer premio en la Feria Departamental del Huila. Este reconocimiento marca el inicio de una reputación que trascendería fronteras.',
        highlights: ['Primer premio', 'Feria del Huila', 'Reconocimiento', 'Calidad superior'],
        image: '🏆',
        side: 'left'
    },
    {
        year: 1952,
        decade: '1950s',
        title: 'Expansión a Bogotá',
        description: 'Apertura del primer punto de venta en la capital colombiana. Los chocolates llegan a las mesas de la alta sociedad bogotana, estableciendo la marca como símbolo de distinción.',
        highlights: ['Expansión nacional', 'Alta sociedad', 'Punto de venta', 'Símbolo de lujo'],
        image: '🏪',
        side: 'right'
    },
    {
        year: 1961,
        decade: '1960s',
        title: 'Segunda Generación',
        description: 'Carlos Morales asume la dirección de la empresa. Introduce maquinaria moderna manteniendo los procesos artesanales tradicionales, logrando aumentar la producción sin sacrificar calidad.',
        highlights: ['Segunda generación', 'Modernización', 'Procesos artesanales', 'Mayor producción'],
        image: '👨‍💼',
        side: 'left'
    },
    {
        year: 1968,
        decade: '1960s',
        title: 'Primera Exportación',
        description: 'Los chocolates cruzan por primera vez las fronteras colombianas llegando a Venezuela y Ecuador. Este hito marca el inicio de la proyección internacional de la marca.',
        highlights: ['Primera exportación', 'Venezuela', 'Ecuador', 'Proyección internacional'],
        image: '🌎',
        side: 'right'
    },
    {
        year: 1975,
        decade: '1970s',
        title: 'Certificación de Calidad',
        description: 'Cacao de los Andes obtiene su primera certificación internacional de calidad. Este reconocimiento valida los altos estándares mantenidos durante 35 años.',
        highlights: ['Certificación internacional', '35 años', 'Altos estándares', 'Validación'],
        image: '📜',
        side: 'left'
    },
    {
        year: 1983,
        decade: '1980s',
        title: 'Premio Internacional de Chocolate',
        description: 'En París, Francia, nuestro chocolate 70% Huila gana el Gran Premio Internacional de Chocolate, posicionando a Colombia en el mapa mundial del cacao fino.',
        highlights: ['París', 'Gran Premio', '70% Huila', 'Cacao fino mundial'],
        image: '🥇',
        side: 'right'
    },
    {
        year: 1987,
        decade: '1980s',
        title: 'Llegada a Estados Unidos',
        description: 'Apertura del mercado estadounidense con distribución en tiendas gourmet de Nueva York y Los Ángeles. El chocolate colombiano conquista el mercado más exigente del mundo.',
        highlights: ['Estados Unidos', 'Nueva York', 'Los Ángeles', 'Mercado gourmet'],
        image: '🇺🇸',
        side: 'left'
    },
    {
        year: 1992,
        decade: '1990s',
        title: 'Programa de Sostenibilidad',
        description: 'Lanzamiento del primer programa de sostenibilidad y comercio justo. Establecimiento de alianzas directas con 50 familias campesinas, garantizando precios justos y prácticas ambientalmente responsables.',
        highlights: ['Sostenibilidad', 'Comercio justo', '50 familias', 'Prácticas responsables'],
        image: '🌱',
        side: 'right'
    },
    {
        year: 1998,
        decade: '1990s',
        title: 'Expansión Europea',
        description: 'Entrada al mercado europeo con distribución en Francia, España e Italia. Los chocolates colombianos compiten directamente con las tradicionales casas chocolateras europeas.',
        highlights: ['Mercado europeo', 'Francia', 'España', 'Italia', 'Competencia directa'],
        image: '🇪🇺',
        side: 'left'
    },
    {
        year: 2005,
        decade: '2000s',
        title: 'Tercera Generación',
        description: 'María Elena Morales asume la presidencia, convirtiéndose en la primera mujer en liderar la empresa. Bajo su dirección, se implementan políticas de género y desarrollo comunitario.',
        highlights: ['Tercera generación', 'Primera mujer', 'Políticas de género', 'Desarrollo comunitario'],
        image: '👩‍💼',
        side: 'right'
    },
    {
        year: 2008,
        decade: '2000s',
        title: 'Certificación Orgánica',
        description: 'Obtención de certificaciones orgánicas internacionales. Todos los productos pasan a ser elaborados con ingredientes 100% orgánicos, reafirmando el compromiso con la salud y el medio ambiente.',
        highlights: ['Certificación orgánica', '100% orgánicos', 'Salud', 'Medio ambiente'],
        image: '🌿',
        side: 'left'
    },
    {
        year: 2012,
        decade: '2010s',
        title: 'Chocolate del Año',
        description: 'El chocolate Esmeralda 85% Santander es elegido "Chocolate del Año" por la International Chocolate Awards en Londres. Un reconocimiento que eleva la marca a nivel mundial.',
        highlights: ['Chocolate del Año', 'Esmeralda 85%', 'Londres', 'Reconocimiento mundial'],
        image: '🎖️',
        side: 'right'
    },
    {
        year: 2015,
        decade: '2010s',
        title: '75 Años de Tradición',
        description: 'Celebración del 75º aniversario con una edición especial limitada. Se establece el museo del chocolate en la fábrica original del Huila, preservando la historia para futuras generaciones.',
        highlights: ['75 años', 'Edición especial', 'Museo del chocolate', 'Preservación histórica'],
        image: '🎂',
        side: 'left'
    },
    {
        year: 2018,
        decade: '2010s',
        title: 'Expansión Asia-Pacífico',
        description: 'Entrada a los mercados de Japón, Australia y Singapur. Los chocolates colombianos son recibidos con entusiasmo en una región conocida por su exigencia en productos premium.',
        highlights: ['Asia-Pacífico', 'Japón', 'Australia', 'Singapur', 'Productos premium'],
        image: '🌏',
        side: 'right'
    },
    {
        year: 2020,
        decade: '2020s',
        title: 'Cuarta Generación Digital',
        description: 'Andrés Morales introduce la transformación digital. Lanzamiento de e-commerce global y experiencias virtuales, manteniendo la esencia artesanal en la era digital.',
        highlights: ['Cuarta generación', 'Transformación digital', 'E-commerce global', 'Experiencias virtuales'],
        image: '💻',
        side: 'left'
    },
    {
        year: 2021,
        decade: '2020s',
        title: 'Carbono Neutral',
        description: 'Cacao de los Andes se convierte en la primera chocolatera colombiana carbono neutral. Implementación de energías renovables y programas de reforestación masiva.',
        highlights: ['Carbono neutral', 'Primera colombiana', 'Energías renovables', 'Reforestación'],
        image: '♻️',
        side: 'right'
    },
    {
        year: 2023,
        decade: '2020s',
        title: 'Innovación Tecnológica',
        description: 'Introducción de blockchain para trazabilidad completa del cacao, desde la semilla hasta el consumidor. Transparencia total en la cadena de suministro.',
        highlights: ['Blockchain', 'Trazabilidad completa', 'Semilla a consumidor', 'Transparencia total'],
        image: '🔗',
        side: 'left'
    },
    {
        year: 2025,
        decade: '2020s',
        title: 'Presente - Futuro Sostenible',
        description: 'Hoy continuamos escribiendo nuestra historia con 25 países de distribución, 500+ familias beneficiadas y el compromiso inquebrantable con la excelencia y sostenibilidad.',
        highlights: ['25 países', '500+ familias', 'Excelencia', 'Sostenibilidad', 'Futuro'],
        image: '🚀',
        side: 'right'
    }
];

// Base de datos de premios
const awardsDatabase = [
    {
        icon: '🥇',
        title: 'Gran Premio Internacional París',
        year: '1983',
        description: 'Primer premio otorgado a un chocolate colombiano en la prestigiosa competencia parisina.'
    },
    {
        icon: '🏆',
        title: 'Chocolate del Año - Londres',
        year: '2012',
        description: 'International Chocolate Awards reconoce nuestro Esmeralda 85% como el mejor del mundo.'
    },
    {
        icon: '🌟',
        title: 'Premio Sostenibilidad Global',
        year: '2019',
        description: 'Reconocimiento por nuestro impacto positivo en comunidades cacaoteras y medio ambiente.'
    },
    {
        icon: '🎖️',
        title: 'Medalla de Oro - Nueva York',
        year: '2020',
        description: 'Specialty Food Association premia la innovación en chocolates de origen único.'
    },
    {
        icon: '🏅',
        title: 'Premio Excelencia Artesanal',
        year: '2022',
        description: 'World Chocolate Masters reconoce 82 años de tradición y técnica artesanal.'
    },
    {
        icon: '⭐',
        title: 'Certificación Carbono Neutral',
        year: '2021',
        description: 'Primera chocolatera colombiana en lograr neutralidad de carbono certificada internacionalmente.'
    }
];

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initializeNavbar();
    initializeTimeline();
    initializeFilters();
    initializeAwards();
    initializeScrollAnimations();
    updateCartCount();
    initializeGenerationCards();
    initializeFooterLinks();
    initializeSpecialEffects();
    initializeSmoothScroll();
});

function initializeNavbar() {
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
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        
        // Cerrar menú al hacer clic en un enlace
        navLinks.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }
}

// ===== FUNCIONES DEL TIMELINE =====
function initializeTimeline() {
    timelineEvents = [...historyDatabase];
    filteredEvents = [...timelineEvents];
    renderTimeline();
}

function initializeFilters() {
    const filterTabs = document.querySelectorAll('.filter-tab');
    
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const decade = this.dataset.decade;
            filterTimeline(decade);
            
            // Actualizar tabs activos
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

function filterTimeline(decade) {
    currentDecade = decade;
    
    if (decade === 'all') {
        filteredEvents = [...timelineEvents];
    } else {
        filteredEvents = timelineEvents.filter(event => event.decade === decade);
    }
    
    // Animación de salida
    const existingEvents = document.querySelectorAll('.timeline-event');
    existingEvents.forEach((event, index) => {
        setTimeout(() => {
            event.style.opacity = '0';
            event.style.transform = 'translateY(50px)';
        }, index * 50);
    });
    
    // Renderizar nuevos eventos después de la animación
    setTimeout(() => {
        renderTimeline();
    }, existingEvents.length * 50 + 300);
}

function renderTimeline() {
    const timelineContainer = document.getElementById('timelineContainer');
    
    timelineContainer.innerHTML = filteredEvents.map((event, index) => {
        const isLeft = index % 2 === 1;
        
        return `
            <div class="timeline-event ${isLeft ? 'left' : ''}" data-year="${event.year}">
                <div class="timeline-year">${event.year}</div>
                <div class="timeline-content">
                    <h3>${event.title}</h3>
                    <p class="timeline-description">${event.description}</p>
                    <div class="timeline-highlights">
                        ${event.highlights.map(highlight => 
                            `<span class="highlight-tag">${highlight}</span>`
                        ).join('')}
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Inicializar animaciones de scroll
    setTimeout(initializeScrollAnimations, 100);
}

// ===== ANIMACIONES DE SCROLL =====
function initializeScrollAnimations() {
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observar eventos del timeline
    document.querySelectorAll('.timeline-event').forEach(event => {
        observer.observe(event);
    });
    
    // Observar tarjetas de generación
    document.querySelectorAll('.generation-card').forEach(card => {
        observer.observe(card);
    });
    
    // Observar pasos del proceso
    document.querySelectorAll('.process-step').forEach(step => {
        observer.observe(step);
    });
}

// ===== FUNCIONES DE PREMIOS =====
function initializeAwards() {
    renderAwards();
    startAwardsAutoplay();
    
    // Agregar event listeners a los botones
    document.getElementById('prevAward').addEventListener('click', prevAward);
    document.getElementById('nextAward').addEventListener('click', nextAward);
}

function renderAwards() {
    const awardsCarousel = document.getElementById('awardsCarousel');
    
    awardsCarousel.innerHTML = awardsDatabase.map(award => `
        <div class="award-slide">
            <div class="award-icon">${award.icon}</div>
            <div class="award-info">
                <h4>${award.title}</h4>
                <div class="award-year">${award.year}</div>
                <p class="award-description">${award.description}</p>
            </div>
        </div>
    `).join('');
    
    updateAwardCarousel();
}

function nextAward() {
    currentAwardIndex = (currentAwardIndex + 1) % awardsDatabase.length;
    updateAwardCarousel();
    resetAwardsAutoplay();
}

function prevAward() {
    currentAwardIndex = currentAwardIndex === 0 ? awardsDatabase.length - 1 : currentAwardIndex - 1;
    updateAwardCarousel();
    resetAwardsAutoplay();
}

function updateAwardCarousel() {
    const carousel = document.getElementById('awardsCarousel');
    const translateX = -currentAwardIndex * 100;
    carousel.style.transform = `translateX(${translateX}%)`;
}

function startAwardsAutoplay() {
    awardsInterval = setInterval(() => {
        nextAward();
    }, 5000);
}

function resetAwardsAutoplay() {
    clearInterval(awardsInterval);
    startAwardsAutoplay();
}

// ===== FUNCIONES DE GENERACIONES =====
function initializeGenerationCards() {
    const generationCards = document.querySelectorAll('.generation-card');
    
    generationCards.forEach(card => {
        card.addEventListener('click', function() {
            const generation = this.dataset.generation;
            showGenerationDetails(generation);
        });
    });
}

function showGenerationDetails(generation) {
    const generationInfo = {
        1: {
            name: 'Don Eduardo Morales',
            period: '1940-1975',
            story: 'Visionario fundador que estableció las bases de nuestra tradición chocolatera. Su pasión por la perfección y técnicas innovadoras de fermentación sentaron las bases de lo que hoy es una empresa reconocida mundialmente.',
            achievements: [
                'Creación de la receta secreta familiar',
                'Desarrollo de técnicas únicas de fermentación',
                'Establecimiento de la primera fábrica artesanal',
                'Primer reconocimiento en la Feria del Huila (1945)'
            ]
        },
        2: {
            name: 'Carlos Morales',
            period: '1975-2005',
            story: 'Ingeniero industrial que modernizó la empresa sin perder la esencia artesanal. Bajo su liderazgo, la empresa se expandió internacionalmente y ganó sus primeros premios mundiales.',
            achievements: [
                'Modernización de procesos manteniendo calidad artesanal',
                'Primera exportación a Venezuela y Ecuador (1968)',
                'Apertura del mercado estadounidense (1987)',
                'Gran Premio Internacional de París (1983)'
            ]
        },
        3: {
            name: 'María Elena Morales',
            period: '2005-presente',
            story: 'Administradora con maestría en Sostenibilidad, primera mujer en liderar la empresa. Ha posicionado la marca como líder en comercio justo y responsabilidad ambiental.',
            achievements: [
                'Implementación de políticas de comercio justo',
                'Certificación orgánica de todos los productos',
                'Programa de sostenibilidad con 200+ familias',
                'Expansión a mercados asiáticos'
            ]
        },
        4: {
            name: 'Andrés Morales',
            period: '2020-presente',
            story: 'Ingeniero de sistemas y MBA, representa la nueva generación que combina tradición con innovación digital. Ha llevado la empresa a la era 4.0 manteniendo los valores familiares.',
            achievements: [
                'Transformación digital completa',
                'E-commerce global en 25 países',
                'Implementación de blockchain para trazabilidad',
                'Primera empresa chocolatera carbono neutral en Colombia'
            ]
        }
    };
    
    const info = generationInfo[generation];
    if (!info) return;
    
    // Crear modal personalizado para mostrar información detallada
    const modal = document.createElement('div');
    modal.className = 'generation-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="generation-detail">
                <h2>${info.name}</h2>
                <h3>${info.period}</h3>
                <p class="generation-story">${info.story}</p>
                <h4>Principales Logros:</h4>
                <ul class="achievements-list">
                    ${info.achievements.map(achievement => `<li>${achievement}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Event listeners para cerrar modal
    const closeModal = () => {
        document.body.removeChild(modal);
        document.body.style.overflow = 'auto';
    };
    
    modal.querySelector('.modal-close').onclick = closeModal;
    modal.querySelector('.modal-overlay').onclick = closeModal;
    
    // Cerrar con ESC
    const handleEsc = (e) => {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', handleEsc);
        }
    };
    document.addEventListener('keydown', handleEsc);
}

// ===== FUNCIONES DEL FOOTER =====
function initializeFooterLinks() {
    // Enlaces de filtrado por década
    const decadeLinks = document.querySelectorAll('a[data-decade]');
    decadeLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const decade = this.dataset.decade;
            filterTimeline(decade);
            
            // Scroll al timeline
            document.querySelector('.main-timeline').scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
}

// ===== FUNCIONES DE UTILIDAD =====
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span style="font-size: 1.5rem;">
            ${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}
        </span>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ===== EFECTOS ESPECIALES =====
function initializeSpecialEffects() {
    // Efecto parallax para el hero
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroOverlay = document.querySelector('.hero-overlay');
        
        if (heroOverlay) {
            heroOverlay.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Contador animado para estadísticas
    const animateCounters = () => {
        const counters = document.querySelectorAll('.stat-number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current) + (counter.textContent.includes('+') ? '+' : '');
                    requestAnimationFrame(updateCounter);
                }
            };
            
            updateCounter();
        });
    };
    
    // Ejecutar contadores cuando sean visibles
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.disconnect();
            }
        });
    });
    
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        statsObserver.observe(heroStats);
    }
}

// ===== SCROLL SUAVE =====
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const target = document.querySelector(targetId);
            if (target) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== LIMPIEZA AL SALIR =====
window.addEventListener('beforeunload', function() {
    clearInterval(awardsInterval);
});

// ===== FUNCIONES EXPORTADAS PARA EL FOOTER =====
window.filterTimeline = filterTimeline;
window.nextAward = nextAward;
window.prevAward = prevAward;