function obtenerIdentificadorTenant() {
    const metaTenant = document.querySelector('meta[name="saas-tenant"]')?.content?.trim();
    const dataTenant = document.body?.dataset?.tenant?.trim();
    const raw = (dataTenant || metaTenant || 'lupita').toLowerCase();
    return raw.replace(/[^a-z0-9_-]/g, '_') || 'lupita';
} // --- Fin obtenerIdentificadorTenant ---

function obtenerNombreModulo() {
    const metaModulo = document.querySelector('meta[name="saas-module"]')?.content?.trim();
    const dataRubro = document.body?.dataset?.rubro?.trim();
    const raw = (dataRubro || metaModulo || 'parqueadero').toLowerCase();
    return raw.replace(/[^a-z0-9_-]/g, '_') || 'parqueadero';
} // --- Fin obtenerNombreModulo ---

const TENANT_ACTUAL = obtenerIdentificadorTenant();
const MODULO_ACTUAL = obtenerNombreModulo();

const CLAVE_HISTORIAL_TENANT = `saas_${MODULO_ACTUAL}_${TENANT_ACTUAL}_historial`;
const CLAVE_CONFIG_TICKET = `saas_${MODULO_ACTUAL}_${TENANT_ACTUAL}_ticket_cfg`;

let historial = JSON.parse(localStorage.getItem(CLAVE_HISTORIAL_TENANT)) || [];
let chartBarras;
let chartPastel;
let cajaCerrada = false;
let totalCierreCaja = 0;

const configTicketPorDefecto = {
    nombreNegocio: TENANT_ACTUAL === 'lupita' ? 'PARQUEADERO LUPITA' : `PARQUEADERO ${TENANT_ACTUAL.toUpperCase()}`,
    nit: '',
    direccion: '',
    tituloTicket: 'Ticket de Ingreso',
    mensajePie: 'Gracias por su visita'
};

let configTicket = obtenerConfigTicket();

function escaparTextoTicket(valor) {
    return String(valor ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
} // --- Fin escaparTextoTicket ---

window.onload = () => {
    const inputFecha = document.getElementById('fecha');
    if (inputFecha) {
        inputFecha.valueAsDate = new Date();
    }

    const inputBuscador = document.getElementById('buscador');
    if (inputBuscador) {
        inputBuscador.addEventListener('input', () => actualizarVista());
    }

    actualizarVista();
}; // --- Fin window.onload ---

function registrarDatos() {
    if (cajaCerrada) {
        alert("⚠️ La caja ya fue cerrada. No se pueden agregar más movimientos.");
        return;
    }

    const fecha = document.getElementById('fecha').value;
    const cliente = document.getElementById('cliente').value.trim();
    const placa = document.getElementById('placa').value.trim().toUpperCase();
    const automoviles = parseFloat(document.getElementById('ingresoAutomoviles').value) || 0;
    const motos = parseFloat(document.getElementById('ingresoMotos').value) || 0;

    if (!fecha || !cliente || !placa) {
        alert("Por favor completa: Fecha, Cliente y Placa");
        return;
    }

    const nuevoRegistro = {
        id: Date.now(),
        tenant: TENANT_ACTUAL,
        fecha,
        cliente,
        placa,
        automoviles,
        motos,
        total: automoviles + motos
    };

    historial.push(nuevoRegistro);
    localStorage.setItem(CLAVE_HISTORIAL_TENANT, JSON.stringify(historial));

    document.getElementById('cliente').value = "";
    document.getElementById('placa').value = "";
    document.getElementById('ingresoAutomoviles').value = "";
    document.getElementById('ingresoMotos').value = "";

    actualizarVista();
} // --- Fin registrarDatos ---

function actualizarVista() {
    const tbody = document.querySelector('#tablaHistorial tbody');
    if (!tbody) return;
    tbody.innerHTML = "";

    const filtro = (document.getElementById('buscador')?.value || '').trim().toLowerCase();

    const ordenados = [...historial]
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha) || (b.id || 0) - (a.id || 0))
        .filter(reg => {
            if (!filtro) return true;
            return (
                (reg.placa || '').toLowerCase().includes(filtro) ||
                (reg.cliente || '').toLowerCase().includes(filtro) ||
                (reg.fecha || '').toLowerCase().includes(filtro)
            );
        });

    const etiquetas = [];
    const datosAutomoviles = [];
    const datosMotos = [];

    let acumuladoAutomoviles = 0;
    let acumuladoMotos = 0;

    historial.forEach(reg => {
        acumuladoAutomoviles += (reg.automoviles ?? reg.carretas ?? 0);
        acumuladoMotos += (reg.motos || 0);
    });

    ordenados.forEach((reg, idx) => {
        const regId = reg.id ?? idx;
        const valAutomoviles = reg.automoviles ?? reg.carretas ?? 0;
        const valMotos = reg.motos || 0;
        const valTotal = reg.total ?? (valAutomoviles + valMotos);

        const fila = `
            <tr>
                <td>${reg.fecha}</td>
                <td>${reg.cliente || 'N/A'}</td>
                <td><span class="badge-placa">${reg.placa || '---'}</span></td>
                <td>$ ${valAutomoviles.toLocaleString()}</td>
                <td>$ ${valMotos.toLocaleString()}</td>
                <td><strong>$ ${valTotal.toLocaleString()}</strong></td>
                <td>
                    <button type="button" class="btn-row-delete" onclick="eliminarRegistro(${regId})" title="Eliminar registro">🗑️</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += fila;

        etiquetas.push(reg.placa || reg.fecha);
        datosAutomoviles.push(valAutomoviles);
        datosMotos.push(valMotos);
    });

    const elAutomoviles = document.getElementById('sumaAutomoviles');
    const elMotos = document.getElementById('sumaMotos');
    const elTotal = document.getElementById('sumaTotal');

    if (elAutomoviles && elMotos && elTotal) {
        elAutomoviles.innerText = `$ ${acumuladoAutomoviles.toLocaleString()}`;
        elMotos.innerText = `$ ${acumuladoMotos.toLocaleString()}`;
        elTotal.innerText = `$ ${(acumuladoAutomoviles + acumuladoMotos).toLocaleString()}`;
    }

    renderGrafica(
        etiquetas.slice(0, 10).reverse(),
        datosAutomoviles.slice(0, 10).reverse(),
        datosMotos.slice(0, 10).reverse()
    );
} // --- Fin actualizarVista ---

function renderGrafica(labels, dAutomoviles, dMotos) {
    const canvasBarras = document.getElementById('graficaBarras');
    const canvasPastel = document.getElementById('graficaPastel');
    if (!canvasBarras || !canvasPastel) return;

    const ctxBarras = canvasBarras.getContext('2d');
    const ctxPastel = canvasPastel.getContext('2d');

    if (chartBarras) chartBarras.destroy();
    if (chartPastel) chartPastel.destroy();

    chartBarras = new Chart(ctxBarras, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                { label: 'Automóviles ($)', data: dAutomoviles, backgroundColor: '#3498db', borderRadius: 5 },
                { label: 'Motos ($)', data: dMotos, backgroundColor: '#f1c40f', borderRadius: 5 }
            ]
        },
        options: { responsive: true, maintainAspectRatio: false }
    });

    const totalA = dAutomoviles.reduce((a, b) => a + b, 0);
    const totalM = dMotos.reduce((a, b) => a + b, 0);

    chartPastel = new Chart(ctxPastel, {
        type: 'doughnut',
        data: {
            labels: ['Total Automóviles', 'Total Motos'],
            datasets: [{
                data: [totalA, totalM],
                backgroundColor: ['#3498db', '#f1c40f'],
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { title: { display: true, text: 'Distribución de Ingresos (%)' } }
        }
    });
} // --- Fin renderGrafica ---

function eliminarRegistro(id) {
    if (!confirm("¿Seguro que quieres borrar este registro?")) return;

    historial = historial.filter(item => item.id !== id);
    localStorage.setItem(CLAVE_HISTORIAL_TENANT, JSON.stringify(historial));

    const buscador = document.getElementById('buscador');
    if (buscador) buscador.value = "";

    actualizarVista();
} // --- Fin eliminarRegistro ---

function limpiarDatos() {
    if (!confirm("⚠️ ¿Borrar todo el historial de este negocio?")) return;
    localStorage.removeItem(CLAVE_HISTORIAL_TENANT);
    historial = [];
    actualizarVista();
} // --- Fin limpiarDatos ---

function cerrarCaja() {
    if (!confirm("¿Deseas cerrar la caja del día?")) return;

    totalCierreCaja = historial.reduce((acc, mov) => acc + (mov.total || 0), 0);
    cajaCerrada = true;

    const btnSave = document.querySelector(".btn-save");
    if (btnSave) btnSave.disabled = true;

    alert("✅ Caja cerrada. Total del día: $" + totalCierreCaja.toLocaleString());
} // --- Fin cerrarCaja ---

/* --- Personalización e Impresión de Ticket SaaS Tenant --- */
function obtenerConfigTicket() {
    const guardada = JSON.parse(localStorage.getItem(CLAVE_CONFIG_TICKET));
    return { ...configTicketPorDefecto, ...(guardada || {}) };
} // --- Fin obtenerConfigTicket ---

function cargarCamposConfigTicket() {
    configTicket = obtenerConfigTicket();
    const elNombre = document.getElementById('cfgNombreNegocio');
    const elNit = document.getElementById('cfgNit');
    const elDireccion = document.getElementById('cfgDireccion');
    const elTitulo = document.getElementById('cfgTituloTicket');
    const elMensaje = document.getElementById('cfgMensajePie');

    if (elNombre) elNombre.value = configTicket.nombreNegocio;
    if (elNit) elNit.value = configTicket.nit;
    if (elDireccion) elDireccion.value = configTicket.direccion;
    if (elTitulo) elTitulo.value = configTicket.tituloTicket;
    if (elMensaje) elMensaje.value = configTicket.mensajePie;
} // --- Fin cargarCamposConfigTicket ---

function toggleConfigTicket() {
    const panel = document.getElementById('panelConfigTicket');
    if (!panel) return;
    panel.classList.toggle('hidden');
    if (!panel.classList.contains('hidden')) {
        cargarCamposConfigTicket();
    }
} // --- Fin toggleConfigTicket ---

function guardarConfigTicket() {
    const nuevaConfig = {
        nombreNegocio: (document.getElementById('cfgNombreNegocio')?.value || '').trim() || configTicketPorDefecto.nombreNegocio,
        nit: (document.getElementById('cfgNit')?.value || '').trim(),
        direccion: (document.getElementById('cfgDireccion')?.value || '').trim(),
        tituloTicket: (document.getElementById('cfgTituloTicket')?.value || '').trim() || configTicketPorDefecto.tituloTicket,
        mensajePie: (document.getElementById('cfgMensajePie')?.value || '').trim() || configTicketPorDefecto.mensajePie
    };

    localStorage.setItem(CLAVE_CONFIG_TICKET, JSON.stringify(nuevaConfig));
    configTicket = nuevaConfig;
    alert(`✅ Plantilla del ticket guardada para ${configTicket.nombreNegocio}.`);
    toggleConfigTicket();
} // --- Fin guardarConfigTicket ---

function restablecerConfigTicket() {
    if (!confirm("¿Restablecer los datos del ticket a los valores por defecto de este negocio?")) return;
    localStorage.removeItem(CLAVE_CONFIG_TICKET);
    configTicket = { ...configTicketPorDefecto };
    cargarCamposConfigTicket();
} // --- Fin restablecerConfigTicket ---

function imprimirTicket() {
    if (historial.length === 0) {
        alert("No hay movimientos para imprimir.");
        return;
    }

    configTicket = obtenerConfigTicket();
    const ultimo = historial[historial.length - 1];
    const valorAuto = ultimo.automoviles ?? ultimo.carretas ?? 0;
    const valorMoto = ultimo.motos || 0;
    const ventana = window.open("", "_blank", "width=300,height=600");

    const nombreSeguro = escaparTextoTicket(configTicket.nombreNegocio);
    const tituloSeguro = escaparTextoTicket(configTicket.tituloTicket);
    const mensajeSeguro = escaparTextoTicket(configTicket.mensajePie);
    const fechaSegura = escaparTextoTicket(ultimo.fecha);
    const clienteSeguro = escaparTextoTicket(ultimo.cliente);
    const placaSegura = escaparTextoTicket(ultimo.placa);

    const lineaNit = configTicket.nit
        ? `<div class="subdato">${escaparTextoTicket(configTicket.nit)}</div>`
        : "";
    const lineaDireccion = configTicket.direccion
        ? `<div class="subdato">${escaparTextoTicket(configTicket.direccion)}</div>`
        : "";

    ventana.document.write(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>Ticket - ${nombreSeguro}</title>
            <link rel="stylesheet" href="styles.css">
        </head>
        <body>
            <div class="ticket">
                <h2>${nombreSeguro}</h2>
                ${lineaNit}
                ${lineaDireccion}
                <h3>${tituloSeguro}</h3>
                <hr>
                <div>Fecha: ${fechaSegura}</div>
                <div>Cliente: ${clienteSeguro}</div>
                <div>Placa: ${placaSegura}</div>
                <hr>
                <div class="linea">
                    <span>Automóviles</span>
                    <span>$${valorAuto.toLocaleString()}</span>
                </div>
                <div class="linea">
                    <span>Motos</span>
                    <span>$${valorMoto.toLocaleString()}</span>
                </div>
                <hr>
                <div class="linea total">
                    <span>TOTAL</span>
                    <span>$${ultimo.total.toLocaleString()}</span>
                </div>
                <hr>
                <p class="center">${mensajeSeguro}</p>
                <p class="center">${new Date().toLocaleTimeString()}</p>
            </div>
            <script>
                window.print();
                window.onafterprint = () => window.close();
            </script>
        </body>
        </html>
    `);

    ventana.document.close();
} // --- Fin imprimirTicket ---

function exportarExcel() {
    if (!cajaCerrada) {
        alert("⚠️ Debes cerrar la caja antes de exportar.");
        return;
    }

    if (historial.length === 0) {
        alert("No hay datos");
        return;
    }

    const datosExcel = historial.map(({ id, ...mov }) => ({
        ...mov,
        Total_Recaudado_Dia: totalCierreCaja
    }));

    const ws = XLSX.utils.json_to_sheet(datosExcel);
    const wb = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(wb, ws, "Reporte");
    XLSX.writeFile(wb, `Reporte_${TENANT_ACTUAL}_${new Date().toISOString().slice(0, 10)}.xlsx`);
} // --- Fin exportarExcel ---