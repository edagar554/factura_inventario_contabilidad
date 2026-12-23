// --- Fin resaltarElementoGuia ---


// =========================================================
// ABRIR / CERRAR CHATBOT (soporta ambos esquemas de IDs)
// =========================================================

function toggleBotGuia() {
    const windowChat =
        document.getElementById("ventanaBotGuia") ||
        document.getElementById("bot-window");
    const messagesBox =
        document.getElementById("botRespuestaContenedor") ||
        document.getElementById("bot-messages");
    const inputEl =
        document.getElementById("botInputBusqueda") ||
        document.getElementById("bot-input");

    if (!windowChat || !messagesBox) return;

    const usaModalOculto = windowChat.classList.contains("bot-modal");
    if (usaModalOculto) {
        windowChat.classList.toggle("oculto");
    } else {
        windowChat.classList.toggle("hidden");
    }

    const estaAbierto = usaModalOculto
        ? !windowChat.classList.contains("oculto")
        : !windowChat.classList.contains("hidden");

    if (estaAbierto) {
        inputEl?.focus();
        if (messagesBox.children.length === 0) {
            setTimeout(() => responderBot("inicio"), 250);
        }
    }
}

const toggleBot = toggleBotGuia;

// --- Fin toggleBotGuia ---

// =========================================================
// AGREGAR MENSAJES AL CHAT
// =========================================================

function addMessage(text, className) {
    const container =
        document.getElementById("botRespuestaContenedor") ||
        document.getElementById("bot-messages");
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
        BASE_CONOCIMIENTO_RECICLAJE[rubroKey] ||
        BASE_CONOCIMIENTO_RECICLAJE.general;

    const container =
        document.getElementById("botRespuestaContenedor") ||
        document.getElementById("bot-messages");

    if (
        msg === "inicio" ||
        msg === "hola" ||
        msg === "menu" ||
        msg === "ayuda"
    ) {
        setTimeout(() => {
            addMessage(configRubro.saludo, "bot-msg");
        }, 250);
        return;
    }

    const palabrasContacto = [
        "telefono", "teléfono", "numero", "número",
        "celular", "contacto", "whatsapp", "llamar", "comunicarse"
    ];

    if (palabrasContacto.some((p) => msg.includes(p))) {
        const waContacto = construirEnlaceWhatsApp(
            "Hola, quisiera comunicarme con atención comercial de REDCOO Reciclaje."
        );

        setTimeout(() => {
            addMessage(
                "📞 **Contacto comercial de Edgar:**\n\nTeléfono y WhatsApp: **+57 314 750 9559**\n\nPuedes comunicarte directamente para soporte o licencias.",
                "bot-msg"
            );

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
        }, 300);
        return;
    }

    const palabrasPlanesPagos = [
        "plan", "planes", "precio", "precios", "costo", "costos",
        "mensualidad", "licencia", "pagar", "pago", "pagos",
        "nequi", "bancolombia", "daviplata", "wompi", "suscripcion"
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
        }, 300);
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
                `Hola, probé el copiloto de ${configRubro.nombreRubro} y tengo esta consulta: "${String(mensaje).trim()}"`
            );

            addMessage(
                `Esa consulta aún no la tengo entrenada en **${configRubro.nombreRubro}**. 🛠️\n\nPuedo pasársela directamente a **${CONTACTO_EDGAR.nombreProgramador}** para que te ayude:`,
                "bot-msg"
            );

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
    }, 300);
}

// --- Fin responderBot ---

// =========================================================
// PUENTES PARA CHIPS Y BUSCADOR DEL HTML DE RECICLAJE
// =========================================================

function mostrarPasosBot(claveChip) {
    const mapaChips = {
        saldo: "abrir caja saldo inicial",
        compra: "comprar material finalizar compra",
        recibo: "imprimir ticket recibo",
        venta: "registrar venta material",
        cierre: "cerrar caja",
        excel: "exportar excel"
    };

    const consulta = mapaChips[String(claveChip || "").toLowerCase()] || claveChip;
    if (!consulta) return;

    addMessage(consulta, "user-msg");
    responderBot(consulta);
}

function buscarEnBot() {
    const input =
        document.getElementById("botInputBusqueda") ||
        document.getElementById("bot-input");
    if (!input) return;

    const msg = input.value.trim();
    if (!msg) return;

    addMessage(msg, "user-msg");
    responderBot(msg);

    input.value = "";
    input.focus();
}

function ejecutarBusquedaBot(event) {
    if (event?.key === "Enter") {
        buscarEnBot();
    }
}

const enviarMensaje = buscarEnBot;

// --- Fin puentes reciclaje ---

// =========================================================
// INICIALIZACIÓN DEL COPILOTO
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
    const btnToggle =
        document.getElementById("btnToggleBot") ||
        document.getElementById("bot-toggle-btn") ||
        document.querySelector(".bot-toggle-btn");

    btnToggle?.addEventListener("click", toggleBotGuia);
    document.getElementById("bot-close-btn")?.addEventListener("click", toggleBotGuia);
    document.getElementById("bot-send")?.addEventListener("click", buscarEnBot);

    document.getElementById("bot-input")?.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            buscarEnBot();
        }
    });
});