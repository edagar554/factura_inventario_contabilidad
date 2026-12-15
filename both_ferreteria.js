/* =========================================================
   BOTH_FERRETERIA.JS
   Copiloto de Navegación SARITA — Facturación de Ferretería
   ========================================================= */

const CONTACTO_EDGAR = {
    whatsappBase: "https://wa.me/573147509559",
    nombreProgramador: "Edgar A Hoyos Quintero"
};

function construirEnlaceWhatsApp(texto) {
    return `${CONTACTO_EDGAR.whatsappBase}?text=${encodeURIComponent(texto)}`;
}

// --- Fin construirEnlaceWhatsApp ---

const BASE_CONOCIMIENTO_SARITA = {
    ferreteria_facturacion: {
        nombreRubro: "Ferretería · Facturación",

        saludo: "¡Hola! Soy **SARITA**, tu copiloto de navegación en **Facturación de Ferretería**. 🔧🛠️\n\nPuedo guiarte en:\n1. **Buscar o escanear productos** (herramientas, insumos, medidas o códigos)\n2. **Armar la factura y cobrar**\n3. **Limpiar con Nueva Venta**\n4. **Configurar datos de factura/IVA y exportar CSV**\n\n¿Qué necesitas hacer hoy?",

        intenciones: [
            {
                claves: [
                    "buscar", "escanear", "codigo", "código", "barras",
                    "producto", "catalogo", "catálogo", "stock",
                    "metro", "metros", "medida", "medidas", "caja", "cajas",
                    "unidad", "unidades", "tornillo", "herramienta", "insumo"
                ],
                respuesta: "🔍 **Cómo buscar o escanear en Facturación de Ferretería:**\n1. Escribe en el **buscador** el nombre, medida, referencia, categoría o código del producto.\n2. Si usas lector o ingresas el código exacto y presionas **Enter**, se suma a la factura si hay stock disponible (ajusta cantidad o medida al agregarlo).",
                targetId: "pos-buscar"
            },
            {
                claves: [
                    "facturar", "factura", "cobrar", "pago", "pagar",
                    "carrito", "ticket", "comprobante", "imprimir",
                    "recibo", "venta", "cambio", "devuelta"
                ],
                respuesta: "🧾 **Cómo facturar, cobrar e imprimir:**\n1. Agrega los artículos a la **Factura / Ticket** y ajusta cantidades con **+** o **-**.\n2. Pulsa **Procesar Pago / Cobrar** para descontar stock, guardar la factura y abrir la impresión.",
                targetId: "btn-cobrar"
            },
            {
                claves: ["nueva venta", "limpiar", "borrar carrito", "vaciar", "reiniciar", "cancelar"],
                respuesta: "🆕 **Iniciar una facturación limpia:**\nHaz clic en **Nueva Venta** para vaciar los ítems actuales, limpiar el buscador y devolver el enfoque al campo de búsqueda.",
                targetId: "btn-nueva-venta"
            },
            {
                claves: [
                    "datos", "personalizar", "nit", "direccion", "dirección",
                    "telefono", "teléfono", "iva", "configurar", "negocio",
                    "resolucion", "resolución", "ferreteria", "ferretería"
                ],
                respuesta: "⚙️ **Configurar datos de facturación e IVA:**\nPulsa **Datos del Ticket** para actualizar el nombre de la ferretería, NIT, dirección, teléfono y porcentaje de IVA que salen en la factura y los totales.",
                targetId: "btn-config"
            },
            {
                claves: ["excel", "csv", "descargar", "exportar", "reporte", "ventas del dia", "ventas del día", "facturas"],
                respuesta: "📊 **Exportar facturación del día a CSV/Excel:**\nHaz clic en **Exportar Excel (.csv)** para descargar el archivo con las ventas y facturas registradas en la fecha actual.",
                targetId: "btn-exportar-excel"
            }
        ]
    },

    general: {
        nombreRubro: "Plataforma SaaS",

        saludo: "¡Hola! Soy **SARITA**, tu copiloto de navegación. 🧭\nPregúntame cómo **buscar productos**, **facturar y cobrar**, **configurar datos** o **exportar a CSV**.",

        intenciones: []
    }
};

// =========================================================
// DETECTAR RUBRO ACTUAL
// =========================================================

function detectarRubroActual() {
    const bodyRubro = document.body?.dataset?.rubro?.toLowerCase();
    if (bodyRubro && BASE_CONOCIMIENTO_SARITA[bodyRubro]) {
        return bodyRubro;
    }

    const ruta = window.location.pathname.toLowerCase();
    if (ruta.includes("ferreteria") || ruta.includes("ferretería") || ruta.includes("facturacion") || ruta.includes("facturación")) {
        return "ferreteria_facturacion";
    }

    return "ferreteria_facturacion";
}

// --- Fin detectarRubroActual ---

// =========================================================
// RESALTAR ELEMENTO DE LA GUÍA
// =========================================================

function resaltarElementoGuia(elementId) {
    if (!elementId) return;

    const el = document.getElementById(elementId);
    if (!el) return;

    el.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    el.classList.add("copiloto-highlight");

    setTimeout(() => {
        el.classList.remove("copiloto-highlight");
    }, 3500);
}

// --- Fin resaltarElementoGuia ---

// =========================================================
// ABRIR / CERRAR CHATBOT
// =========================================================

function toggleBot() {
    const windowChat = document.getElementById("bot-window");
    const messagesBox = document.getElementById("bot-messages");
    const inputEl = document.getElementById("bot-input");

    if (!windowChat || !messagesBox) return;

    windowChat.classList.toggle("hidden");

    if (!windowChat.classList.contains("hidden")) {
        inputEl?.focus();
        if (messagesBox.children.length === 0) {
            setTimeout(() => responderBot("inicio"), 300);
        }
    }
}

// --- Fin toggleBot ---

// =========================================================
// AGREGAR MENSAJES AL CHAT
// =========================================================

function addMessage(text, className) {
    const container = document.getElementById("bot-messages");
    if (!container) return;

    const div = document.createElement("div");
    div.className = className;

    const lineas = String(text).split("\n");
    lineas.forEach((linea, index) => {
        if (index > 0) {
            div.appendChild(document.createElement("br"));
        }

        const partes = linea.split(/(\*\*.*?\*\*)/g);
        partes.forEach((parte) => {
            if (parte.startsWith("**") && parte.endsWith("**")) {
                const strong = document.createElement("strong");
                strong.textContent = parte.slice(2, -2);
                div.appendChild(strong);
            } else if (parte) {
                div.appendChild(document.createTextNode(parte));
            }
        });
    });

    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

// --- Fin addMessage ---

// =========================================================
// RESPONDER MENSAJES
// =========================================================

function responderBot(mensaje) {
    const msg = String(mensaje || "").toLowerCase().trim();
    const rubroKey = detectarRubroActual();
    const configRubro =
        BASE_CONOCIMIENTO_SARITA[rubroKey] ||
        BASE_CONOCIMIENTO_SARITA.general;

    if (
        msg === "inicio" ||
        msg === "hola" ||
        msg === "menu" ||
        msg === "ayuda"
    ) {
        setTimeout(() => {
            addMessage(configRubro.saludo, "bot-msg");
        }, 300);
        return;
    }

    const palabrasContacto = [
        "telefono", "teléfono", "numero", "número",
        "celular", "contacto", "whatsapp", "llamar", "comunicarse"
    ];

    if (palabrasContacto.some((p) => msg.includes(p))) {
        const waContacto = construirEnlaceWhatsApp(
            "Hola, quisiera comunicarme con atención comercial de la plataforma SaaS."
        );

        setTimeout(() => {
            addMessage(
                "📞 **Contacto comercial de Edgar:**\n\nTeléfono y WhatsApp: **+57 314 750 9559**\n\nPuedes comunicarte directamente para recibir información sobre nuestros servicios.",
                "bot-msg"
            );

            const container = document.getElementById("bot-messages");
            const ultimo = container?.lastElementChild;
            if (ultimo) {
                const enlace = document.createElement("a");
                enlace.href = waContacto;
                enlace.target = "_blank";
                enlace.rel = "noopener noreferrer";
                enlace.className = "bot-link";
                enlace.textContent = "Contactar por WhatsApp";

                ultimo.appendChild(document.createElement("br"));
                ultimo.appendChild(enlace);
            }
        }, 350);
        return;
    }

    const palabrasPlanesPagos = [
        "plan", "planes", "loplanes", "losplanes", "precio", "precios",
        "costo", "costos", "mensualidad", "licencia", "pagar", "pago",
        "pagos", "nequi", "bancolombia", "cuenta", "cuentas", "wompi", "suscripcion"
    ];

    if (palabrasPlanesPagos.some((p) => msg.includes(p))) {
        const waPlanes = construirEnlaceWhatsApp(
            `Hola, estoy viendo el módulo de ${configRubro.nombreRubro} y quisiera información sobre planes, licencias y métodos de pago.`
        );

        setTimeout(() => {
            addMessage(
                "💳 Para **planes, licencias y pagos** te conecto directamente con atención humana:",
                "bot-msg"
            );

            const container = document.getElementById("bot-messages");
            const ultimo = container?.lastElementChild;
            if (ultimo) {
                const enlace = document.createElement("a");
                enlace.href = waPlanes;
                enlace.target = "_blank";
                enlace.rel = "noopener noreferrer";
                enlace.className = "bot-link";
                enlace.textContent = "Hablar sobre Planes y Pagos por WhatsApp";

                ultimo.appendChild(document.createElement("br"));
                ultimo.appendChild(enlace);
            }
        }, 350);
        return;
    }

    const coincidencia = configRubro.intenciones.find((item) =>
        item.claves.some((clave) => msg.includes(clave))
    );

    setTimeout(() => {
        if (coincidencia) {
            addMessage(coincidencia.respuesta, "bot-msg");
            resaltarElementoGuia(coincidencia.targetId);
        } else {
            const waSoporte = construirEnlaceWhatsApp(
                `Hola, probé el tutorial de navegación en ${configRubro.nombreRubro} y tengo esta consulta: "${String(mensaje).trim()}"`
            );

            addMessage(
                `Esa consulta aún no la tengo entrenada en **${configRubro.nombreRubro}**. 🛠️\n\nPuedo pasársela directamente a **${CONTACTO_EDGAR.nombreProgramador}** para que te ayude:`,
                "bot-msg"
            );

            const container = document.getElementById("bot-messages");
            const ultimo = container?.lastElementChild;
            if (ultimo) {
                const enlace = document.createElement("a");
                enlace.href = waSoporte;
                enlace.target = "_blank";
                enlace.rel = "noopener noreferrer";
                enlace.className = "bot-link";
                enlace.textContent = "Consultar con el Programador";

                ultimo.appendChild(document.createElement("br"));
                ultimo.appendChild(enlace);
            }
        }
    }, 350);
}

// --- Fin responderBot ---

// =========================================================
// ENVIAR MENSAJE
// =========================================================

function enviarMensaje() {
    const input = document.getElementById("bot-input");
    if (!input) return;

    const msg = input.value.trim();
    if (!msg) return;

    addMessage(msg, "user-msg");
    responderBot(msg);

    input.value = "";
    input.focus();
}

// --- Fin enviarMensaje ---

// =========================================================
// INICIALIZACIÓN DEL COPILOTO
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
    const btnToggle =
        document.getElementById("bot-toggle-btn") ||
        document.querySelector(".bot-toggle-btn");

    btnToggle?.addEventListener("click", toggleBot);
    document.getElementById("bot-close-btn")?.addEventListener("click", toggleBot);
    document.getElementById("bot-send")?.addEventListener("click", enviarMensaje);

    document.getElementById("bot-input")?.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            enviarMensaje();
        }
    });
});