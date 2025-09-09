// ===== PRODUCTOS.JS - FUNCIONALIDAD DEL CATÁLOGO =====

// ===== VARIABLES GLOBALES =====
let allProducts = [];
let filteredProducts = [];
let currentFilters = {
    percentage: 'all',
    origin: 'all',
    awards: 'all'
};
let currentSort = 'name';
let currentPage = 1;
const productsPerPage = 9;
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// ===== BASE DE DATOS DE PRODUCTOS =====
const productsDatabase = [
    {
        id: 'andino-70-huila',
        name: 'Andino 70% Huila',
        origin: 'huila',
        percentage: '70',
        category: 'negro',
        description: 'Chocolate negro con notas florales y frutales del mejor cacao del Huila. Cultivado a 1,200m de altitud en las laderas andinas.',
        longDescription: 'Este chocolate premium representa la esencia del cacao huilense. Cultivado en las montañas del departamento del Huila, a una altitud de 1,200 metros sobre el nivel del mar, desarrolla características únicas de sabor que lo distinguen internacionalmente.',
        prices: { usd: 24, eur: 22, cop: 95000 },
        image: '🍫',
        awards: false,
        isNew: true,
        isOrganic: true,
        flavors: ['Floral', 'Frutal', 'Cítrico', 'Nuez'],
        details: {
            'Peso': '100g',
            'Origen': 'Huila, Colombia',
            'Altitud': '1,200 msnm',
            'Proceso': 'Fermentación tradicional',
            'Ingredientes': 'Cacao, azúcar de caña',
            'Almacenamiento': 'Lugar fresco y seco',
            'Vida útil': '18 meses'
        }
    },
    {
        id: 'esmeralda-85-santander',
        name: 'Esmeralda 85% Santander',
        origin: 'santander',
        percentage: '85',
        category: 'negro',
        description: 'Intenso chocolate negro con personalidad robusta de las montañas santandereanas. Para paladares experimentados.',
        longDescription: 'Un chocolate de carácter intenso que refleja la tradición cacaotera de Santander. Con 85% de cacao, ofrece una experiencia sensorial profunda y compleja, ideal para los amantes del chocolate puro.',
        prices: { usd: 28, eur: 25, cop: 110000 },
        image: '🍫',
        awards: true,
        isNew: false,
        isOrganic: true,
        flavors: ['Intenso', 'Terroso', 'Especiado', 'Madera'],
        details: {
            'Peso': '100g',
            'Origen': 'Santander, Colombia',
            'Altitud': '800-1,500 msnm',
            'Proceso': 'Fermentación extendida',
            'Ingredientes': 'Cacao, azúcar mínima',
            'Almacenamiento': 'Lugar fresco y seco',
            'Vida útil': '24 meses'
        }
    },
    {
        id: 'dorado-blanco-amazonas',
        name: 'Dorado Blanco Amazonas',
        origin: 'amazonas',
        percentage: 'blanco',
        category: 'blanco',
        description: 'Chocolate blanco premium con manteca de cacao amazónico y vainilla orgánica. Suavidad excepcional.',
        longDescription: 'Elaborado con la más fina manteca de cacao de la selva amazónica colombiana. Su textura cremosa y sabor delicado lo convierten en una experiencia única de dulzura natural.',
        prices: { usd: 26, eur: 23, cop: 102000 },
        image: '🤍',
        awards: true,
        isNew: false,
        isOrganic: true,
        flavors: ['Vainilla', 'Cremoso', 'Dulce', 'Lácteo'],
        details: {
            'Peso': '100g',
            'Origen': 'Amazonas, Colombia',
            'Altitud': '200-500 msnm',
            'Proceso': 'Extracción en frío',
            'Ingredientes': 'Manteca de cacao, leche, vainilla',
            'Almacenamiento': 'Refrigerado preferiblemente',
            'Vida útil': '12 meses'
        }
    },
    {
        id: 'negro-premium-70-huila',
        name: 'Negro Premium 70% Huila',
        origin: 'huila',
        percentage: '70',
        category: 'negro',
        description: 'Edición especial con cacao seleccionado de fincas familiares del Huila. Notas complejas y equilibradas.',
        longDescription: 'Una selección especial de granos de cacao provenientes de fincas familiares certificadas en el Huila. Proceso artesanal que preserva todas las características organolépticas del terroir.',
        prices: { usd: 32, eur: 29, cop: 125000 },
        image: '🍫',
        awards: true,
        isNew: true,
        isOrganic: true,
        flavors: ['Equilibrado', 'Frutal', 'Chocolate', 'Caramelo'],
        details: {
            'Peso': '80g',
            'Origen': 'Huila, Colombia',
            'Altitud': '1,400 msnm',
            'Proceso': 'Selección manual',
            'Ingredientes': 'Cacao fino, azúcar orgánica',
            'Almacenamiento': 'Temperatura controlada',
            'Vida útil': '20 meses'
        }
    },
    {
        id: 'leche-artesanal-santander',
        name: 'Leche Artesanal Santander',
        origin: 'santander',
        percentage: '45',
        category: 'leche',
        description: 'Chocolate con leche cremoso elaborado con cacao santandereano y leche fresca de la región.',
        longDescription: 'La perfecta combinación entre el cacao robusto de Santander y la leche fresca de ganaderías locales. Un chocolate suave y cremoso que mantiene la personalidad del cacao.',
        prices: { usd: 22, eur: 20, cop: 88000 },
        image: '🥛',
        awards: false,
        isNew: false,
        isOrganic: false,
        flavors: ['Cremoso', 'Lácteo', 'Suave', 'Dulce'],
        details: {
            'Peso': '100g',
            'Origen': 'Santander, Colombia',
            'Altitud': '1,000 msnm',
            'Proceso': 'Conchado tradicional',
            'Ingredientes': 'Cacao, leche fresca, azúcar',
            'Almacenamiento': 'Lugar fresco',
            'Vida útil': '16 meses'
        }
    },
    {
        id: 'amazonia-wild-75',
        name: 'Amazonia Wild 75%',
        origin: 'amazonas',
        percentage: '75',
        category: 'negro',
        description: 'Cacao silvestre de la Amazonia colombiana. Sabor único e irrepetible de la selva tropical.',
        longDescription: 'Cacao recolectado de árboles silvestres centenarios en la profundidad de la selva amazónica. Un chocolate que cuenta la historia de la biodiversidad colombiana en cada bocado.',
        prices: { usd: 35, eur: 32, cop: 140000 },
        image: '🌿',
        awards: true,
        isNew: true,
        isOrganic: true,
        flavors: ['Selvático', 'Complejo', 'Herbal', 'Exótico'],
        details: {
            'Peso': '90g',
            'Origen': 'Amazonas, Colombia',
            'Altitud': '300 msnm',
            'Proceso': 'Recolección silvestre',
            'Ingredientes': 'Cacao silvestre, azúcar de caña',
            'Almacenamiento': 'Ambiente controlado',
            'Vida útil': '22 meses'
        }
    },
    {
        id: 'ruby-especial-huila',
        name: 'Ruby Especial Huila',
        origin: 'huila',
        percentage: 'ruby',
        category: 'ruby',
        description: 'Chocolate Ruby rosado natural con notas afrutadas. Una experiencia visual y gustativa única.',
        longDescription: 'El primer chocolate Ruby producido en Colombia. Su color rosado natural proviene de granos especiales de cacao del Huila, procesados con técnicas innovadoras que preservan los precursores naturales.',
        prices: { usd: 38, eur: 35, cop: 150000 },
        image: '🌸',
        awards: true,
        isNew: true,
        isOrganic: true,
        flavors: ['Afrutado', 'Ácido', 'Berry', 'Floral'],
        details: {
            'Peso': '70g',
            'Origen': 'Huila, Colombia',
            'Altitud': '1,300 msnm',
            'Proceso': 'Técnica Ruby',
            'Ingredientes': 'Cacao Ruby, azúcar, leche',
            'Almacenamiento': 'Refrigerado',
            'Vida útil': '14 meses'
        }
    },
    {
        id: 'trinitario-85-santander',
        name: 'Trinitario 85% Santander',
        origin: 'santander',
        percentage: '85',
        category: 'negro',
        description: 'Variedad Trinitario pura de Santander. Chocolate para conocedores con complejidad excepcional.',
        longDescription: 'Elaborado exclusivamente con cacao de la variedad Trinitario, considerada la más fina del mundo. Este chocolate representa la máxima expresión del cacao santandereano.',
        prices: { usd: 42, eur: 38, cop: 165000 },
        image: '👑',
        awards: true,
        isNew: false,
        isOrganic: true,
        flavors: ['Noble', 'Complejo', 'Elegante', 'Persistente'],
        details: {
            'Peso': '75g',
            'Origen': 'Santander, Colombia',
            'Altitud': '1,200 msnm',
            'Proceso': 'Selección varietal',
            'Ingredientes': 'Cacao Trinitario, azúcar mínima',
            'Almacenamiento': 'Condiciones óptimas',
            'Vida útil': '30 meses'
        }
    },
    {
        id: 'blanco-vainilla-amazonas',
        name: 'Blanco Vainilla Amazonas',
        origin: 'amazonas',
        percentage: 'blanco',
        category: 'blanco',
        description: 'Chocolate blanco con vainilla silvestre amazónica. Aroma y sabor intensos de la selva.',
        longDescription: 'Manteca de cacao amazónico combinado con vainilla silvestre recolectada por comunidades indígenas. Un homenaje a los sabores ancestrales de la selva colombiana.',
        prices: { usd: 29, eur: 26, cop: 115000 },
        image: '🌿',
        awards: false,
        isNew: false,
        isOrganic: true,
        flavors: ['Vainilla intensa', 'Cremoso', 'Aromático', 'Exótico'],
        details: {
            'Peso': '85g',
            'Origen': 'Amazonas, Colombia',
            'Altitud': '250 msnm',
            'Proceso': 'Extracción tradicional',
            'Ingredientes': 'Manteca cacao, vainilla silvestre',
            'Almacenamiento': 'Fresco y seco',
            'Vida útil': '15 meses'
        }
    }
];

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initializeProducts();
    initializeFilters();
    initializeSort();
    initializeNavbar();
    updateCartCount();
});

// ===== FUNCIONES DE INICIALIZACIÓN =====
function initializeProducts() {
    allProducts = [...productsDatabase];
    filteredProducts = [...allProducts];
    renderProducts();
    renderPagination();
}

function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const clearFiltersBtn = document.getElementById('clearFilters');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const filterType = this.dataset.type;
            const filterValue = this.dataset.filter;
            
            // Remover active de otros botones del mismo tipo
            document.querySelectorAll(`[data-type="${filterType}"]`).forEach(b => {
                b.classList.remove('active');
            });
            
            // Agregar active al botón clickeado
            this.classList.add('active', 'changing');
            setTimeout(() => this.classList.remove('changing'), 300);
            
            // Actualizar filtros
            currentFilters[filterType] = filterValue;
            applyFilters();
        });
    });
    
    clearFiltersBtn.addEventListener('click', clearAllFilters);
}

function initializeSort() {
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', function() {
        currentSort = this.value;
        applySort();
    });
}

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
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
    
    navLinks.addEventListener('click', function() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
}

// ===== FUNCIONES DE FILTRADO =====
function applyFilters() {
    filteredProducts = allProducts.filter(product => {
        const percentageMatch = currentFilters.percentage === 'all' || 
                               product.percentage === currentFilters.percentage;
        const originMatch = currentFilters.origin === 'all' || 
                           product.origin === currentFilters.origin;
        const awardsMatch = currentFilters.awards === 'all' || 
                           (currentFilters.awards === 'award' && product.awards);
        
        return percentageMatch && originMatch && awardsMatch;
    });
    
    applySort();
    currentPage = 1;
    renderProducts();
    renderPagination();
    updateResultsCount();
}

function applySort() {
    filteredProducts.sort((a, b) => {
        switch(currentSort) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'price-low':
                return a.prices.usd - b.prices.usd;
            case 'price-high':
                return b.prices.usd - a.prices.usd;
            case 'percentage':
                const aPerc = a.percentage === 'blanco' ? 0 : parseInt(a.percentage);
                const bPerc = b.percentage === 'blanco' ? 0 : parseInt(b.percentage);
                return bPerc - aPerc;
            default:
                return 0;
        }
    });
}

function clearAllFilters() {
    currentFilters = {
        percentage: 'all',
        origin: 'all',
        awards: 'all'
    };
    
    // Resetear botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === 'all') {
            btn.classList.add('active');
        }
    });
    
    // Resetear select
    document.getElementById('sortSelect').value = 'name';
    currentSort = 'name';
    
    applyFilters();
}

function updateResultsCount() {
    const count = filteredProducts.length;
    const resultsText = count === 1 ? 'producto encontrado' : 'productos encontrados';
    document.getElementById('resultsCount').textContent = `${count} ${resultsText}`;
}

// ===== FUNCIONES DE RENDERIZADO =====
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    const startIndex = (currentPage - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = filteredProducts.slice(startIndex, endIndex);
    
    if (productsToShow.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">🍫</div>
                <h3>No encontramos productos</h3>
                <p>Intenta ajustar tus filtros para encontrar más opciones</p>
                <button class="clear-filters" onclick="clearAllFilters()">Limpiar filtros</button>
            </div>
        `;
        return;
    }
    
    productsGrid.innerHTML = productsToShow.map(product => `
        <div class="product-card loading" onclick="openProductModal('${product.id}')" data-product-id="${product.id}">
            <div class="product-image" data-emoji="${product.image}"></div>
            <div class="product-badges">
                ${product.awards ? '<span class="badge award">🏆 Premio</span>' : ''}
                ${product.isNew ? '<span class="badge new">Nuevo</span>' : ''}
                ${product.isOrganic ? '<span class="badge organic">Orgánico</span>' : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <div class="product-origin">📍 ${capitalizeFirstLetter(product.origin)}, Colombia</div>
                <p class="product-description">${product.description}</p>
                <div class="product-percentage">
                    ${product.percentage === 'blanco' ? 'Chocolate Blanco' : 
                      product.percentage === 'ruby' ? 'Chocolate Ruby' : 
                      product.percentage + '% Cacao'}
                </div>
                <div class="product-prices">
                    <div class="price usd">$${product.prices.usd} USD</div>
                    <div class="price eur">€${product.prices.eur} EUR</div>
                    <div class="price cop">$${product.prices.cop.toLocaleString()} COP</div>
                </div>
                <button class="add-to-cart" onclick="event.stopPropagation(); addToCart('${product.id}', ${product.prices.usd})">
                    Agregar al carrito
                </button>
            </div>
        </div>
    `).join('');
    
    // Animar entrada de productos
    setTimeout(() => {
        document.querySelectorAll('.product-card.loading').forEach((card, index) => {
            setTimeout(() => {
                card.classList.remove('loading');
                card.classList.add('loaded');
            }, index * 100);
        });
    }, 100);
}

function renderPagination() {
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
    const pagination = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    }
    
    pagination.style.display = 'flex';
    
    const prevBtn = pagination.querySelector('[data-page="prev"]');
    const nextBtn = pagination.querySelector('[data-page="next"]');
    const pageNumbers = pagination.querySelector('.page-numbers');
    
    // Botón anterior
    prevBtn.disabled = currentPage === 1;
    prevBtn.onclick = () => {
        if (currentPage > 1) {
            currentPage--;
            renderProducts();
            renderPagination();
            scrollToTop();
        }
    };
    
    // Botón siguiente
    nextBtn.disabled = currentPage === totalPages;
    nextBtn.onclick = () => {
        if (currentPage < totalPages) {
            currentPage++;
            renderProducts();
            renderPagination();
            scrollToTop();
        }
    };
    
    // Números de página
    pageNumbers.innerHTML = '';
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('button');
        pageBtn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.onclick = () => {
            currentPage = i;
            renderProducts();
            renderPagination();
            scrollToTop();
        };
        pageNumbers.appendChild(pageBtn);
    }
}

// ===== FUNCIONES DEL MODAL =====
function openProductModal(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('productModal');
    
    // Llenar información del modal
    document.getElementById('modalTitle').textContent = product.name;
    document.getElementById('modalImage').dataset.emoji = product.image;
    document.getElementById('modalDescription').textContent = product.longDescription;
    
    // Badges
    const badges = [];
    if (product.awards) badges.push('<span class="badge award">🏆 Premio</span>');
    if (product.isNew) badges.push('<span class="badge new">Nuevo</span>');
    if (product.isOrganic) badges.push('<span class="badge organic">Orgánico</span>');
    document.getElementById('modalBadges').innerHTML = badges.join('');
    
    // Notas de sabor
    const flavorsHtml = product.flavors.map(flavor => 
        `<span class="flavor-tag">${flavor}</span>`
    ).join('');
    document.getElementById('modalFlavors').innerHTML = `<div class="flavor-tags">${flavorsHtml}</div>`;
    
    // Precios
    document.getElementById('modalPrices').innerHTML = `
        <div class="modal-price usd">$${product.prices.usd} USD</div>
        <div class="modal-price eur">€${product.prices.eur} EUR</div>
        <div class="modal-price cop">$${product.prices.cop.toLocaleString()} COP</div>
    `;
    
    // Detalles del producto
    const detailsHtml = Object.entries(product.details).map(([key, value]) => 
        `<li><strong>${key}:</strong> <span>${value}</span></li>`
    ).join('');
    document.getElementById('modalDetails').innerHTML = detailsHtml;
    
    // Configurar botón de agregar al carrito
    const addToCartBtn = document.getElementById('addToCartModal');
    addToCartBtn.onclick = () => {
        const quantity = parseInt(document.getElementById('modalQuantity').value);
        addToCartFromModal(productId, product.prices.usd, quantity);
    };
    
    // Resetear cantidad
    document.getElementById('modalQuantity').value = 1;
    updateModalPrice(product.prices.usd);
    
    // Mostrar modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Cerrar modal
    const closeModal = () => {
        modal.classList.remove('active');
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

function changeQuantity(change) {
    const quantityInput = document.getElementById('modalQuantity');
    const currentValue = parseInt(quantityInput.value);
    const newValue = Math.max(1, Math.min(10, currentValue + change));
    quantityInput.value = newValue;
    
    // Actualizar precio total
    const productId = document.getElementById('modalTitle').textContent;
    const product = allProducts.find(p => p.name === productId);
    if (product) {
        updateModalPrice(product.prices.usd);
    }
}

function updateModalPrice(unitPrice) {
    const quantity = parseInt(document.getElementById('modalQuantity').value);
    const totalPrice = (unitPrice * quantity).toFixed(2);
    document.getElementById('totalPrice').textContent = totalPrice;
}

// ===== FUNCIONES DEL CARRITO =====
function addToCart(productId, price, quantity = 1) {
    const product = allProducts.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: price,
            quantity: quantity,
            image: product.image,
            origin: product.origin
        });
    }
    
    updateCartCount();
    saveCart();
    showAddToCartAnimation(product.name);
    
    // Animar card del producto
    const productCard = document.querySelector(`[data-product-id="${productId}"]`);
    if (productCard) {
        productCard.classList.add('adding-to-cart');
        setTimeout(() => productCard.classList.remove('adding-to-cart'), 600);
    }
}

function addToCartFromModal(productId, price, quantity) {
    addToCart(productId, price, quantity);
    
    // Cerrar modal después de agregar
    setTimeout(() => {
        document.getElementById('productModal').classList.remove('active');
        document.body.style.overflow = 'auto';
    }, 1500);
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = totalItems;
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function showAddToCartAnimation(productName) {
    // Crear notificación
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem;">
            <span style="font-size: 1.5rem;">✅</span>
            <div>
                <strong>¡Agregado al carrito!</strong><br>
                <small>${productName}</small>
            </div>
        </div>
    `;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--verde-esmeralda);
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: var(--shadow-strong);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    // Remover notificación
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== FUNCIONES DE UTILIDAD =====
function capitalizeFirstLetter(string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function filterProducts(filterValue, filterType) {
    // Función para filtrar productos desde enlaces externos (footer)
    currentFilters[filterType] = filterValue;
    
    // Actualizar botones activos
    document.querySelectorAll(`[data-type="${filterType}"]`).forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === filterValue) {
            btn.classList.add('active');
        }
    });
    
    applyFilters();
    scrollToTop();
}

// ===== EFECTOS VISUALES ADICIONALES =====
function initializeVisualEffects() {
    // Efecto de parallax en scroll
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroOverlay = document.querySelector('.hero-overlay');
        
        if (heroOverlay) {
            heroOverlay.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
    
    // Observador de intersección para animaciones
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animaciones
    const animatedElements = document.querySelectorAll('.product-card, .filter-group');
    animatedElements.forEach(el => observer.observe(el));
}

// ===== BÚSQUEDA EN TIEMPO REAL =====
function initializeSearch() {
    // Crear campo de búsqueda dinámicamente
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-container';
    searchContainer.innerHTML = `
        <input type="search" id="searchInput" placeholder="Buscar chocolates..." class="search-input">
        <span class="search-icon">🔍</span>
    `;
    
    // Insertar antes de los filtros
    const filtersSection = document.querySelector('.filters-container');
    filtersSection.parentNode.insertBefore(searchContainer, filtersSection);
    
    // Funcionalidad de búsqueda
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            const searchTerm = this.value.toLowerCase().trim();
            
            if (searchTerm === '') {
                filteredProducts = allProducts.filter(product => {
                    const percentageMatch = currentFilters.percentage === 'all' || 
                                           product.percentage === currentFilters.percentage;
                    const originMatch = currentFilters.origin === 'all' || 
                                       product.origin === currentFilters.origin;
                    const awardsMatch = currentFilters.awards === 'all' || 
                                       (currentFilters.awards === 'award' && product.awards);
                    
                    return percentageMatch && originMatch && awardsMatch;
                });
            } else {
                filteredProducts = allProducts.filter(product => {
                    const nameMatch = product.name.toLowerCase().includes(searchTerm);
                    const descriptionMatch = product.description.toLowerCase().includes(searchTerm);
                    const originMatch = product.origin.toLowerCase().includes(searchTerm);
                    const flavorMatch = product.flavors.some(flavor => 
                        flavor.toLowerCase().includes(searchTerm)
                    );
                    
                    return nameMatch || descriptionMatch || originMatch || flavorMatch;
                });
            }
            
            applySort();
            currentPage = 1;
            renderProducts();
            renderPagination();
            updateResultsCount();
        }, 300);
    });
}

// ===== COMPARADOR DE PRODUCTOS =====
let compareList = [];

function initializeCompareFeature() {
    // Agregar botón de comparar a cada producto
    const style = document.createElement('style');
    style.textContent = `
        .compare-btn {
            position: absolute;
            top: 10px;
            right: 10px;
            width: 35px;
            height: 35px;
            background: rgba(255, 255, 255, 0.9);
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 1.2rem;
            transition: all 0.3s ease;
            z-index: 2;
        }
        
        .compare-btn:hover {
            background: white;
            transform: scale(1.1);
        }
        
        .compare-btn.active {
            background: var(--dorado-lujo);
            color: white;
        }
        
        .compare-panel {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: var(--marron-cacao);
            color: white;
            padding: 1rem;
            transform: translateY(100%);
            transition: transform 0.3s ease;
            z-index: 1000;
        }
        
        .compare-panel.active {
            transform: translateY(0);
        }
        
        .search-container {
            margin-bottom: 2rem;
            position: relative;
        }
        
        .search-input {
            width: 100%;
            padding: 1rem 1rem 1rem 3rem;
            border: 2px solid var(--marron-claro);
            border-radius: 25px;
            font-size: 1rem;
            background: white;
            color: var(--marron-cacao);
            transition: all 0.3s ease;
        }
        
        .search-input:focus {
            outline: none;
            border-color: var(--dorado-lujo);
            box-shadow: var(--shadow-soft);
        }
        
        .search-icon {
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            font-size: 1.2rem;
            color: var(--marron-claro);
        }
    `;
    document.head.appendChild(style);
    
    // Crear panel de comparación
    const comparePanel = document.createElement('div');
    comparePanel.className = 'compare-panel';
    comparePanel.id = 'comparePanel';
    comparePanel.innerHTML = `
        <div class="container">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <div>
                    <strong>Comparar productos (<span id="compareCount">0</span>/3)</strong>
                </div>
                <div>
                    <button onclick="showComparison()" class="cta-button" style="margin-right: 1rem;" disabled id="compareBtn">
                        Ver Comparación
                    </button>
                    <button onclick="clearComparison()" style="background: var(--rojo-pasion); border: none; color: white; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer;">
                        Limpiar
                    </button>
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(comparePanel);
}

function toggleCompare(productId) {
    const index = compareList.indexOf(productId);
    const compareBtn = document.querySelector(`[data-product-id="${productId}"] .compare-btn`);
    
    if (index > -1) {
        compareList.splice(index, 1);
        compareBtn.classList.remove('active');
        compareBtn.innerHTML = '⚖️';
    } else if (compareList.length < 3) {
        compareList.push(productId);
        compareBtn.classList.add('active');
        compareBtn.innerHTML = '✓';
    } else {
        showNotification('Solo puedes comparar hasta 3 productos', 'warning');
        return;
    }
    
    updateComparePanel();
}

function updateComparePanel() {
    const panel = document.getElementById('comparePanel');
    const countElement = document.getElementById('compareCount');
    const compareBtn = document.getElementById('compareBtn');
    
    countElement.textContent = compareList.length;
    compareBtn.disabled = compareList.length < 2;
    
    if (compareList.length > 0) {
        panel.classList.add('active');
    } else {
        panel.classList.remove('active');
    }
}

function clearComparison() {
    compareList = [];
    document.querySelectorAll('.compare-btn').forEach(btn => {
        btn.classList.remove('active');
        btn.innerHTML = '⚖️';
    });
    updateComparePanel();
}

function showComparison() {
    if (compareList.length < 2) return;
    
    const compareProducts = compareList.map(id => allProducts.find(p => p.id === id));
    const comparisonHtml = generateComparisonTable(compareProducts);
    
    // Crear modal de comparación
    const modal = document.createElement('div');
    modal.className = 'product-modal active';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content" style="width: 95%; max-width: 1200px;">
            <button class="modal-close">&times;</button>
            <div style="padding: 2rem; max-height: 90vh; overflow-y: auto;">
                <h2 style="text-align: center; margin-bottom: 2rem; font-family: var(--font-heading);">
                    Comparación de Productos
                </h2>
                ${comparisonHtml}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    // Cerrar modal
    const closeModal = () => {
        document.body.removeChild(modal);
        document.body.style.overflow = 'auto';
    };
    
    modal.querySelector('.modal-close').onclick = closeModal;
    modal.querySelector('.modal-overlay').onclick = closeModal;
}

function generateComparisonTable(products) {
    return `
        <div style="overflow-x: auto;">
            <table style="width: 100%; border-collapse: collapse; background: white; border-radius: 10px; overflow: hidden;">
                <thead>
                    <tr style="background: var(--marron-cacao); color: white;">
                        <th style="padding: 1rem; text-align: left;">Característica</th>
                        ${products.map(p => `<th style="padding: 1rem; text-align: center;">${p.name}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    <tr style="border-bottom: 1px solid var(--crema);">
                        <td style="padding: 1rem; font-weight: 600;">Imagen</td>
                        ${products.map(p => `<td style="padding: 1rem; text-align: center; font-size: 3rem;">${p.image}</td>`).join('')}
                    </tr>
                    <tr style="border-bottom: 1px solid var(--crema);">
                        <td style="padding: 1rem; font-weight: 600;">Origen</td>
                        ${products.map(p => `<td style="padding: 1rem; text-align: center;">${capitalizeFirstLetter(p.origin)}</td>`).join('')}
                    </tr>
                    <tr style="border-bottom: 1px solid var(--crema);">
                        <td style="padding: 1rem; font-weight: 600;">% Cacao</td>
                        ${products.map(p => `<td style="padding: 1rem; text-align: center;">${p.percentage === 'blanco' ? 'Chocolate Blanco' : p.percentage + '%'}</td>`).join('')}
                    </tr>
                    <tr style="border-bottom: 1px solid var(--crema);">
                        <td style="padding: 1rem; font-weight: 600;">Precio (USD)</td>
                        ${products.map(p => `<td style="padding: 1rem; text-align: center; color: var(--verde-esmeralda); font-weight: 600;">${p.prices.usd}</td>`).join('')}
                    </tr>
                    <tr style="border-bottom: 1px solid var(--crema);">
                        <td style="padding: 1rem; font-weight: 600;">Notas de Sabor</td>
                        ${products.map(p => `<td style="padding: 1rem; text-align: center;"><div style="display: flex; flex-wrap: wrap; gap: 0.3rem; justify-content: center;">${p.flavors.map(f => `<span style="background: var(--crema); padding: 0.2rem 0.5rem; border-radius: 10px; font-size: 0.8rem;">${f}</span>`).join('')}</div></td>`).join('')}
                    </tr>
                    <tr style="border-bottom: 1px solid var(--crema);">
                        <td style="padding: 1rem; font-weight: 600;">Premios</td>
                        ${products.map(p => `<td style="padding: 1rem; text-align: center;">${p.awards ? '🏆 Sí' : '❌ No'}</td>`).join('')}
                    </tr>
                    <tr>
                        <td style="padding: 1rem; font-weight: 600;">Acciones</td>
                        ${products.map(p => `<td style="padding: 1rem; text-align: center;"><button onclick="addToCart('${p.id}', ${p.prices.usd})" style="background: var(--verde-esmeralda); color: white; border: none; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer;">Agregar al Carrito</button></td>`).join('')}
                    </tr>
                </tbody>
            </table>
        </div>
    `;
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.innerHTML = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        color: white;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        background: ${type === 'warning' ? 'var(--rojo-pasion)' : 'var(--verde-esmeralda)'};
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ===== INICIALIZACIÓN COMPLETA =====
document.addEventListener('DOMContentLoaded', function() {
    initializeProducts();
    initializeFilters();
    initializeSort();
    initializeNavbar();
    initializeSearch();
    initializeCompareFeature();
    initializeVisualEffects();
    updateCartCount();
    
    // Agregar botones de comparar a productos cuando se rendericen
    const originalRenderProducts = renderProducts;
    renderProducts = function() {
        originalRenderProducts.call(this);
        
        // Agregar botones de comparar
        document.querySelectorAll('.product-card').forEach(card => {
            const productId = card.dataset.productId;
            const compareBtn = document.createElement('button');
            compareBtn.className = 'compare-btn';
            compareBtn.innerHTML = '⚖️';
            compareBtn.onclick = (e) => {
                e.stopPropagation();
                toggleCompare(productId);
            };
            card.appendChild(compareBtn);
        });
    };
    
    // Re-renderizar productos con los nuevos botones
    renderProducts();
});

// ===== ANIMACIONES CSS ADICIONALES =====
const additionalStyles = `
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

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);