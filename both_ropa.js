/* =========================================================
   EDGAR_COPILOTO.JS
   Copiloto de Navegación Multirubro para SaaS
   ========================================================= */

const CONTACTO_EDGAR = {
    whatsappBase: "https://wa.me/573147509559",
    nombreProgramador: "Edgar A Hoyos Quintero"
};

function construirEnlaceWhatsApp(texto) {
    return `${CONTACTO_EDGAR.whatsappBase}?text=${encodeURIComponent(texto)}`;
} // --- Fin construirEnlaceWhatsApp ---


const BASE_CONOCIMIENTO_SARITA = {

    ropa: {
        nombreRubro: "Tu Marca Moda (Ropa)",

        saludo: "¡Hola! Soy **SARITA**, tu copiloto de navegación en **nuestra tienda de ropa**. 👗\n\nPuedo guiarte en:\n1. **Abrir / Cerrar Caja**\n2. **Facturar e imprimir ticket**\n3. **Descargar ventas a Excel**\n4. **Crear prendas e inventario**\n\n¿Qué necesitas hacer hoy?",

        intenciones: [

            {
                claves: ["abrir caja", "caja", "turno", "base"],

                respuesta: "🔓 **Cómo abrir o cerrar caja:**\n1. Haz clic en **Abrir Caja** en la barra superior del POS.\n2. Escribe el nombre del cajero y la base inicial en efectivo.\n3. Al terminar el día, usa **Cerrar Caja** para ver el cuadre esperado.",

                targetId: "btnOpenShiftModal"
            },

            {
                claves: ["facturar", "vender", "cobrar", "venta", "cliente"],

                respuesta: "🧾 **Cómo facturar en mostrador:**\n1. Asegúrate de tener la caja abierta.\n2. Toca las prendas en **Catálogo Rápido de Venta**.\n3. Elige método de pago (Efectivo, Nequi, Transferencia o Tarjeta) y pulsa **Facturar e Imprimir Ticket**.",

                targetId: "btnCompletePosSale"
            },

            {
                claves: ["excel", "descargar", "exportar", "csv", "reporte"],

                respuesta: "📊 **Descargar historial a Excel:**\nHaz clic en el botón **Descargar a Excel** en la barra del Punto de Venta. Se bajará un archivo `.csv` listo para abrir en Excel con todas tus facturas.",

                targetId: "btnExportSalesExcel"
            },

            {
                claves: ["ticket", "recibo", "reimprimir", "personalizar", "logo", "nit"],

                respuesta: "🎨 **Ticket térmico y personalización:**\n• Usa **Personalizar Ticket** arriba a la derecha para poner nombre, NIT, dirección y mensaje final.\n• Usa **Reimprimir Último Ticket** si necesitas sacar copia de la última factura.",

                targetId: "btnOpenTicketConfigModal"
            },

            {
                claves: ["vitrina", "inventario", "contabilidad", "modulo", "navegar", "ir"],

                respuesta: "🧭 **Navegación entre módulos de Ropa:**\n• **Vitrina Ropa:** crea prendas nuevas y gestiona el catálogo.\n• **Inventario Ropa:** controla existencias y costos.\n• **Contabilidad Ropa:** revisa ingresos, egresos y balances.",

                targetId: "adminNav"
            }

        ]
    },

    general: {
        nombreRubro: "Plataforma SaaS",

        saludo: "¡Hola! Soy **SARITA**, tu copiloto de navegación. 🧭\nPregúntame cómo **abrir caja**, **facturar**, **exportar a Excel** o moverte entre módulos.",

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

    if (ruta.includes("ropa") || ruta.includes("moda")) {
        return "ropa";
    }

    return "general";

} // --- Fin detectarRubroActual ---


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

    el.classList.add("edgar-highlight");

    setTimeout(() => {
        el.classList.remove("edgar-highlight");
    }, 3500);

} // --- Fin resaltarElementoGuia ---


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
            setTimeout(() => responderBot("inicio"), 350);
        }
    }

} // --- Fin toggleBot ---


// =========================================================
// AGREGAR MENSAJES AL CHAT
// =========================================================

function addMessage(text, className) {

    const container = document.getElementById("bot-messages");

    if (!container) return;

    const div = document.createElement("div");
    div.className = className;

    const lineas = String(text).split("\n");

    lineas.forEach((linea, indexLinea) => {

        if (indexLinea > 0) {
            div.appendChild(document.createElement("br"));
        }

        const partes = linea.split(/(\*\*.*?\*\*)/g);

        partes.forEach((parte) => {

            if (parte.startsWith("**") && parte.endsWith("**") && parte.length > 4) {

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

} // --- Fin addMessage ---


// Estado de confirmación de contacto
let esperandoConfirmacionSoporte = false;


// =========================================================
// RESPONDER MENSAJES
// =========================================================

function responderBot(mensaje) {

    const msg = String(mensaje || "").toLowerCase().trim();

    const rubroKey = detectarRubroActual();

    const configRubro =
        BASE_CONOCIMIENTO_SARITA[rubroKey] ||
        BASE_CONOCIMIENTO_SARITA.general;


    // MENÚ INICIAL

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


    // =========================================================
    // TELÉFONO Y CONTACTO COMERCIAL
    // =========================================================

    const palabrasContacto = [
        "telefono",
        "teléfono",
        "numero",
        "número",
        "celular",
        "contacto",
        "whatsapp",
        "llamar",
        "comunicarse"
    ];

    if (palabrasContacto.some(p => msg.includes(p))) {

        const waContacto = construirEnlaceWhatsApp(
            "Hola, quisiera comunicarme con atención comercial de la plataforma SaaS."
        );

        setTimeout(() => {

            addMessage(
                `📞 **Contacto comercial de Edgar:**\n\nTeléfono y WhatsApp: **+57 314 750 9559**\n\nPuedes comunicarte directamente para recibir información sobre nuestros servicios.`,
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


    // =========================================================
    // DETECCIÓN DE PLANES Y PAGOS
    // =========================================================

    const palabrasPlanesPagos = [

        "plan",
        "planes",
        "loplanes",
        "losplanes",
        "precio",
        "precios",
        "costo",
        "costos",
        "mensualidad",
        "licencia",
        "pagar",
        "pago",
        "pagos",
        "nequi",
        "bancolombia",
        "cuenta",
        "cuentas",
        "wompi",
        "suscripcion"

    ];


    if (palabrasPlanesPagos.some((p) => msg.includes(p))) {

        const waPlanes = construirEnlaceWhatsApp(
            `Hola, estoy viendo el módulo de ${configRubro.nombreRubro} y quisiera información sobre planes, licencias y métodos de pago.`
        );

        setTimeout(() => {

            addMessage(
                `💳 Para **planes, licencias y pagos** te conecto directamente con atención humana:\n\n👉 Hablar sobre Planes y Pagos por WhatsApp`,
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


    // DETECCIÓN DE INTENCIONES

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

} // --- Fin responderBot ---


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

} // --- Fin enviarMensaje ---


// =========================================================
// INICIALIZACIÓN DEL COPILOTO
// =========================================================

document.addEventListener("DOMContentLoaded", () => {

    const btnToggle =
        document.getElementById("bot-toggle-btn") ||
        document.querySelector(".bot-toggle-btn");

    btnToggle?.addEventListener("click", toggleBot);

    document.getElementById("bot-close-btn")
        ?.addEventListener("click", toggleBot);

    document.getElementById("bot-send")
        ?.addEventListener("click", enviarMensaje);

    document.getElementById("bot-input")
        ?.addEventListener("keypress", (e) => {

            if (e.key === "Enter") {
                enviarMensaje();
            }

        });

}); // --- Fin DOMContentLoaded ---