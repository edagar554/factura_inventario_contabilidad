/* =========================================================
   BOT_GUIA.JS
   Guía operativa para Caja & Inventario Reciclaje (REDCOO)
   ========================================================= */

const GUIAS_RECICLAJE = {
    saludo:
        "¡Hola! Soy tu guía de **REDCOO Reciclaje**. ¿Qué necesitas hacer hoy?\n" +
        "Elige un botón o escribe: saldo inicial, compra, ticket, venta, cierre o excel.",

    temas: {
        saldo: {
            titulo: "1. Abrir / iniciar caja",
            targetId: "saldoInicialInput",
            pasos: [
                "Escribe el monto base del turno en Saldo Inicial.",
                "Haz clic en Registrar Saldo.",
                "Confirma que Saldo Inicial y Saldo en Caja muestren el valor."
            ]
        },
        compra: {
            titulo: "2. Comprar material y registrar compra",
            targetId: "materialCompra",
            pasos: [
                "Elige el Material, digita Kilos, Precio x Kg y el Método de Pago.",
                "Pulsa Registrar Compra para sumarlo al Recibo de Compra Actual.",
                "Repite si hay más materiales y pulsa Finalizar compra (o Cancelar si hubo error)."
            ]
        },
        recibo: {
            titulo: "3. Imprimir ticket / recibo",
            targetId: "btnImprimirTicket",
            pasos: [
                "Verifica que la compra ya esté finalizada.",
                "Pulsa Imprimir ticket para generar el comprobante."
            ]
        },
        venta: {
            titulo: "4. Registrar venta de material",
            targetId: "materialVenta",
            pasos: [
                "Selecciona el Material en Venta de Material.",
                "Digita Kilos y Precio x Kg y pulsa Registrar Venta.",
                "Revisa Total Ventas, Saldo en Caja e Inventario."
            ]
        },
        cierre: {
            titulo: "5. Cerrar caja",
            targetId: "lblCaja",
            pasos: [
                "Revisa Saldo Inicial, Total Compras, Total Ventas y Saldo en Caja.",
                "Exporta el Excel si lo necesitas antes del corte y pulsa Cerrar Caja."
            ]
        },
        excel: {
            titulo: "6. Exportar a Excel",
            targetId: "tablaMovimientos",
            pasos: [
                "Verifica que Inventario y el Historial de Movimientos estén al día.",
                "Pulsa Exportar Excel para descargar el respaldo."
            ]
        }
    }
};

function obtenerContenedorGuia() {
    return document.getElementById("botRespuestaContenedor");
}

function resaltarCampoGuia(elementId) {
    if (!elementId) return;
    const el = document.getElementById(elementId);
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth", block: "center" });
    el.classList.add("copiloto-highlight");
    setTimeout(() => el.classList.remove("copiloto-highlight"), 3000);
}

function renderizarSaludoGuia() {
    const box = obtenerContenedorGuia();
    if (!box) return;

    box.innerHTML = "";
    const p = document.createElement("p");
    p.className = "guia-saludo";
    p.textContent = GUIAS_RECICLAJE.saludo.replace(/\*\*/g, "");
    box.appendChild(p);
}

function renderizarGuiaTema(clave) {
    const box = obtenerContenedorGuia();
    const tema = GUIAS_RECICLAJE.temas[clave];
    if (!box) return;

    box.innerHTML = "";

    if (!tema) {
        const p = document.createElement("p");
        p.className = "guia-vacio";
        p.textContent =
            "No encontré ese paso. ¿Qué necesitas? Prueba con: saldo, compra, ticket, venta, cierre o excel.";
        box.appendChild(p);
        return;
    }

    const titulo = document.createElement("strong");
    titulo.textContent = tema.titulo;
    box.appendChild(titulo);

    const lista = document.createElement("ol");
    tema.pasos.forEach((paso) => {
        const li = document.createElement("li");
        li.textContent = paso;
        lista.appendChild(li);
    });
    box.appendChild(lista);

    resaltarCampoGuia(tema.targetId);
}

function detectarClaveGuia(texto) {
    const t = String(texto || "").toLowerCase().trim();
    if (!t) return null;

    if (t.includes("saldo") || t.includes("abrir") || t.includes("inicial") || t.includes("caja inicial")) return "saldo";
    if (t.includes("compra") || t.includes("comprar") || t.includes("kilo") || t.includes("recibo temporal")) return "compra";
    if (t.includes("ticket") || t.includes("imprimir") || t.includes("comprobante")) return "recibo";
    if (t.includes("venta") || t.includes("vender")) return "venta";
    if (t.includes("cerrar") || t.includes("cierre") || t.includes("arqueo")) return "cierre";
    if (t.includes("excel") || t.includes("exportar") || t.includes("xlsx")) return "excel";
    return "desconocido";
}

function toggleBotGuia() {
    const modal = document.getElementById("ventanaBotGuia");
    const input = document.getElementById("botInputBusqueda");
    if (!modal) return;

    modal.classList.toggle("oculto");

    if (!modal.classList.contains("oculto")) {
        const box = obtenerContenedorGuia();
        if (box && box.children.length === 0) {
            renderizarSaludoGuia();
        }
        input?.focus();
    }
}

function mostrarPasosBoth(clave) {
    const modal = document.getElementById("ventanaBotGuia");
    if (modal && modal.classList.contains("oculto")) {
        modal.classList.remove("oculto");
    }
    if (typeof mostrarPasosBot === "function") {
        mostrarPasosBot(clave);
    }
}
window.mostrarPasosBoth = mostrarPasosBoth;

function buscarEnBot() {
    const input = document.getElementById("botInputBusqueda");
    if (!input) return;

    const texto = input.value.trim();
    if (!texto) {
        renderizarSaludoGuia();
        return;
    }

    const clave = detectarClaveGuia(texto);
    if (clave === "desconocido") {
        renderizarGuiaTema(null);
    } else {
        renderizarGuiaTema(clave);
    }
}

function ejecutarBusquedaBot(event) {
    if (event?.key === "Enter") {
        event.preventDefault();
        buscarEnBot();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    renderizarSaludoGuia();
});

function toggleBotGuia() {
    const modal = document.getElementById("ventanaBotGuia");
    const box = document.getElementById("botRespuestaContenedor");
    const input = document.getElementById("bothInputBusqueda");
    if (!modal) return;

    modal.classList.toggle("oculto");

    if (!modal.classList.contains("oculto")) {
        if (box && box.children.length === 0 && typeof renderizarSaludoGuia === "function") {
            renderizarSaludoGuia();
        }
        input?.focus();
    }
}

window.toggleBotGuia = toggleBotGuia;
window.mostrarPasosBoth = typeof mostrarPasosBot === "function" ? mostrarPasosBot : window.mostrarPasosBoth;

document.addEventListener("DOMContentLoaded", () => {
    const btnAbrir = document.getElementById("btnToggleBot");
    const btnCerrar = document.getElementById("both-close-btn");
    const btnEnviar = document.getElementById("both-send");
    const input = document.getElementById("bothInputBusqueda");

    if (btnAbrir) {
        btnAbrir.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleBotGuia();
        };
    }

    if (btnCerrar) {
        btnCerrar.onclick = (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleBotGuia();
        };
    }

    if (btnEnviar && typeof buscarEnBot === "function") {
        btnEnviar.onclick = (e) => {
            e.preventDefault();
            buscarEnBot();
        };
    }

    if (input && typeof buscarEnBot === "function") {
        input.onkeydown = (e) => {
            if (e.key === "Enter") {
                e.preventDefault();
                buscarEnBot();
            }
        };
    }
});

window.mostrarPasosBoth = function (clave) {
    const modal = document.getElementById("ventanaBotGuia");
    const box = document.getElementById("botRespuestaContenedor");
    if (modal) modal.classList.remove("oculto");

    if (typeof renderizarGuiaTema === "function") {
        renderizarGuiaTema(clave);
        return;
    }

    if (!box) return;
    const guia = (typeof GUIAS_RECICLAJE !== "undefined" && GUIAS_RECICLAJE.temas?.[clave]) || null;
    if (!guia) {
        box.textContent = `No encontré guía para "${clave}".`;
        return;
    }

    box.innerHTML = "";
    const strong = document.createElement("strong");
    strong.textContent = guia.titulo;
    const ol = document.createElement("ol");
    guia.pasos.forEach((p) => {
        const li = document.createElement("li");
        li.textContent = p;
        ol.appendChild(li);
    });
    box.append(strong, ol);

    if (guia.targetId && typeof resaltarCampoGuia === "function") {
        resaltarCampoGuia(guia.targetId);
    }
};
