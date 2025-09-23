// ===== CHAT BOT D´LUXE CHOCOLATES - CONVERSIÓN COMPLETA =====

class DluxeChatBot {
    constructor() {
        this.baseConocimiento = {
            "productos": {
                "¿Qué tipos de chocolates ofrecen?": "🍫 En D´luxe ofrecemos chocolates creativos y de alta calidad como trufas artesanales, barras de chocolate premium, chocolates rellenos personalizados, cajas de regalo temáticas y chocolates con ingredientes exóticos como oro comestible, chiles y especias.",
                "¿Hacen chocolates personalizados?": "🎨 ¡Sí! Creamos chocolates personalizados para eventos especiales. Puedes elegir el diseño, sabores e incluso agregar mensajes. Se requiere un pedido mínimo de $200 y 7 días de anticipación para pedidos personalizados.",
                "¿Sus chocolates son aptos para veganos?": "🌱 Tenemos una línea especial de chocolates veganos sin ingredientes de origen animal. También ofrecemos opciones sin gluten, sin azúcar y sin lactosa.",
                "¿De dónde obtienen su cacao?": "🌍 Trabajamos directamente con productores de cacao de alta calidad en Ecuador, Venezuela y Perú, asegurando prácticas de comercio justo y sostenibilidad. Nuestro cacao es 100% orgánico.",
                "¿Qué hace especiales a sus chocolates?": "✨ Nuestros chocolates se destacan por su creatividad, uso de ingredientes premium, procesos artesanales y presentaciones exclusivas que convierten cada producto en una experiencia sensorial única.",
                "¿Tienen chocolates para regalo?": "🎁 Sí, tenemos exquisitas cajas de regalo que incluyen: Caja Clásica ($45), Caja Premium ($85), Caja Deluxe ($150) y Caja Personalizada (desde $200).",
                "¿Ofrecen muestras?": "👑 Para clientes premium ofrecemos kits de degustación de $25 que incluyen 8 variedades diferentes de nuestros chocolates más exclusivos.",
                "¿Tienen productos de temporada?": "🎄 Sí! Creamos ediciones especiales para Navidad, San Valentín, Pascua y eventos especiales. Cada temporada lanzamos sabores únicos limitados."
            },

            "metodos_pago": {
                "¿Qué métodos de pago aceptan?": "💳 Aceptamos tarjetas de crédito/débito (Visa, MasterCard, American Express), transferencias bancarias, PayPal, Apple Pay, Google Pay y pagos en efectivo en nuestras tiendas físicas.",
                "¿Puedo pagar con criptomonedas?": "₿ Actualmente no aceptamos criptomonedas, pero estamos evaluando implementar esta opción en el futuro cercano.",
                "¿Ofrecen pagos a plazos?": "📈 Para pedidos superiores a $500, ofrecemos planes de pago a 3, 6 y 12 meses sin intereses (sujeto a aprobación crediticia).",
                "¿Cómo funciona el pago con tarjeta?": "🔒 Los pagos con tarjeta son procesados a través de una pasarela segura con encriptación SSL de 256-bit. Tus datos financieros nunca se almacenan en nuestros sistemas.",
                "¿Aceptan pagos internacionales?": "🌐 Sí, aceptamos pagos internacionales a través de PayPal, transferencias bancarias internacionales y tarjetas internacionales (pueden aplicar cargos adicionales del 3%).",
                "¿Hay descuentos por volumen?": "🏢 Sí! Para compras corporativas o eventos: 10% descuento en pedidos >$1000, 15% en pedidos >$2500, 20% en pedidos >$5000.",
                "¿Ofrecen facturación?": "📊 Sí, emitimos facturas electrónicas válidas para deducciones fiscales. Solo necesitamos tus datos fiscales completos."
            },

            "envios_entregas": {
                "¿Hacen envíos a domicilio?": "🚚 Sí, realizamos envíos a toda la ciudad y a nivel nacional. Costos: Local $8, Nacional $15-25 según destino. Envío gratis en compras mayores a $100.",
                "¿Cuánto tarda la entrega?": "⏱️ En la ciudad: 24-48 horas. Nacional: 3-5 días hábiles. Express: 12 horas (costo adicional $20). Pedidos personalizados: 5-7 días de elaboración.",
                "¿Ofrecen entrega el mismo día?": "⚡ Sí, para pedidos realizados antes de las 12 pm en días hábiles (costo adicional $15). Disponible solo en área metropolitana.",
                "¿Cómo empaquetan los chocolates?": "📦 Usamos empaques especiales con control de temperatura y bolsas de gel frío para garantizar que tus chocolates lleguen en perfecto estado. Empaque regalo incluido.",
                "¿Puedo recoger mi pedido en tienda?": "🏪 Sí, ofrecemos recoger en tienda sin costo adicional. Horario: Lunes a Sábado 9am-8pm. Te notificaremos cuando esté listo.",
                "¿Envían al exterior?": "✈️ Sí, realizamos envíos internacionales a USA, Canadá, Europa y Latinoamérica. Tiempos: 7-15 días hábiles. Costos varían según destino.",
                "¿Qué pasa si no estoy en casa?": "📞 Nuestro repartidor intentará 3 veces. Si no hay éxito, puedes recoger en oficina de correos o reprogramar la entrega."
            },

            "devoluciones_garantias": {
                "¿Qué pasa si mi chocolate llega en mal estado?": "🔁 Si tu producto llega dañado, te reemplazamos inmediatamente o devolvemos el 100% de tu dinero. Debes contactarnos dentro de 24 horas con fotos.",
                "¿Aceptan devoluciones?": "🔄 Aceptamos devoluciones de productos no perecederos en empaque original dentro de 7 días. Chocolates: solo reemplazo si llegan en mal estado.",
                "¿Tienen garantía de satisfacción?": "✅ ¡Garantía D´luxe 100%! Si no estás satisfecho, te reemplazamos el producto o devolvemos tu dinero. Sin preguntas complicadas.",
                "¿Qué hago si recibo el pedido incorrecto?": "🔄 Comunicate inmediatamente con servicio al cliente. Recogeremos el pedido erróneo y enviaremos el correcto gratis, más un chocolate de cortesía.",
                "¿Los chocolates tienen fecha de caducidad?": "📅 Sí, nuestros chocolates tienen caducidad de 6-12 meses según el tipo. La fecha viene claramente marcada en el empaque.",
                "¿Cómo almacenar los chocolates?": "🌡️ Guardar en lugar fresco (18-20°C), seco y alejado de la luz directa. No refrigerar a menos que haga mucho calor."
            },

            "empresa_info": {
                "¿Dónde están ubicados?": "📍 Tenemos 3 tiendas: Centro (Av. Principal #123), Zona Norte (Mall del Norte, 2do piso) y Zona Sur (Plaza del Sol, local 45).",
                "¿Cuál es su horario?": "🕒 Lunes a Viernes: 9am-8pm, Sábados: 9am-6pm, Domingos: 11am-4pm. Festivos: horario especial.",
                "¿Quién fundó D´luxe?": "👨‍🍳 D´luxe fue fundado en 2015 por el chef chocolatier André Dupont, con más de 20 años de experiencia en chocolatería fina europea.",
                "¿Tienen certificaciones?": "🏆 Sí, estamos certificados por: ISO 9001, Fair Trade, Organic Certification y Premio Nacional al Mejor Chocolate 2023.",
                "¿Hacen eventos?": "🎉 ¡Sí! Organizamos catas de chocolate, talleres de bombonería, eventos corporativos y degustaciones privadas. Consulta por paquetes."
            }
        };

        this.respuestasSaludo = [
            "¡Hola! 😊 Soy el asistente de D´luxe Chocolates. ¿En qué puedo ayudarte hoy?",
            "¡Buenos días! 🌟 Bienvenido a D´luxe Chocolates premium. ¿Tienes preguntas sobre nuestros productos o métodos de pago?",
            "¡Hola! 👋 ¿Qué te gustaría saber sobre nuestros deliciosos chocolates y opciones de compra?",
            "¡Saludos! 🍫 Bienvenido a la experiencia D´luxe. ¿En qué puedo asistirte hoy?"
        ];

        this.respuestasDespedida = [
            "¡Hasta pronto! 👋 Esperamos endulzar tu día muy pronto.",
            "¡Nos vemos! 😊 Que tengas un día tan dulce como nuestros chocolates.",
            "¡Gracias por contactarnos! 🌟 Vuelve pronto por más delicias D´luxe.",
            "¡Fue un placer! 🎁 Esperamos verte pronto en D´luxe Chocolates."
        ];

        this.respuestasAgradecimiento = [
            "¡Es un placer ayudarte! ¿Necesitas información sobre algo más?",
            "Me alegra poder asistirte. ¿Hay algo más en lo que te pueda ayudar?",
            "¡Perfecto! Estoy aquí para cualquier otra pregunta que tengas.",
            "¡De nada! 😊 ¿Hay algo más que te gustaría saber sobre D´luxe?"
        ];

        this.saludos = ['hola', 'buenos días', 'buenas tardes', 'buenas noches', 'saludos', 'qué tal', 'hey', 'hi', 'hello', 'buen día'];
        this.despedidas = ['adiós', 'hasta luego', 'nos vemos', 'chau', 'bye', 'salir', 'terminar', 'gracias', 'thx', 'thanks', 'adiós', 'chao'];
        this.agradecimientos = ['gracias', 'thx', 'thanks', 'te lo agradezco', 'agradecido', 'agradecida', 'thank you', 'merci'];
        
        this.conversacionActiva = true;
    }

    limpiarTexto(texto) {
        if (!texto) return '';
        return texto.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Remove accents
            .replace(/[^\w\s¿?áéíóúñ]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    tokenizarTexto(texto) {
        return texto.split(/\s+/);
    }

    detectarSaludo(pregunta) {
        const preguntaLimpia = this.limpiarTexto(pregunta);
        return this.saludos.some(saludo => preguntaLimpia.includes(saludo));
    }

    detectarDespedida(pregunta) {
        const preguntaLimpia = this.limpiarTexto(pregunta);
        return this.despedidas.some(despedida => preguntaLimpia.includes(despedida));
    }

    detectarAgradecimiento(pregunta) {
        const preguntaLimpia = this.limpiarTexto(pregunta);
        return this.agradecimientos.some(agradecimiento => preguntaLimpia.includes(agradecimiento));
    }

    calcularSimilitud(preguntaUsuario, preguntaBase) {
        try {
            const palabrasUsuario = new Set(this.tokenizarTexto(this.limpiarTexto(preguntaUsuario)));
            const palabrasBase = new Set(this.tokenizarTexto(this.limpiarTexto(preguntaBase)));
            
            const interseccion = [...palabrasUsuario].filter(palabra => palabrasBase.has(palabra));
            const union = new Set([...palabrasUsuario, ...palabrasBase]);
            
            return interseccion.length / union.size;
        } catch (error) {
            console.error("Error calculando similitud:", error);
            return 0;
        }
    }

    encontrarMejorRespuesta(preguntaUsuario) {
        if (this.detectarSaludo(preguntaUsuario)) {
            return this.obtenerRespuestaAleatoria(this.respuestasSaludo);
        }
        
        if (this.detectarDespedida(preguntaUsuario)) {
            this.conversacionActiva = false;
            return this.obtenerRespuestaAleatoria(this.respuestasDespedida);
        }
        
        if (this.detectarAgradecimiento(preguntaUsuario)) {
            return this.obtenerRespuestaAleatoria(this.respuestasAgradecimiento);
        }

        let mejorRespuesta = "";
        let mejorPuntuacion = 0;
        let categoriaEncontrada = "";

        for (const [categoria, preguntas] of Object.entries(this.baseConocimiento)) {
            for (const [preguntaBase, respuesta] of Object.entries(preguntas)) {
                const puntuacion = this.calcularSimilitud(preguntaUsuario, preguntaBase);
                if (puntuacion > mejorPuntuacion) {
                    mejorPuntuacion = puntuacion;
                    mejorRespuesta = respuesta;
                    categoriaEncontrada = categoria;
                }
            }
        }

        if (mejorPuntuacion > 0.3) {
            return mejorRespuesta;
        } else {
            return this.obtenerRespuestaNoEntendida();
        }
    }

    obtenerRespuestaAleatoria(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    obtenerRespuestaNoEntendida() {
        const respuestas = [
            "🤔 No estoy seguro de entender tu pregunta. ¿Podrías reformularla?",
            "🔍 No tengo información específica sobre eso. ¿Tal vez una pregunta sobre nuestros productos, métodos de pago, envíos o garantías?",
            "❓ Hmm, no tengo esa información precisa. ¿Puedes intentar con otra pregunta sobre D´luxe Chocolates?",
            "🍫 Me especializo en información sobre chocolates D´luxe. ¿Tienes alguna pregunta sobre nuestros productos, precios o envíos?",
            "💡 ¿Podrías ser más específico? Estoy aquí para ayudarte con información sobre D´luxe Chocolates."
        ];
        return this.obtenerRespuestaAleatoria(respuestas);
    }

    // Función para sugerir temas relacionados
    obtenerSugerencias(pregunta) {
        const sugerencias = {
            "productos": ["¿Qué tipos de chocolates tienen?", "¿Hacen chocolates personalizados?", "¿Tienen opciones veganas?"],
            "pago": ["¿Qué métodos de pago aceptan?", "¿Hay pagos a plazos?", "¿Aceptan tarjetas internacionales?"],
            "envio": ["¿Hacen envíos a domicilio?", "¿Cuánto tarda la entrega?", "¿Cómo empaquetan los chocolates?"],
            "garantia": ["¿Qué pasa si llega dañado?", "¿Aceptan devoluciones?", "¿Tienen garantía?"]
        };

        const preguntaLimpia = this.limpiarTexto(pregunta);
        
        if (preguntaLimpia.includes('chocolate') || preguntaLimpia.includes('producto')) {
            return sugerencias.productos;
        } else if (preguntaLimpia.includes('pago') || preguntaLimpia.includes('tarjeta')) {
            return sugerencias.pago;
        } else if (preguntaLimpia.includes('envío') || preguntaLimpia.includes('entrega')) {
            return sugerencias.envio;
        } else if (preguntaLimpia.includes('devolución') || preguntaLimpia.includes('garantía')) {
            return sugerencias.garantia;
        }

        return ["¿Te interesa saber sobre nuestros productos?", "¿Necesitas información de envíos?", "¿Quieres conocer métodos de pago?"];
    }

    // Procesar mensaje principal
    procesarMensaje(mensaje) {
        if (!mensaje || mensaje.trim() === '') {
            return "👋 ¡Hola! ¿En qué puedo ayudarte hoy?";
        }

        const respuesta = this.encontrarMejorRespuesta(mensaje);
        return respuesta;
    }
}

// ===== INTEGRACIÓN CON LA INTERFAZ WEB =====
class DluxeChatInterface {
    constructor() {
        this.chatbot = new DluxeChatBot();
        this.initializeElements();
        this.setupEventListeners();
        this.showWelcomeMessage();
    }

    initializeElements() {
        this.chatButton = document.getElementById('chatButton');
        this.chatWidget = document.getElementById('chatWidget');
        this.closeChat = document.getElementById('closeChat');
        this.chatMessages = document.getElementById('chatMessages');
        this.chatInput = document.getElementById('chatInput');
        this.sendMessage = document.getElementById('sendMessage');
    }

    setupEventListeners() {
        // Botón de abrir/cerrar chat
        if (this.chatButton) {
            this.chatButton.addEventListener('click', () => this.toggleChat());
        }

        if (this.closeChat) {
            this.closeChat.addEventListener('click', () => this.closeChatWidget());
        }

        // Envío de mensajes
        if (this.sendMessage) {
            this.sendMessage.addEventListener('click', () => this.sendUserMessage());
        }

        if (this.chatInput) {
            this.chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendUserMessage();
                }
            });
        }

        // Cerrar chat al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (this.chatWidget && this.chatWidget.classList.contains('active') && 
                !this.chatWidget.contains(e.target) && 
                !this.chatButton.contains(e.target)) {
                this.closeChatWidget();
            }
        });
    }

    toggleChat() {
        if (this.chatWidget.classList.contains('active')) {
            this.closeChatWidget();
        } else {
            this.openChatWidget();
        }
    }

    openChatWidget() {
        this.chatWidget.classList.add('active');
        this.chatInput.focus();
    }

    closeChatWidget() {
        this.chatWidget.classList.remove('active');
    }

    sendUserMessage() {
        const mensaje = this.chatInput.value.trim();
        
        if (mensaje !== '') {
            this.addMessage(mensaje, 'user');
            this.chatInput.value = '';
            
            // Mostrar indicador de typing
            this.showTypingIndicator();
            
            // Simular procesamiento con delay aleatorio
            setTimeout(() => {
                this.hideTypingIndicator();
                const respuesta = this.chatbot.procesarMensaje(mensaje);
                this.addMessage(respuesta, 'bot');
                
                // Mostrar sugerencias si la respuesta no fue muy específica
                if (respuesta.includes('🤔') || respuesta.includes('❓')) {
                    this.showSuggestions(mensaje);
                }
            }, 800 + Math.random() * 800);
        }
    }

    addMessage(texto, tipo) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${tipo}-message`);
        
        // Formatear mensajes largos
        const textoFormateado = texto.replace(/\n/g, '<br>');
        messageDiv.innerHTML = `<p>${textoFormateado}</p>`;
        
        this.chatMessages.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.id = 'typing-indicator';
        typingDiv.classList.add('message', 'bot-message', 'typing');
        typingDiv.innerHTML = `
            <div class="typing-content">
                <div class="typing-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <span class="typing-text">D´luxe está escribiendo...</span>
            </div>
        `;
        this.chatMessages.appendChild(typingDiv);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const typingIndicator = document.getElementById('typing-indicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
    }

    showWelcomeMessage() {
        setTimeout(() => {
            this.addMessage("¡Hola! 👋 Soy tu asistente D´luxe. Puedo ayudarte con:", 'bot');
            this.addMessage("• 🍫 Información de productos y precios<br>• 💳 Métodos de pago y financiamiento<br>• 🚚 Envíos y entregas<br>• 🔄 Devoluciones y garantías", 'bot');
        }, 1000);
    }

    showSuggestions(mensaje) {
        const sugerencias = this.chatbot.obtenerSugerencias(mensaje);
        
        setTimeout(() => {
            const suggestionsDiv = document.createElement('div');
            suggestionsDiv.classList.add('message', 'bot-message', 'suggestions');
            suggestionsDiv.innerHTML = `
                <p>💡 <strong>Quizás te interese:</strong></p>
                <div class="suggestion-buttons">
                    ${sugerencias.map(sug => `<button class="suggestion-btn">${sug}</button>`).join('')}
                </div>
            `;
            
            this.chatMessages.appendChild(suggestionsDiv);
            this.scrollToBottom();
            
            // Agregar event listeners a los botones de sugerencia
            suggestionsDiv.querySelectorAll('.suggestion-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    this.chatInput.value = e.target.textContent;
                    this.sendUserMessage();
                });
            });
        }, 500);
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
}

// ===== ESTILOS ADICIONALES PARA EL CHAT BOT =====
function addChatBotStyles() {
    const styles = `
        .typing-content {
            display: flex;
            align-items: center;
            gap: 10px;
        }
        
        .typing-dots {
            display: flex;
            gap: 4px;
        }
        
        .typing-dots span {
            width: 8px;
            height: 8px;
            border-radius: 50%;
            background: var(--marron-claro);
            animation: typingAnimation 1.4s infinite ease-in-out;
        }
        
        .typing-dots span:nth-child(1) { animation-delay: -0.32s; }
        .typing-dots span:nth-child(2) { animation-delay: -0.16s; }
        
        .typing-text {
            color: var(--marron-claro);
            font-size: 0.9em;
            font-style: italic;
        }
        
        .suggestions {
            background: rgba(212, 175, 55, 0.1) !important;
            border-left: 4px solid var(--dorado-lujo);
        }
        
        .suggestion-buttons {
            display: flex;
            flex-direction: column;
            gap: 8px;
            margin-top: 10px;
        }
        
        .suggestion-btn {
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid var(--dorado-lujo);
            border-radius: 20px;
            padding: 8px 16px;
            cursor: pointer;
            transition: all 0.3s ease;
            text-align: left;
            font-size: 0.9em;
            color: var(--marron-cacao);
        }
        
        .suggestion-btn:hover {
            background: var(--dorado-lujo);
            color: white;
            transform: translateX(5px);
        }
        
        @keyframes typingAnimation {
            0%, 80%, 100% { transform: scale(0); opacity: 0.5; }
            40% { transform: scale(1); opacity: 1; }
        }
        
        .message.bot-message {
            background: rgba(58, 31, 4, 0.05);
            border-radius: 18px 18px 18px 4px;
            margin-right: 20%;
        }
        
        .message.user-message {
            background: linear-gradient(135deg, var(--verde-esmeralda), var(--dorado-lujo));
            color: white;
            border-radius: 18px 18px 4px 18px;
            margin-left: 20%;
            text-align: right;
        }
        
        .message p {
            margin: 0;
            line-height: 1.4;
        }
    `;
    
    const styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    addChatBotStyles();
    new DluxeChatInterface();
    
    // Mostrar notificación de bienvenida
    setTimeout(() => {
        if (typeof showNotification === 'function') {
            showNotification('¡Bienvenido a D´luxe Chocolates! Nuestro asistente está aquí para ayudarte 🍫', 'info');
        }
    }, 2000);
});

// Exportar para uso global
window.DluxeChatBot = DluxeChatBot;
window.DluxeChatInterface = DluxeChatInterface;