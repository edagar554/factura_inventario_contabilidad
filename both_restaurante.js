/* =========================================================
   BOT_RESTAURANTE.JS
   Tutorial de Navegación SARITA — Caja / Recibos POS Restaurante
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
    restaurante: {
        nombreRubro: "Restaurante · Caja y Recibos POS",

        saludo: "¡Hola! Soy **SARITA**, tu tutorial de navegación en **Caja / Recibos POS**. 🍽️🧾\n\nTe guío paso a paso en:\n1. **Buscar productos o servicios** por nombre y elegir categoría\n2. **Armar el Recibo de Venta** y revisar Subtotal, IVA y Total\n3. **Procesar Pago / Cobrar** o iniciar **Nueva Venta**\n4. **Configurar Datos del Ticket**, **Exportar Excel (.csv)** o volver a **Inicio**\n\n¿Qué paso quieres ubicar?",

        intenciones: [
            {
                claves: [
                    "buscar", "nombre", "producto", "servicio", "plato",
                    "platos", "menu", "menú", "catalogo", "catálogo", "categoria", "categoría"
                ],
                respuesta: "🔍 **Dónde buscar y filtrar en Caja:**\n1. Escribe el nombre del plato, producto o servicio en el campo **Buscar** (`#pos-buscar`).\n2. Filtra rápido por categoría en la barra superior del catálogo si está disponible y haz clic en el ítem para sumarlo al recibo.",
                targetId: "pos-buscar"
            },
            {
                claves: [
                    "recibo", "carrito", "items", "ítems", "subtotal",
                    "iva", "impuesto", "impuestos", "total", "resumen"
                ],
                respuesta: "🧾 **Cómo revisar el Recibo de Venta:**\nEn la columna derecha ves en tiempo real los ítems agregados, el **Subtotal**, el cálculo de **IVA** y el **Total a Pagar** antes de cerrar la venta.",
                targetId: "cart-items-list"
            },
            {
                claves: [
                    "cobrar", "pago", "pagar", "procesar", "ticket",
                    "imprimir", "comprobante", "cerrar venta"
                ],
                respuesta: "💳 **Cómo cobrar y generar el comprobante:**\n1. Verifica los ítems y el **Total a Pagar** en el Recibo de Venta.\n2. Haz clic en **Procesar Pago / Cobrar** (`#btn-cobrar`) para registrar la venta y preparar el ticket de impresión.",
                targetId: "btn-cobrar"
            },
            {
                claves: [
                    "nueva venta", "limpiar", "vaciar", "reiniciar",
                    "cancelar", "nuevo recibo"
                ],
                respuesta: "🆕 **Cómo empezar una venta nueva:**\nHaz clic en **Nueva Venta** (`#btn-nueva-venta`) en la barra superior para limpiar la caja y dejar todo listo para el siguiente cliente.",
                targetId: "btn-nueva-venta"
            },
            {
                claves: [
                    "datos del ticket", "ticket", "configurar", "datos",
                    "negocio", "nit", "direccion", "dirección", "telefono", "teléfono"
                ],
                respuesta: "⚙️ **Dónde configurar los Datos del Ticket:**\nHaz clic en **Datos del Ticket** (`#btn-config`) arriba en la caja para personalizar los datos que salen en el comprobante impreso.",
                targetId: "btn-config"
            },
            {
                claves: [
                    "excel", "csv", "exportar", "reporte", "diario",
                    "descargar", "planilla"
                ],
                respuesta: "📊 **Cómo exportar el reporte diario:**\nPulsa **Exportar Excel (.csv)** (`#btn-exportar-excel`) en la barra superior de Caja para descargar el reporte diario en formato CSV.",
                targetId: "btn-exportar-excel"
            },
            {
                claves: ["inicio", "volver", "salir", "menu principal", "menú principal", "index"],
                respuesta: "⬅️ **Cómo volver al inicio del restaurante:**\nHaz clic en **Inicio** (`indexR.html`) en la barra superior para regresar a la portada principal del módulo.",
                targetId: "btn-inicio-caja"
            }
        ]
    },

    general: {
        nombreRubro: "Plataforma SaaS",

        saludo: "¡Hola! Soy **SARITA**, tu tutorial de navegación. 🧭\nPregúntame dónde **buscar**, **cobrar**, iniciar **Nueva Venta**, ajustar **Datos del Ticket** o **Exportar Excel (.csv)**.",

        intenciones: []
    }
};

// --- Fin BASE_CONOCIMIENTO_SARITA ---

// =========================================================
// DETECTAR RUBRO ACTUAL
// =========================================================

function detectarRubroActual() {
    const bodyRubro = document.body?.dataset?.rubro?.toLowerCase();
    if (bodyRubro && BASE_CONOCIMIENTO_SARITA[bodyRubro]) {
        return bodyRubro;
    }

    const ruta = window.location.pathname.toLowerCase();
    if (
        ruta.includes("recibos") ||
        ruta.includes("pos") ||
        ruta.includes("restaurante") ||
        ruta.includes("indexr")
    ) {
        return "restaurante";
    }

    return "restaurante";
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
// ABRIR / CERRAR TUTORIAL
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
// AGREGAR MENSAJES AL TUTORIAL
// =========================================================

function addMessage(text, className) {
    const container = document.getElementById("bot-messages");
    if (!container) return;

    const div = document.createElement("div");
    div.className = className;

    const partes = String(text).split(/(\*\*.*?\*\*)/g);
    partes.forEach((parte) => {
        if (parte.startsWith("**") && parte.endsWith("**")) {
            const strong = document.createElement("strong");
            strong.textContent = parte.slice(2, -2);
            div.appendChild(strong);
        } else {
            div.appendChild(document.createTextNode(parte));
        }
    });

    const contenido = div.textContent;
    div.textContent = "";

    const lineas = contenido.split("\n");
    lineas.forEach((linea, index) => {
        if (index > 0) {
            div.appendChild(document.createElement("br"));
        }
        div.appendChild(document.createTextNode(linea));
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
                `Esa ruta aún no la tengo mapeada en **${configRubro.nombreRubro}**. 🛠️\n\nPuedo pasársela directamente a **${CONTACTO_EDGAR.nombreProgramador}** para que te ayude:`,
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
// INICIALIZACIÓN DEL TUTORIAL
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

// --- Fin DOMContentLoaded ---