/* =========================================================
   SARITA_PARQUEADERO.JS
   Copiloto de Navegación para Parqueadero Lupita (SaaS)
   ========================================================= */

const CONTACTO_EDGAR = {
    whatsappBase: "https://wa.me/573147509559",
    nombreProgramador: "Edgar A Hoyos Quintero"
};

function construirEnlaceWhatsApp(texto) {
    return `${CONTACTO_EDGAR.whatsappBase}?text=${encodeURIComponent(texto)}`;
}

const BASE_CONOCIMIENTO_SARITA = {
    parqueadero: {
        nombreRubro: "Parqueadero Lupita",

        saludo: "¡Hola! Soy **SARITA**, tu copiloto de navegación en **Parqueadero Lupita**. 🚗🏍️\n\nPuedo guiarte en:\n1. **Registrar ingreso de vehículos**\n2. **Imprimir y personalizar ticket**\n3. **Buscar y revisar el historial**\n4. **Cerrar caja y exportar a Excel**\n\n¿Qué necesitas hacer hoy?",

        intenciones: [
            {
                claves: ["registrar", "ingreso", "guardar", "placa", "cliente", "automovil", "automóvil", "carro", "moto"],
                respuesta: "🚗 **Cómo registrar un movimiento:**\n1. Verifica la **Fecha** y escribe el **Cliente** y la **Placa**.\n2. Ingresa el valor en **Ingreso Automóvil** y/o **Ingreso Moto**.\n3. Haz clic en **Guardar Registro** para actualizar las tarjetas, gráficas y tabla.",
                targetId: "ingresoAutomoviles"
            },
            {
                claves: ["ticket", "recibo", "imprimir", "personalizar", "nit", "direccion", "dirección"],
                respuesta: "🧾 **Ticket y personalización SaaS:**\n• Pulsa **Personalizar Ticket** para configurar nombre del parqueadero, NIT, dirección, encabezado y mensaje final.\n• Usa **Imprimir Ticket** para sacar el recibo del último movimiento registrado.",
                targetId: "panelConfigTicket"
            },
            {
                claves: ["buscar", "historial", "tabla", "borrar", "eliminar", "placa"],
                respuesta: "🔍 **Consultar y filtrar el historial:**\nEscribe una placa, nombre de cliente o fecha en el **buscador** para filtrar al instante, o usa el ícono de papelera en una fila para eliminar un registro.",
                targetId: "buscador"
            },
            {
                claves: ["cerrar caja", "caja", "cierre", "cuadre"],
                respuesta: "🔒 **Cómo cerrar la caja del día:**\n1. Revisa que todos los movimientos estén registrados.\n2. Haz clic en **Cerrar Caja** para calcular el total recaudado del día y bloquear nuevos registros de ese turno.",
                targetId: "btnCerrarCaja"
            },
            {
                claves: ["excel", "descargar", "exportar", "reporte", "xlsx"],
                respuesta: "📊 **Descargar reporte en Excel:**\n1. Primero asegúrate de haber ejecutado **Cerrar Caja**.\n2. Haz clic en **Descargar Reporte Excel 📊** para bajar el archivo `.xlsx` con el detalle y el total del cierre.",
                targetId: "btnExportarExcel"
            }
        ]
    },

    general: {
        nombreRubro: "Plataforma SaaS",

        saludo: "¡Hola! Soy **SARITA**, tu copiloto de navegación. 🧭\nPregúntame cómo **registrar ingresos**, **personalizar ticket**, **cerrar caja** o **exportar a Excel**.",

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
    if (ruta.includes("parqueadero") || ruta.includes("lupita")) {
        return "parqueadero";
    }

    return "parqueadero";
}

// =========================================================
// RESALTAR ELEMENTO DE LA GUÍA
// =========================================================

function resaltarElementoGuia(elementId) {
    if (!elementId) return;

    const el = document.getElementById(elementId);
    if (!el) return;

    if (elementId === "panelConfigTicket") {
        el.classList.remove("hidden");
    }

    el.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    el.classList.add("copiloto-highlight");

    setTimeout(() => {
        el.classList.remove("copiloto-highlight");
    }, 3500);
}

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

// =========================================================
// AGREGAR MENSAJES AL CHAT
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