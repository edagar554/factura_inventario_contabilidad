// ==========================================
// ASISTENTE VIRTUAL DE REDCOO (FAQ OPERATIVO)
// ==========================================

const redcoGuiaBot = [
    {
        id: "saldo",
        keywords: ["saldo", "inicial", "empezar", "caja", "arrancar"],
        pregunta: "¿Cómo registrar el saldo inicial?",
        pasos: [
            "1. Ubícate en la primera tarjeta del panel llamada **Saldo Inicial**.",
            "2. Ingresa la cantidad de dinero con la que arranca la caja en el campo de texto.",
            "3. Haz clic en el botón **Registrar Saldo** para que el sistema lo active."
        ]
    },
    {
        id: "compra",
        keywords: ["compra", "registrar", "material", "kilos", "precio", "efectivo", "transferencia"],
        pregunta: "¿Cómo registrar una compra de material?",
        pasos: [
            "1. Ve a la tarjeta **🟢 Compra de Material**.",
            "2. Selecciona el **Material** en el menú desplegable.",
            "3. Escribe los **Kilos** medidos en báscula y el **Precio x Kg**.",
            "4. Elige el **Método de Pago** (Efectivo o Transferencia).",
            "5. Haz clic en **Registrar Compra** para agregarlo al recibo temporal."
        ]
    },
    {
        id: "recibo",
        keywords: ["recibo", "temporal", "finalizar", "ticket", "imprimir", "cancelar"],
        pregunta: "¿Cómo finalizar el recibo e imprimir el ticket?",
        pasos: [
            "1. Revisa los ítems acumulados en la tarjeta **🛒 Recibo de Compra Actual**.",
            "2. Haz clic en el botón **✅ Finalizar compra**.",
            "3. Una vez finalizado, se habilitará el botón **🖨️ Imprimir ticket** para entregárselo al cliente.",
            "4. Si necesitas borrar todo el recibo antes de terminar, usa el botón **❌ Cancelar**."
        ]
    },
    {
        id: "venta",
        keywords: ["venta", "vender", "salida", "material"],
        pregunta: "¿Cómo registrar la venta de material?",
        pasos: [
            "1. Dirígete a la tarjeta **🔵 Venta de Material**.",
            "2. Selecciona el material que vas a despachar.",
            "3. Ingresa los kilos y el precio de venta acordado.",
            "4. Haz clic en registrar para descontarlo del inventario y sumar el dinero a caja."
        ]
    },
    {
        id: "cierre",
        keywords: ["cierre", "caja", "terminar", "turno", "dia"],
        pregunta: "¿Cómo hacer el cierre de caja?",
        pasos: [
            "1. Ubícate en la tarjeta central de acciones (**Recibo de Compra Actual** / controles generales).",
            "2. Haz clic en el botón **🔒 Cerrar Caja** cuando vayas a terminar el turno.",
            "3. Verifica que los totales de compras, ventas y saldo en caja coincidan con el dinero físico."
        ]
    },
    {
        id: "excel",
        keywords: ["excel", "exportar", "reporte", "descargar"],
        pregunta: "¿Cómo exportar los datos a Excel?",
        pasos: [
            "1. Busca el botón **📤 Exportar Excel** en el panel de control.",
            "2. Haz clic sobre él para descargar automáticamente el archivo con todos los movimientos y contabilidad."
        ]
    }
];

// Función para abrir o cerrar el modal flotante
function toggleBotGuia() {
    const modal = document.getElementById("ventanaBotGuia");
    if (modal) {
        modal.classList.toggle("oculto");
    }
}

// Muestra los pasos cuando se pulsa una de las etiquetas rápidas
function mostrarPasosBot(idGuia) {
    const guia = redcoGuiaBot.find(item => item.id === idGuia);
    const contenedor = document.getElementById("botRespuestaContenedor");
    
    if (guia && contenedor) {
        let htmlPasos = `<h5>${guia.pregunta}</h5><ul>`;
        guia.pasos.forEach(paso => {
            // Formatear texto en negrita entre asteriscos
            let pasoFormateado = paso.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            htmlPasos += `<li>${pasoFormateado}</li>`;
        });
        htmlPasos += `</ul>`;
        contenedor.innerHTML = htmlPasos;
    }
}

// Búsqueda por palabras clave
function consultarBotGuia(textoUsuario) {
    const query = textoUsuario.toLowerCase();
    let resultados = [];

    redcoGuiaBot.forEach(item => {
        const coincide = item.keywords.some(palabra => query.includes(palabra));
        if (coincide) {
            resultados.push(item);
        }
    });

    if (resultados.length === 0) {
        return [{
            pregunta: "No encontré una guía exacta",
            pasos: ["Intenta buscar por palabras clave como: **compra**, **cierre**, **saldo**, **recibo** o **excel**."]
        }];
    }

    return resultados;
}

// Ejecuta la búsqueda desde el input
function buscarEnBot() {
    const input = document.getElementById("botInputBusqueda");
    if (!input) return;
    
    const query = input.value.trim();
    if (!query) return;

    const resultados = consultarBotGuia(query);
    const contenedor = document.getElementById("botRespuestaContenedor");
    
    if (contenedor) {
        let htmlResultados = "";
        resultados.forEach(item => {
            htmlResultados += `<h5>${item.pregunta}</h5><ul>`;
            item.pasos.forEach(paso => {
                let pasoFormateado = paso.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
                htmlResultados += `<li>${pasoFormateado}</li>`;
            });
            htmlResultados += `</ul>`;
        });
        contenedor.innerHTML = htmlResultados;
    }
}

// Detectar la tecla Enter en el buscador
function ejecutarBusquedaBot(event) {
    if (event.key === "Enter") {
        buscarEnBot();
    }
}