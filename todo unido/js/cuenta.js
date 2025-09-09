// ===== VARIABLES GLOBALES =====
let isLoggedIn = JSON.parse(localStorage.getItem('isLoggedIn')) || false;
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Datos simulados del usuario
const mockUserData = {
    id: 1,
    firstName: 'María',
    lastName: 'González',
    email: 'maria.gonzalez@email.com',
    birthDate: '1990-05-15',
    country: 'CO',
    memberSince: '2023-03-15',
    loyaltyPoints: 150,
    totalOrders: 5,
    totalSpent: 245,
    favoriteChocolate: '70% Huila',
    avatar: '👩',
    orders: [
        {
            id: 'CA20250115001',
            date: '2025-01-15',
            status: 'delivered',
            total: 89,
            items: ['Andino 70% Huila', 'Esmeralda 85% Santander']
        },
        {
            id: 'CA20250110002',
            date: '2025-01-10',
            status: 'shipped',
            total: 156,
            items: ['Dorado Blanco Amazonas', 'Set Regalo Premium']
        }
    ],
    favorites: [
        { id: 'andino-70-huila', name: 'Andino 70% Huila', price: 24, image: '🍫' },
        { id: 'esmeralda-85-santander', name: 'Esmeralda 85% Santander', price: 28, image: '🍫' }
    ],
    addresses: [
        {
            id: 1,
            type: 'home',
            name: 'Casa',
            address: 'Calle 123 #45-67',
            city: 'Bogotá',
            country: 'Colombia',
            isDefault: true
        }
    ]
};

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initializeNavbar();
    initializeAccount();
    setupEventListeners();
    updateCartCount();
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
    
    // Carrito click
    const cartIcon = document.getElementById('cartIcon');
    if (cartIcon) {
        cartIcon.addEventListener('click', function() {
            window.location.href = 'carrito.html';
        });
    }
}

function initializeAccount() {
    if (isLoggedIn && currentUser) {
        showUserDashboard();
    } else {
        showAuthContainer();
    }
}

function setupEventListeners() {
    // Auth tabs
    const authTabs = document.querySelectorAll('.auth-tab');
    authTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabType = this.dataset.tab;
            showAuthTab(tabType);
        });
    });
    
    // Auth forms
    const loginForm = document.getElementById('emailLoginForm');
    const registerForm = document.getElementById('emailRegisterForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    // Password toggles
    const toggleLoginPassword = document.getElementById('toggleLoginPassword');
    const toggleRegisterPassword = document.getElementById('toggleRegisterPassword');
    
    if (toggleLoginPassword) {
        toggleLoginPassword.addEventListener('click', function() {
            togglePassword('loginPassword', this);
        });
    }
    
    if (toggleRegisterPassword) {
        toggleRegisterPassword.addEventListener('click', function() {
            togglePassword('registerPassword', this);
        });
    }
    
    // Password strength checker
    const registerPassword = document.getElementById('registerPassword');
    if (registerPassword) {
        registerPassword.addEventListener('input', checkPasswordStrength);
    }
    
    // Dashboard navigation
    const dashboardTabs = document.querySelectorAll('.nav-tab');
    dashboardTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const section = this.dataset.section;
            showDashboardSection(section);
        });
    });
    
    // Forgot password modal
    const forgotPasswordLink = document.getElementById('forgotPasswordLink');
    const closeForgotPasswordModal = document.getElementById('closeForgotPasswordModal');
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            showForgotPasswordModal();
        });
    }
    
    if (closeForgotPasswordModal) {
        closeForgotPasswordModal.addEventListener('click', closeForgotPasswordModal);
    }
    
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPassword);
    }
    
    // Social login buttons
    const googleLogin = document.getElementById('googleLogin');
    const appleLogin = document.getElementById('appleLogin');
    const googleRegister = document.getElementById('googleRegister');
    const appleRegister = document.getElementById('appleRegister');
    
    if (googleLogin) googleLogin.addEventListener('click', loginWithGoogle);
    if (appleLogin) appleLogin.addEventListener('click', loginWithApple);
    if (googleRegister) googleRegister.addEventListener('click', registerWithGoogle);
    if (appleRegister) appleRegister.addEventListener('click', registerWithApple);
    
    // Dashboard actions
    const editProfileBtn = document.getElementById('editProfileBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (editProfileBtn) editProfileBtn.addEventListener('click', editProfile);
    if (logoutBtn) logoutBtn.addEventListener('click', logout);
    
    // Footer links
    const footerLoginLink = document.querySelector('.footer-login-link');
    const footerRegisterLink = document.querySelector('.footer-register-link');
    const termsLink = document.getElementById('termsLink');
    
    if (footerLoginLink) {
        footerLoginLink.addEventListener('click', function(e) {
            e.preventDefault();
            showAuthTab('login');
        });
    }
    
    if (footerRegisterLink) {
        footerRegisterLink.addEventListener('click', function(e) {
            e.preventDefault();
            showAuthTab('register');
        });
    }
    
    if (termsLink) {
        termsLink.addEventListener('click', function(e) {
            e.preventDefault();
            showTerms();
        });
    }
}

// ===== FUNCIONES DE AUTENTICACIÓN =====
function showAuthTab(tabType) {
    // Actualizar tabs
    document.querySelectorAll('.auth-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.tab === tabType) {
            tab.classList.add('active');
        }
    });
    
    // Mostrar formulario correspondiente
    document.querySelectorAll('.auth-form').forEach(form => {
        form.classList.remove('active');
    });
    
    const targetForm = tabType === 'login' ? 'loginForm' : 'registerForm';
    document.getElementById(targetForm).classList.add('active');
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validación básica
    if (!email || !password) {
        showNotification('Por favor completa todos los campos', 'error');
        return;
    }
    
    // Simular autenticación
    showLoadingButton(e.target.querySelector('button[type="submit"]'), 'Iniciando sesión...');
    
    setTimeout(() => {
        // Simular login exitoso
        currentUser = {
            ...mockUserData,
            email: email,
            rememberMe: rememberMe
        };
        
        isLoggedIn = true;
        localStorage.setItem('isLoggedIn', JSON.stringify(true));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showNotification('¡Bienvenido de vuelta!', 'success');
        showUserDashboard();
        
        resetLoadingButton(e.target.querySelector('button[type="submit"]'), 'Iniciar Sesión');
    }, 2000);
}

function handleRegister(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('registerFirstName').value;
    const lastName = document.getElementById('registerLastName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const birthDate = document.getElementById('birthDate').value;
    const country = document.getElementById('country').value;
    const acceptTerms = document.getElementById('acceptTerms').checked;
    const newsletter = document.getElementById('newsletter').checked;
    
    // Validaciones
    if (!firstName || !lastName || !email || !password || !confirmPassword || !birthDate || !country) {
        showNotification('Por favor completa todos los campos obligatorios', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Las contraseñas no coinciden', 'error');
        return;
    }
    
    if (password.length < 8) {
        showNotification('La contraseña debe tener al menos 8 caracteres', 'error');
        return;
    }
    
    if (!acceptTerms) {
        showNotification('Debes aceptar los términos y condiciones', 'error');
        return;
    }
    
    // Simular registro
    showLoadingButton(e.target.querySelector('button[type="submit"]'), 'Creando cuenta...');
    
    setTimeout(() => {
        currentUser = {
            id: Date.now(),
            firstName,
            lastName,
            email,
            birthDate,
            country,
            memberSince: new Date().toISOString().split('T')[0],
            loyaltyPoints: 0,
            totalOrders: 0,
            totalSpent: 0,
            favoriteChocolate: 'Por descubrir',
            avatar: firstName.charAt(0).toUpperCase() + lastName.charAt(0).toUpperCase(),
            newsletter,
            orders: [],
            favorites: [],
            addresses: []
        };
        
        isLoggedIn = true;
        localStorage.setItem('isLoggedIn', JSON.stringify(true));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showNotification('¡Cuenta creada exitosamente! Te damos la bienvenida', 'success');
        showUserDashboard();
        
        // Enviar regalo de bienvenida
        setTimeout(() => {
            showNotification('🎁 ¡Has recibido 50 puntos de bienvenida!', 'success');
            currentUser.loyaltyPoints = 50;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateLoyaltyDisplay();
        }, 3000);
        
        resetLoadingButton(e.target.querySelector('button[type="submit"]'), 'Crear Cuenta');
    }, 2500);
}

function handleForgotPassword(e) {
    e.preventDefault();
    
    const email = document.getElementById('forgotEmail').value;
    
    if (!email) {
        showNotification('Por favor ingresa tu email', 'error');
        return;
    }
    
    showLoadingButton(e.target.querySelector('button[type="submit"]'), 'Enviando...');
    
    setTimeout(() => {
        showNotification('Enlace de recuperación enviado a tu email', 'success');
        closeForgotPasswordModal();
        resetLoadingButton(e.target.querySelector('button[type="submit"]'), 'Enviar Enlace de Recuperación');
    }, 2000);
}

// ===== FUNCIONES DE LOGIN SOCIAL =====
function loginWithGoogle() {
    showNotification('Redirigiendo a Google...', 'info');
    
    // Simular login con Google
    setTimeout(() => {
        currentUser = {
            ...mockUserData,
            email: 'usuario@gmail.com',
            loginMethod: 'google'
        };
        
        isLoggedIn = true;
        localStorage.setItem('isLoggedIn', JSON.stringify(true));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showNotification('¡Sesión iniciada con Google!', 'success');
        showUserDashboard();
    }, 1500);
}

function loginWithApple() {
    showNotification('Redirigiendo a Apple...', 'info');
    
    // Simular login con Apple
    setTimeout(() => {
        currentUser = {
            ...mockUserData,
            email: 'usuario@icloud.com',
            loginMethod: 'apple'
        };
        
        isLoggedIn = true;
        localStorage.setItem('isLoggedIn', JSON.stringify(true));
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        showNotification('¡Sesión iniciada con Apple!', 'success');
        showUserDashboard();
    }, 1500);
}

function registerWithGoogle() {
    loginWithGoogle(); // Mismo proceso para registro social
}

function registerWithApple() {
    loginWithApple(); // Mismo proceso para registro social
}

// ===== FUNCIONES DEL DASHBOARD =====
function showUserDashboard() {
    document.getElementById('authContainer').style.display = 'none';
    document.getElementById('userDashboard').style.display = 'block';
    
    updateUserInfo();
    loadDashboardData();
}

function showAuthContainer() {
    document.getElementById('authContainer').style.display = 'block';
    document.getElementById('userDashboard').style.display = 'none';
}

function updateUserInfo() {
    if (!currentUser) return;
    
    document.getElementById('userAvatar').textContent = currentUser.avatar;
    document.getElementById('userName').textContent = currentUser.firstName;
    document.getElementById('memberSince').textContent = new Date(currentUser.memberSince).getFullYear();
    document.getElementById('loyaltyPoints').textContent = currentUser.loyaltyPoints;
    
    // Actualizar stats
    document.getElementById('totalOrders').textContent = currentUser.totalOrders;
    document.getElementById('totalSpent').textContent = `${currentUser.totalSpent}`;
    document.getElementById('favoriteChocolate').textContent = currentUser.favoriteChocolate;
    
    // Calcular días hasta cumpleaños
    const today = new Date();
    const birthDate = new Date(currentUser.birthDate);
    const nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
    
    if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
    }
    
    const daysUntilBirthday = Math.ceil((nextBirthday - today) / (1000 * 60 * 60 * 24));
    document.getElementById('nextBirthday').textContent = `${daysUntilBirthday} días`;
}

function loadDashboardData() {
    loadRecentOrders();
    loadRecommendations();
}

function showDashboardSection(sectionName) {
    // Actualizar tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.section === sectionName) {
            tab.classList.add('active');
        }
    });
    
    // Mostrar sección
    document.querySelectorAll('.dashboard-section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.getElementById(sectionName).classList.add('active');
}

function loadRecentOrders() {
    const recentOrdersList = document.getElementById('recentOrdersList');
    const recentOrders = currentUser.orders.slice(0, 3);
    
    if (recentOrders.length === 0) {
        recentOrdersList.innerHTML = '<p style="text-align: center; color: var(--marron-claro); padding: 2rem;">No tienes pedidos recientes</p>';
        return;
    }
    
    recentOrdersList.innerHTML = recentOrders.map(order => `
        <div class="order-item">
            <div class="order-info">
                <h4>Pedido #${order.id}</h4>
                <p>${formatDate(order.date)} • ${order.items.join(', ')} • ${order.total}</p>
            </div>
            <div class="order-status ${order.status}">${getStatusText(order.status)}</div>
        </div>
    `).join('');
}

function loadRecommendations() {
    const recommendationsGrid = document.getElementById('recommendationsGrid');
    
    const recommendations = [
        { id: 'special-edition', name: 'Edición Especial 2025', price: 35, image: '🌟' },
        { id: 'gift-box', name: 'Caja Regalo Premium', price: 89, image: '🎁' },
        { id: 'chocolate-caliente', name: 'Chocolate Caliente', price: 15, image: '☕' }
    ];
    
    recommendationsGrid.innerHTML = recommendations.map(item => `
        <div class="recommendation-item" onclick="addToCartFromRecommendation('${item.id}', ${item.price})">
            <div class="recommendation-image">${item.image}</div>
            <h4>${item.name}</h4>
            <div class="recommendation-price">${item.price}</div>
            <button class="recommendation-btn">Agregar al Carrito</button>
        </div>
    `).join('');
}

// ===== FUNCIONES DE UTILIDAD =====
function logout() {
    if (confirm('¿Estás seguro de que quieres cerrar sesión?')) {
        isLoggedIn = false;
        currentUser = null;
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('currentUser');
        
        showNotification('Sesión cerrada exitosamente', 'info');
        showAuthContainer();
        
        // Reset to login tab
        showAuthTab('login');
    }
}

function togglePassword(inputId, iconElement) {
    const input = document.getElementById(inputId);
    
    if (input.type === 'password') {
        input.type = 'text';
        iconElement.textContent = '🙈';
    } else {
        input.type = 'password';
        iconElement.textContent = '👁️';
    }
}

function checkPasswordStrength() {
    const password = document.getElementById('registerPassword').value;
    const strengthIndicator = document.getElementById('passwordStrength');
    
    if (!password) {
        strengthIndicator.className = 'password-strength';
        return;
    }
    
    let strength = 0;
    
    // Length check
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    
    // Character variety checks
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    // Set strength class
    if (strength <= 2) {
        strengthIndicator.className = 'password-strength weak';
    } else if (strength <= 3) {
        strengthIndicator.className = 'password-strength fair';
    } else if (strength <= 4) {
        strengthIndicator.className = 'password-strength good';
    } else {
        strengthIndicator.className = 'password-strength strong';
    }
}

function showForgotPasswordModal() {
    document.getElementById('forgotPasswordModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeForgotPasswordModal() {
    document.getElementById('forgotPasswordModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

function showLoadingButton(button, loadingText) {
    button.disabled = true;
    button.dataset.originalText = button.textContent;
    button.textContent = loadingText;
}

function resetLoadingButton(button, originalText) {
    button.disabled = false;
    button.textContent = originalText || button.dataset.originalText;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function getStatusText(status) {
    const statusMap = {
        'pending': 'Pendiente',
        'processing': 'En Proceso',
        'shipped': 'Enviado',
        'delivered': 'Entregado'
    };
    return statusMap[status] || status;
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 1rem;">
            <span style="font-size: 1.5rem;">
                ${type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️'}
            </span>
            <span>${message}</span>
        </div>
    `;
    
    const bgColor = type === 'success' ? 'var(--verde-esmeralda)' : 
                   type === 'error' ? 'var(--rojo-pasion)' : 'var(--dorado-lujo)';
    
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${bgColor};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        box-shadow: var(--shadow-strong);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ===== FUNCIONES DE INTERACCIÓN =====
function editProfile() {
    showDashboardSection('settings');
}

function addToCartFromRecommendation(productId, price) {
    // Simular agregar al carrito
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: getProductName(productId),
            price: price,
            quantity: 1,
            image: '🍫',
            origin: 'Colombia'
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Producto agregado al carrito', 'success');
}

function getProductName(productId) {
    const productNames = {
        'special-edition': 'Edición Especial 2025',
        'gift-box': 'Caja Regalo Premium',
        'chocolate-caliente': 'Chocolate Caliente'
    };
    return productNames[productId] || 'Producto';
}

function updateLoyaltyDisplay() {
    // Actualizar puntos en tiempo real
    if (currentUser) {
        document.getElementById('loyaltyPoints').textContent = currentUser.loyaltyPoints;
    }
}

function showTerms() {
    showNotification('Términos y condiciones se abrirán en una nueva ventana', 'info');
}

// ===== ESTILOS CSS ADICIONALES (inyectados) =====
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
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);