// ===== VARIABLES GLOBALES =====
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCurrency = 'usd';
let appliedCoupon = null;
let giftWrapCost = 0;
let shippingCost = 0;
let selectedShippingMethod = null;
let selectedCountry = null;

// Base de datos de productos (simplificada para el carrito)
const productsDB = {
    'andino-70-huila': {
        name: 'Andino 70% Huila',
        origin: 'Huila',
        image: '🍫',
        prices: { usd: 24, eur: 22, cop: 95000 }
    },
    'esmeralda-85-santander': {
        name: 'Esmeralda 85% Santander',
        origin: 'Santander',
        image: '🍫',
        prices: { usd: 28, eur: 25, cop: 110000 }
    },
    'dorado-blanco-amazonas': {
        name: 'Dorado Blanco Amazonas',
        origin: 'Amazonas',
        image: '🤍',
        prices: { usd: 26, eur: 23, cop: 102000 }
    }
};

// Productos relacionados
const relatedProducts = [
    {
        id: 'chocolate-caliente-premium',
        name: 'Chocolate Caliente Premium',
        price: { usd: 15, eur: 14, cop: 58000 },
        image: '☕'
    },
    {
        id: 'bombones-surtidos',
        name: 'Bombones Artesanales',
        price: { usd: 32, eur: 29, cop: 125000 },
        image: '🍬'
    },
    {
        id: 'miel-cacao',
        name: 'Miel de Cacao Orgánica',
        price: { usd: 18, eur: 16, cop: 72000 },
        image: '🍯'
    }
];

// Cupones disponibles
const availableCoupons = {
    'BIENVENIDO': { discount: 0.15, description: '15% descuento de bienvenida' },
    'CHOCOLATE2025': { discount: 0.20, description: '20% descuento especial' },
    'PREMIUM': { discount: 0.10, description: '10% descuento productos premium' },
    'ENVIOGRATIS': { discount: 0, freeShipping: true, description: 'Envío gratuito' }
};

// Tarifas de envío por país (en USD)
const shippingRates = {
    'CO': { standard: 5, express: 12, priority: 18 },
    'US': { standard: 15, express: 25, priority: 35 },
    'CA': { standard: 18, express: 28, priority: 40 },
    'MX': { standard: 12, express: 20, priority: 30 },
    'ES': { standard: 20, express: 35, priority: 50 },
    'FR': { standard: 22, express: 38, priority: 55 },
    'DE': { standard: 20, express: 35, priority: 50 },
    'IT': { standard: 25, express: 40, priority: 60 },
    'UK': { standard: 25, express: 40, priority: 60 },
    'JP': { standard: 30, express: 45, priority: 70 },
    'AU': { standard: 35, express: 50, priority: 80 },
    'BR': { standard: 15, express: 25, priority: 40 },
    'AR': { standard: 18, express: 30, priority: 45 },
    'CL': { standard: 20, express: 32, priority: 48 },
    'PE': { standard: 15, express: 25, priority: 38 }
};

// Conversion rates (relativos a USD)
const exchangeRates = {
    usd: 1,
    eur: 0.92,
    cop: 3950
};

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initializeNavbar();
    initializeCart();
    loadRelatedProducts();
    setupEventListeners();
});

// ===== FUNCIONES DE INICIALIZACIÓN =====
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
        
        navLinks.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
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

function initializeCart() {
    updateCartCount();
    renderCartItems();
    updateCartSummary();
    
    // Mostrar carrito vacío o con items
    const emptyCart = document.getElementById('emptyCart');
    const cartWithItems = document.getElementById('cartWithItems');
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartWithItems.style.display = 'none';
    } else {
        emptyCart.style.display = 'none';
        cartWithItems.style.display = 'block';
    }
}

function setupEventListeners() {
    // Event listeners para empaque regalo
    const giftWrapInputs = document.querySelectorAll('input[name="giftWrap"]');
    giftWrapInputs.forEach(input => {
        input.addEventListener('change', updateGiftWrap);
    });
    
    // Event listeners para métodos de envío
    document.addEventListener('change', function(e) {
        if (e.target.name === 'shippingMethod') {
            selectedShippingMethod = e.target.value;
            updateShippingCost();
            updateCartSummary();
        }
    });
    
    // Selector de país
    const shippingCountry = document.getElementById('shippingCountry');
    if (shippingCountry) {
        shippingCountry.addEventListener('change', calculateShipping);
    }
    
    // Selector de moneda
    const currencySelect = document.getElementById('currencySelect');
    if (currencySelect) {
        currencySelect.addEventListener('change', changeCurrency);
    }
    
    // Botón de aplicar cupón
    const applyCouponBtn = document.getElementById('applyCouponBtn');
    if (applyCouponBtn) {
        applyCouponBtn.addEventListener('click', applyCoupon);
    }
    
    // Botón de checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', proceedToCheckout);
    }
    
    // Botón de continuar comprando
    const continueShoppingBtn = document.getElementById('continueShoppingBtn');
    if (continueShoppingBtn) {
        continueShoppingBtn.addEventListener('click', function() {
            window.location.href = 'productos.html';
        });
    }
    
    // Botones de los modales
    setupModalEventListeners();
}

function setupModalEventListeners() {
    // Modal de checkout
    const closeCheckoutModal = document.getElementById('closeCheckoutModal');
    const backToCartBtn = document.getElementById('backToCartBtn');
    const shippingForm = document.getElementById('shippingForm');
    const backToShippingBtn = document.getElementById('backToShippingBtn');
    const completeOrderBtn = document.getElementById('completeOrderBtn');
    
    if (closeCheckoutModal) {
        closeCheckoutModal.addEventListener('click', closeCheckoutModalHandler);
    }
    
    if (backToCartBtn) {
        backToCartBtn.addEventListener('click', closeCheckoutModalHandler);
    }
    
    if (shippingForm) {
        shippingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            proceedToPayment();
        });
    }
    
    if (backToShippingBtn) {
        backToShippingBtn.addEventListener('click', goToShippingStep);
    }
    
    if (completeOrderBtn) {
        completeOrderBtn.addEventListener('click', processPayment);
    }
    
    // Modal de éxito
    const goToHomeBtn = document.getElementById('goToHomeBtn');
    const continueShoppingBtn2 = document.getElementById('continueShoppingBtn2');
    
    if (goToHomeBtn) {
        goToHomeBtn.addEventListener('click', goToHome);
    }
    
    if (continueShoppingBtn2) {
        continueShoppingBtn2.addEventListener('click', continueShopping);
    }
    
    // Métodos de pago
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    paymentMethods.forEach(method => {
        method.addEventListener('change', toggleCardForm);
    });
}

// ===== FUNCIONES DEL CARRITO =====
function renderCartItems() {
    const cartItemsContainer = document.getElementById('cartItems');
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: var(--marron-claro); padding: 2rem;">Tu carrito está vacío</p>';
        return;
    }
    
    cartItemsContainer.innerHTML = cart.map(item => {
        const product = productsDB[item.id];
        if (!product) return '';
        
        const unitPrice = product.prices[currentCurrency];
        const totalPrice = (unitPrice * item.quantity).toFixed(2);
        
        return `
            <div class="cart-item" data-product-id="${item.id}">
                <div class="item-image" data-emoji="${product.image}"></div>
                <div class="item-details">
                    <h4 class="item-name">${product.name}</h4>
                    <div class="item-origin">📍 ${product.origin}, Colombia</div>
                    <div class="item-price-unit">
                        ${formatPrice(unitPrice, currentCurrency)} por unidad
                    </div>
                </div>
                <div class="item-actions">
                    <div class="item-price-total">
                        ${formatPrice(totalPrice, currentCurrency)}
                    </div>
                    <div class="quantity-controls">
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">−</button>
                        <span class="qty-display">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart('${item.id}')" title="Eliminar producto">
                        🗑️
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function updateQuantity(productId, change) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex === -1) return;
    
    cart[itemIndex].quantity += change;
    
    if (cart[itemIndex].quantity <= 0) {
        cart.splice(itemIndex, 1);
    }
    
    saveCart();
    updateCartCount();
    renderCartItems();
    updateCartSummary();
    
    // Animación de actualización
    const cartItem = document.querySelector(`[data-product-id="${productId}"]`);
    if (cartItem) {
        cartItem.style.animation = 'pulse 0.3s ease';
        setTimeout(() => {
            cartItem.style.animation = '';
        }, 300);
    }
    
    // Verificar si el carrito está vacío
    if (cart.length === 0) {
        setTimeout(() => {
            document.getElementById('emptyCart').style.display = 'block';
            document.getElementById('cartWithItems').style.display = 'none';
        }, 300);
    }
}

function removeFromCart(productId) {
    if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
        const itemIndex = cart.findIndex(item => item.id === productId);
        if (itemIndex !== -1) {
            cart.splice(itemIndex, 1);
            saveCart();
            updateCartCount();
            renderCartItems();
            updateCartSummary();
            
            showNotification('Producto eliminado del carrito', 'info');
            
            // Verificar si el carrito está vacío
            if (cart.length === 0) {
                setTimeout(() => {
                    document.getElementById('emptyCart').style.display = 'block';
                    document.getElementById('cartWithItems').style.display = 'none';
                }, 300);
            }
        }
    }
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cartCount');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// ===== FUNCIONES DE PRECIOS Y MONEDAS =====
function changeCurrency() {
    const currencySelect = document.getElementById('currencySelect');
    currentCurrency = currencySelect.value;
    
    renderCartItems();
    updateCartSummary();
    updateRelatedProducts();
    
    // Guardar preferencia de moneda
    localStorage.setItem('preferredCurrency', currentCurrency);
    
    showNotification(`Moneda cambiada a ${currentCurrency.toUpperCase()}`, 'success');
}

function formatPrice(amount, currency) {
    const symbols = {
        usd: '$',
        eur: '€',
        cop: '$'
    };
    
    const formattedAmount = currency === 'cop' 
        ? Math.round(amount).toLocaleString() 
        : parseFloat(amount).toFixed(2);
    
    return `${symbols[currency]}${formattedAmount} ${currency.toUpperCase()}`;
}

function convertPrice(usdPrice, toCurrency) {
    return usdPrice / exchangeRates[toCurrency];
}

// ===== FUNCIONES DE CUPONES =====
function applyCoupon() {
    const couponInput = document.getElementById('couponInput');
    const couponCode = couponInput.value.trim().toUpperCase();
    const messageElement = document.getElementById('couponMessage');
    
    if (!couponCode) {
        showCouponMessage('Por favor ingresa un código de cupón', 'error');
        return;
    }
    
    if (availableCoupons[couponCode]) {
        appliedCoupon = availableCoupons[couponCode];
        appliedCoupon.code = couponCode;
        
        showCouponMessage(`¡Cupón aplicado! ${appliedCoupon.description}`, 'success');
        couponInput.value = '';
        couponInput.placeholder = `Cupón "${couponCode}" aplicado`;
        
        updateCartSummary();
    } else {
        showCouponMessage('Código de cupón no válido', 'error');
    }
}

function showCouponMessage(message, type) {
    const messageElement = document.getElementById('couponMessage');
    messageElement.textContent = message;
    messageElement.className = `coupon-message ${type}`;
    messageElement.style.display = 'block';
    
    setTimeout(() => {
        messageElement.style.display = 'none';
    }, 4000);
}

// ===== FUNCIONES DE EMPAQUE REGALO =====
function updateGiftWrap() {
    const selectedGiftWrap = document.querySelector('input[name="giftWrap"]:checked');
    const giftMessageDiv = document.getElementById('giftMessage');
    
    switch(selectedGiftWrap.value) {
        case 'none':
            giftWrapCost = 0;
            giftMessageDiv.style.display = 'none';
            break;
        case 'basic':
            giftWrapCost = 5;
            giftMessageDiv.style.display = 'block';
            break;
        case 'premium':
            giftWrapCost = 15;
            giftMessageDiv.style.display = 'block';
            break;
    }
    
    updateCartSummary();
}

// ===== FUNCIONES DE ENVÍO =====
function calculateShipping() {
    const countrySelect = document.getElementById('shippingCountry');
    const shippingOptionsDiv = document.getElementById('shippingOptions');
    
    selectedCountry = countrySelect.value;
    
    if (!selectedCountry) {
        shippingOptionsDiv.style.display = 'none';
        return;
    }
    
    const rates = shippingRates[selectedCountry];
    if (!rates) {
        shippingOptionsDiv.style.display = 'none';
        return;
    }
    
    // Actualizar precios de envío en la interfaz
    document.getElementById('standardPrice').textContent = formatPrice(rates.standard, currentCurrency);
    document.getElementById('expressPrice').textContent = formatPrice(rates.express, currentCurrency);
    document.getElementById('priorityPrice').textContent = formatPrice(rates.priority, currentCurrency);
    
    shippingOptionsDiv.style.display = 'block';
    
    // Seleccionar envío estándar por defecto
    const standardOption = document.querySelector('input[value="standard"]');
    standardOption.checked = true;
    selectedShippingMethod = 'standard';
    updateShippingCost();
    updateCartSummary();
}

function updateShippingCost() {
    if (!selectedCountry || !selectedShippingMethod) {
        shippingCost = 0;
        return;
    }
    
    const rates = shippingRates[selectedCountry];
    if (rates && rates[selectedShippingMethod]) {
        shippingCost = appliedCoupon && appliedCoupon.freeShipping ? 0 : rates[selectedShippingMethod];
    }
}

// ===== FUNCIONES DE RESUMEN =====
function updateCartSummary() {
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount(subtotal);
    const giftWrapConverted = convertPrice(giftWrapCost, currentCurrency);
    const shippingConverted = convertPrice(shippingCost, currentCurrency);
    const total = subtotal - discount + giftWrapConverted + shippingConverted;
    
    // Actualizar elementos del DOM
    updateElement('itemCount', cart.reduce((sum, item) => sum + item.quantity, 0));
    updateElement('subtotal', formatPrice(subtotal, currentCurrency));
    
    // Mostrar/ocultar descuento
    const discountRow = document.getElementById('discountRow');
    if (discount > 0) {
        discountRow.style.display = 'flex';
        updateElement('discount', `-${formatPrice(discount, currentCurrency)}`);
    } else {
        discountRow.style.display = 'none';
    }
    
    // Mostrar/ocultar empaque regalo
    const giftWrapRow = document.getElementById('giftWrapRow');
    if (giftWrapCost > 0) {
        giftWrapRow.style.display = 'flex';
        updateElement('giftWrapCost', formatPrice(giftWrapConverted, currentCurrency));
    } else {
        giftWrapRow.style.display = 'none';
    }
    
    // Actualizar envío
    const shippingElement = document.getElementById('shippingCost');
    if (shippingCost === 0 && selectedCountry) {
        shippingElement.textContent = appliedCoupon && appliedCoupon.freeShipping ? 'GRATIS' : 'GRATIS';
        shippingElement.style.color = 'var(--verde-esmeralda)';
    } else if (shippingCost > 0) {
        shippingElement.textContent = formatPrice(shippingConverted, currentCurrency);
        shippingElement.style.color = '';
    } else {
        shippingElement.textContent = 'Calculando...';
        shippingElement.style.color = 'var(--marron-claro)';
    }
    
    updateElement('totalAmount', formatPrice(total, currentCurrency));
    
    // Habilitar/deshabilitar botón de checkout
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
    }
}

function calculateSubtotal() {
    return cart.reduce((sum, item) => {
        const product = productsDB[item.id];
        if (product) {
            const price = convertPrice(product.prices.usd, currentCurrency);
            return sum + (price * item.quantity);
        }
        return sum;
    }, 0);
}

function calculateDiscount(subtotal) {
    if (!appliedCoupon) return 0;
    return subtotal * appliedCoupon.discount;
}

function updateElement(id, value) {
    const element = document.getElementById(id);
    if (element) {
        element.textContent = value;
    }
}

// ===== FUNCIONES DEL CHECKOUT =====
function proceedToCheckout() {
    if (cart.length === 0) {
        showNotification('Tu carrito está vacío', 'error');
        return;
    }
    
    if (!selectedCountry) {
        showNotification('Por favor selecciona un país para el envío', 'error');
        return;
    }
    
    // Actualizar paso del indicador
    updateStepIndicator(2);
    
    // Mostrar modal de checkout
    const checkoutModal = document.getElementById('checkoutModal');
    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCheckoutModalHandler() {
    const checkoutModal = document.getElementById('checkoutModal');
    checkoutModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    updateStepIndicator(1);
}

function proceedToPayment() {
    // Validar formulario de envío
    const form = document.getElementById('shippingForm');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }
    
    // Actualizar paso del indicador
    updateStepIndicator(3);
    
    // Cambiar a paso de pago
    document.getElementById('shippingStep').classList.remove('active');
    document.getElementById('paymentStep').classList.add('active');
    
    // Actualizar resumen final
    updateFinalOrderSummary();
}

function goToShippingStep() {
    updateStepIndicator(2);
    document.getElementById('paymentStep').classList.remove('active');
    document.getElementById('shippingStep').classList.add('active');
}

function updateStepIndicator(currentStep) {
    const steps = document.querySelectorAll('.cart-step-indicator .step');
    
    steps.forEach((step, index) => {
        if (index + 1 <= currentStep) {
            step.classList.add('active');
        } else {
            step.classList.remove('active');
        }
    });
}

function updateFinalOrderSummary() {
    const summaryElement = document.getElementById('finalOrderSummary');
    const subtotal = calculateSubtotal();
    const discount = calculateDiscount(subtotal);
    const giftWrapConverted = convertPrice(giftWrapCost, currentCurrency);
    const shippingConverted = convertPrice(shippingCost, currentCurrency);
    const total = subtotal - discount + giftWrapConverted + shippingConverted;
    
    summaryElement.innerHTML = `
        <div class="price-breakdown">
            <div class="price-row">
                <span>Subtotal (${cart.reduce((sum, item) => sum + item.quantity, 0)} productos)</span>
                <span>${formatPrice(subtotal, currentCurrency)}</span>
            </div>
            ${discount > 0 ? `
                <div class="price-row">
                    <span>Descuento (${appliedCoupon.code})</span>
                    <span class="discount-amount">-${formatPrice(discount, currentCurrency)}</span>
                </div>
            ` : ''}
            ${giftWrapCost > 0 ? `
                <div class="price-row">
                    <span>Empaque regalo</span>
                    <span>${formatPrice(giftWrapConverted, currentCurrency)}</span>
                </div>
            ` : ''}
            <div class="price-row">
                <span>Envío</span>
                <span>${shippingCost > 0 ? formatPrice(shippingConverted, currentCurrency) : 'GRATIS'}</span>
            </div>
            <div class="price-row total-row">
                <span>Total</span>
                <span>${formatPrice(total, currentCurrency)}</span>
            </div>
        </div>
    `;
    
    // Actualizar precio en botón final
    document.getElementById('finalTotal').textContent = formatPrice(total, currentCurrency);
}

function toggleCardForm() {
    const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked').value;
    const cardForm = document.getElementById('cardForm');
    
    if (selectedPayment === 'stripe') {
        cardForm.style.display = 'block';
        setupCardValidation();
    } else {
        cardForm.style.display = 'none';
    }
}

function setupCardValidation() {
    const cardNumber = document.getElementById('cardNumber');
    const cardExpiry = document.getElementById('cardExpiry');
    const cardCvc = document.getElementById('cardCvc');
    
    // Formateo de número de tarjeta
    cardNumber.addEventListener('input', function() {
        let value = this.value.replace(/\s/g, '').replace(/[^0-9]/gi, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        this.value = formattedValue;
    });
    
    // Formateo de fecha de expiración
    cardExpiry.addEventListener('input', function() {
        let value = this.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        this.value = value;
    });
    
    // Validación de CVC
    cardCvc.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
    });
}

function processPayment() {
    const selectedPayment = document.querySelector('input[name="paymentMethod"]:checked').value;
    
    // Validar formulario de pago si es tarjeta
    if (selectedPayment === 'stripe') {
        if (!validateCardForm()) {
            return;
        }
    }
    
    // Mostrar indicador de procesamiento
    const processBtn = document.querySelector('.checkout-final');
    const originalText = processBtn.innerHTML;
    processBtn.innerHTML = '🔄 Procesando...';
    processBtn.disabled = true;
    
    // Simular procesamiento de pago
    setTimeout(() => {
        completeOrder();
    }, 2000);
}

function validateCardForm() {
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s/g, '');
    const cardExpiry = document.getElementById('cardExpiry').value;
    const cardCvc = document.getElementById('cardCvc').value;
    const cardName = document.getElementById('cardName').value;
    
    if (cardNumber.length < 13 || cardNumber.length > 19) {
        showNotification('Número de tarjeta inválido', 'error');
        return false;
    }
    
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(cardExpiry)) {
        showNotification('Fecha de expiración inválida (MM/YY)', 'error');
        return false;
    }
    
    if (cardCvc.length < 3 || cardCvc.length > 4) {
        showNotification('Código CVC inválido', 'error');
        return false;
    }
    
    if (cardName.trim().length < 2) {
        showNotification('Nombre en la tarjeta requerido', 'error');
        return false;
    }
    
    return true;
}

function completeOrder() {
    // Generar número de orden
    const orderNumber = generateOrderNumber();
    const customerEmail = document.getElementById('email').value;
    
    // Cerrar modal de checkout
    document.getElementById('checkoutModal').classList.remove('active');
    
    // Mostrar modal de éxito
    showSuccessModal(orderNumber, customerEmail);
    
    // Limpiar carrito
    cart = [];
    saveCart();
    updateCartCount();
    
    // Enviar datos del pedido (simulado)
    console.log('Pedido completado:', {
        orderNumber,
        customerEmail,
        items: cart,
        total: calculateSubtotal() + convertPrice(giftWrapCost + shippingCost, currentCurrency),
        currency: currentCurrency,
        shipping: selectedShippingMethod,
        country: selectedCountry
    });
}

function generateOrderNumber() {
    const timestamp = Date.now().toString();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    return `CA${timestamp.slice(-6)}${random}`;
}

function showSuccessModal(orderNumber, email) {
    const modal = document.getElementById('successModal');
    
    document.getElementById('orderNumber').textContent = orderNumber;
    document.getElementById('orderEmail').textContent = email;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function goToHome() {
    window.location.href = 'index.html';
}

function continueShopping() {
    window.location.href = 'productos.html';
}

// ===== PRODUCTOS RELACIONADOS =====
function loadRelatedProducts() {
    const relatedGrid = document.getElementById('relatedProducts');
    if (!relatedGrid) return;
    
    relatedGrid.innerHTML = relatedProducts.map(product => `
        <div class="related-item">
            <div class="related-item-image">${product.image}</div>
            <h4>${product.name}</h4>
            <div class="related-item-price">${formatPrice(convertPrice(product.price.usd, currentCurrency), currentCurrency)}</div>
            <button class="related-add-btn" onclick="addRelatedToCart('${product.id}', ${product.price.usd})">
                Agregar al Carrito
            </button>
        </div>
    `).join('');
}

function updateRelatedProducts() {
    const relatedItems = document.querySelectorAll('.related-item-price');
    relatedItems.forEach((item, index) => {
        const product = relatedProducts[index];
        if (product) {
            const convertedPrice = convertPrice(product.price.usd, currentCurrency);
            item.textContent = formatPrice(convertedPrice, currentCurrency);
        }
    });
}

function addRelatedToCart(productId, priceUSD) {
    // Simular agregar producto relacionado
    const product = relatedProducts.find(p => p.id === productId);
    if (!product) return;
    
    // Agregar a la base de datos temporal
    productsDB[productId] = {
        name: product.name,
        origin: 'Colombia',
        image: product.image,
        prices: product.price
    };
    
    // Agregar al carrito
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            price: priceUSD,
            quantity: 1,
            image: product.image,
            origin: 'Colombia'
        });
    }
    
    saveCart();
    updateCartCount();
    renderCartItems();
    updateCartSummary();
    
    showNotification(`${product.name} agregado al carrito`, 'success');
    
    // Mostrar carrito con items si estaba vacío
    if (cart.length === 1) {
        document.getElementById('emptyCart').style.display = 'none';
        document.getElementById('cartWithItems').style.display = 'block';
    }
}

// ===== FUNCIONES DE UTILIDAD =====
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
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ===== CARGAR PREFERENCIAS =====
document.addEventListener('DOMContentLoaded', function() {
    // Cargar moneda preferida
    const savedCurrency = localStorage.getItem('preferredCurrency');
    if (savedCurrency && ['usd', 'eur', 'cop'].includes(savedCurrency)) {
        currentCurrency = savedCurrency;
        const currencySelect = document.getElementById('currencySelect');
        if (currencySelect) {
            currencySelect.value = currentCurrency;
        }
    }
});