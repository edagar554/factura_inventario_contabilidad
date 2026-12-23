/* BOTH_GUIA.JS - Guía natural para REDCOO Reciclaje */
const GUIAS_REDCOO = {
    saludo: "¡Hola! Soy tu guía de REDCOO Reciclaje. ¿Qué necesitas hacer hoy? Toca un botón o escríbeme (saldo, compra, ticket, venta, cierre o excel).",
    temas: {
        saldo:  { titulo: "Saldo inicial",   resp: "Para arrancar el turno, pon el monto base en Saldo Inicial y pulsa Registrar Saldo. Así queda cuadrado el saldo en caja." },
        compra: { titulo: "Compra material", resp: "Elige el material, los kilos, el precio por kilo y el método de pago; registra cada ítem y cierra con Finalizar compra." },
        recibo: { titulo: "Ticket / recibo", resp: "Cuando la compra ya esté finalizada, usa la opción de imprimir ticket para entregar el comprobante." },
        venta:  { titulo: "Venta material",  resp: "Selecciona el material que sale, indica kilos y precio por kilo y registra la venta para actualizar caja e inventario." },
        cierre: { titulo: "Cierre de caja",  resp: "Revisa saldo inicial, compras, ventas y saldo actual; si necesitas respaldo, descarga el Excel antes de cerrar." },
        excel:  { titulo: "Exportar Excel",  resp: "Confirma que los movimientos estén al día y exporta el Excel para guardar el corte del turno." }
    }
};

const $guia = (id) => document.getElementById(id);

function pintarGuia(texto, titulo = "") {
    const box = $guia("botRespuestaContenedor");
    if (!box) return;
    box.innerHTML = "";

    if (titulo) {
        const h = document.createElement("strong");
        h.textContent = titulo;
        box.appendChild(h);
    }

    const p = document.createElement("p");
    p.style.margin = "4px 0 0";
    p.textContent = texto;
    box.appendChild(p);

    box.scrollTop = 0;
    const body = box.closest(".both-modal-body");
    if (body) body.scrollTop = body.scrollHeight;
}


function detectarTema(texto) {
    const t = String(texto || "").toLowerCase().trim();
    if (!t) return null;
    if (GUIAS_REDCOO.temas[t]) return t;
    if (/saldo|abrir|inicial/.test(t)) return "saldo";
    if (/compra|comprar|kilo|recibo/.test(t)) return "compra";
    if (/ticket|imprimir|comprobante/.test(t)) return "recibo";
    if (/venta|vender/.test(t)) return "venta";
    if (/cerrar|cierre|arqueo/.test(t)) return "cierre";
    if (/excel|exportar|xlsx/.test(t)) return "excel";
    return "desconocido";
}

function toggleBotGuia(forzarEstado) {
    const modal = $guia("ventanaBotGuia");
    if (!modal) return;

    const abrir = typeof forzarEstado === "boolean" ? forzarEstado : modal.classList.contains("oculto");
    modal.classList.toggle("oculto", !abrir);

    if (abrir) {
        const box = $guia("botRespuestaContenedor");
        if (box && !box.children.length) pintarGuia(GUIAS_REDCOO.saludo);
        $guia("bothInputBusqueda")?.focus();
    }
}

function mostrarPasosBoth(clave) {
    toggleBotGuia(true);
    const tema = GUIAS_REDCOO.temas[clave];
    if (tema) pintarGuia(tema.resp, tema.titulo);
    else pintarGuia("Cuéntame qué necesitas: saldo inicial, compra, ticket, venta, cierre o exportar a Excel.");
}

function buscarEnBot() {
    const input = $guia("bothInputBusqueda");
    if (!input) return;
    const texto = input.value.trim();
    if (!texto) return pintarGuia(GUIAS_REDCOO.saludo);

    const clave = detectarTema(texto);
    if (clave === "desconocido") {
        pintarGuia(`Entendí "${texto}", pero aquí te guío en saldo inicial, compra, ticket, venta, cierre o Excel.`);
    } else {
        mostrarPasosBoth(clave);
    }
    input.value = "";
}

function ejecutarBusquedaBot(event) {
    if (event?.key === "Enter") {
        event.preventDefault();
        buscarEnBot();
    }
}

Object.assign(window, { toggleBotGuia, mostrarPasosBoth, buscarEnBot, ejecutarBusquedaBot });

document.addEventListener("DOMContentLoaded", () => {
    pintarGuia(GUIAS_REDCOO.saludo);
    $guia("btnToggleBot")?.addEventListener("click", () => toggleBotGuia());
    $guia("both-close-btn")?.addEventListener("click", () => toggleBotGuia(false));
    $guia("both-send")?.addEventListener("click", buscarEnBot);
    $guia("bothInputBusqueda")?.addEventListener("keydown", ejecutarBusquedaBot);
});


