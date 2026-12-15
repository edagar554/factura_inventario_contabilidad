
/* =========================================================
   EDGAR SAAS - PORTAL PROFESIONAL DEL CONTADOR
   contador.js
   Versión de interfaz demostrativa
   ========================================================= */

"use strict";

/* =========================================================
   1. DATOS DEMOSTRATIVOS
   ========================================================= */

const movimientosEjemplo = [
  {
    fecha: "2026-12-01",
    concepto: "Venta mostrador - Cliente general",
    tipo: "ingreso",
    medioPago: "Efectivo",
    monto: 185000,
    estado: "revisado"
  },
  {
    fecha: "2026-12-01",
    concepto: "Compra mercancía / insumos",
    tipo: "egreso",
    medioPago: "Transferencia",
    monto: 92000,
    estado: "pendiente"
  },
  {
    fecha: "2026-12-02",
    concepto: "Servicio / facturación del día",
    tipo: "ingreso",
    medioPago: "Nequi / Bancolombia",
    monto: 240000,
    estado: "pendiente"
  },
  {
    fecha: "2026-12-02",
    concepto: "Ajuste o gasto operativo menor",
    tipo: "egreso",
    medioPago: "Efectivo",
    monto: 35000,
    estado: "observado"
  }
];

const CONFIG_PAISES = {
  CO: { nombre: "Colombia", locale: "es-CO", moneda: "COP", tasaDesdeCOP: 1, decimales: 0 },
  CL: { nombre: "Chile", locale: "es-CL", moneda: "CLP", tasaDesdeCOP: 0.24, decimales: 0 },
  MX: { nombre: "México", locale: "es-MX", moneda: "MXN", tasaDesdeCOP: 0.00567, decimales: 2 },
  BR: { nombre: "Brasil", locale: "pt-BR", moneda: "BRL", tasaDesdeCOP: 0.00145, decimales: 2 },
  PE: { nombre: "Perú", locale: "es-PE", moneda: "PEN", tasaDesdeCOP: 0.00095, decimales: 2 },
  PR: { nombre: "Puerto Rico", locale: "en-US", moneda: "USD", tasaDesdeCOP: 1 / 3481.55, decimales: 2 },
  US: { nombre: "Estados Unidos", locale: "en-US", moneda: "USD", tasaDesdeCOP: 1 / 3481.55, decimales: 2 },
  AR: { nombre: "Argentina", locale: "es-AR", moneda: "ARS", tasaDesdeCOP: 0.28, decimales: 2 },
  EC: { nombre: "Ecuador", locale: "es-EC", moneda: "USD", tasaDesdeCOP: 1 / 3481.55, decimales: 2 }
};
let paisActual = "CO";
let formatoMoneda = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0
});

function obtenerConfigPais(codigo = paisActual) {
  return CONFIG_PAISES[codigo] || CONFIG_PAISES.CO;
} // fin obtenerConfigPais

function convertirMontoDesdeCOP(valorCOP, codigo = paisActual) {
  const config = obtenerConfigPais(codigo);
  const numero = Number(valorCOP) || 0;
  return numero * config.tasaDesdeCOP;
} // fin convertirMontoDesdeCOP

const nombresVistas = {
  dashboard: "Panel ejecutivo",
  empresas: "Empresas y clientes",
  comprobantes: "Comprobantes contables",
  cuentas: "Plan de cuentas PUC",
  movimientos: "Movimientos financieros",
  libros: "Libros contables",
  balance: "Balance de prueba",
  estados: "Estados financieros",
  conciliacion: "Conciliación bancaria",
  tributaria: "Gestión tributaria",
  auditoria: "Auditoría y cierres"
};

/* =========================================================
   3. FILTROS
   ========================================================= */

function obtenerMovimientosFiltrados(movimientos) {

  const desde = document.getElementById("fechaDesde").value;
  const hasta = document.getElementById("fechaHasta").value;
  const tipo = document.getElementById("filtroTipo").value;

  if (desde && hasta && desde > hasta) {
    return [];
  }

  return movimientos.filter((item) => {

    if (desde && item.fecha < desde) {
      return false;
    }

    if (hasta && item.fecha > hasta) {
      return false;
    }

    if (tipo !== "todos" && item.tipo !== tipo) {
      return false;
    }

    return true;

  });

}

/* =========================================================
   4. CÁLCULOS FINANCIEROS
   ========================================================= */

function calcularResumenContable(movimientos) {

  let ingresos = 0;
  let egresos = 0;

  for (const item of movimientos) {

    const valor = convertirMontoDesdeCOP(item.monto, paisActual);

    if (item.tipo === "ingreso") {
      ingresos += valor;
    }

    if (item.tipo === "egreso") {
      egresos += valor;
    }

  }

  return {
    ingresos,
    egresos,
    balance: ingresos - egresos,
    registros: movimientos.length
  };

} // fin calcularResumenContable

/* =========================================================
   5. ACTUALIZACIÓN DE INDICADORES
   ========================================================= */

function actualizarElemento(id, valor) {

  const elemento = document.getElementById(id);

  if (elemento) {
    elemento.textContent = valor;
  }

} // fin actualizarElemento

function renderizarKpis(resumen) {

  actualizarElemento(
    "kpiIngresos",
    formatoMoneda.format(resumen.ingresos)
  );

  actualizarElemento(
    "kpiEgresos",
    formatoMoneda.format(resumen.egresos)
  );

  actualizarElemento(
    "kpiBalance",
    formatoMoneda.format(resumen.balance)
  );

  actualizarElemento(
    "kpiRegistros",
    resumen.registros
  );

  actualizarElemento(
    "kpiIngresosMovimientos",
    formatoMoneda.format(resumen.ingresos)
  );

  actualizarElemento(
    "kpiEgresosMovimientos",
    formatoMoneda.format(resumen.egresos)
  );

  actualizarElemento(
    "kpiBalanceMovimientos",
    formatoMoneda.format(resumen.balance)
  );

}

/* =========================================================
   6. CONTROL DE ESTADOS
   ========================================================= */

function obtenerClaseEstado(estado) {

  if (estado === "revisado") {
    return "badge-estado badge-revisado";
  }

  if (estado === "observado") {
    return "badge-estado badge-observado";
  }

  return "badge-estado badge-pendiente";

}

function renderizarEstadosRevision(movimientos) {

  const pendientes = movimientos.filter(
    item => item.estado === "pendiente"
  ).length;

  const revisados = movimientos.filter(
    item => item.estado === "revisado"
  ).length;

  const observados = movimientos.filter(
    item => item.estado === "observado"
  ).length;

  actualizarElemento("totalPendientes", pendientes);
  actualizarElemento("totalRevisados", revisados);
  actualizarElemento("totalObservados", observados);

}

/* =========================================================
   7. TABLA DE MOVIMIENTOS
   ========================================================= */

function renderizarTabla(movimientos) {

  const tbody = document.getElementById("cuerpoMovimientos");

  tbody.innerHTML = "";

  actualizarElemento(
    "contadorResultados",
    movimientos.length + " registros"
  );

  if (movimientos.length === 0) {

    const filaVacia = document.createElement("tr");
    const celdaVacia = document.createElement("td");

    celdaVacia.colSpan = 6;

    celdaVacia.textContent =
      "No hay movimientos para los filtros seleccionados.";

    filaVacia.appendChild(celdaVacia);
    tbody.appendChild(filaVacia);

    return;

  }

  for (const item of movimientos) {

    const fila = document.createElement("tr");

    const celdaFecha = document.createElement("td");
    celdaFecha.textContent = item.fecha;

    const celdaConcepto = document.createElement("td");
    celdaConcepto.textContent = item.concepto;

    const celdaTipo = document.createElement("td");
    celdaTipo.textContent =
      item.tipo === "ingreso" ? "Ingreso" : "Egreso";

    const celdaMedio = document.createElement("td");
    celdaMedio.textContent = item.medioPago || "-";

    const celdaMonto = document.createElement("td");
    celdaMonto.textContent = formatoMoneda.format(
      Number(item.monto) || 0
    );

    celdaMonto.className =
      item.tipo === "ingreso" ? "texto-ingreso" : "texto-egreso";

    const celdaEstado = document.createElement("td");

    const badge = document.createElement("span");

    badge.textContent = item.estado || "pendiente";
    badge.className = obtenerClaseEstado(item.estado);

    celdaEstado.appendChild(badge);

    fila.append(
      celdaFecha,
      celdaConcepto,
      celdaTipo,
      celdaMedio,
      celdaMonto,
      celdaEstado
    );

    tbody.appendChild(fila);

  }

}

/* =========================================================
   8. EXPORTACIÓN CSV
   ========================================================= */

function exportarMovimientosCsv(movimientos) {

  if (movimientos.length === 0) {
    alert("No existen movimientos para exportar.");
    return;
  }

  const encabezados = [
    "Fecha",
    "Concepto",
    "Tipo",
    "Medio de pago",
    "Monto",
    "Estado"
  ];

  const filas = movimientos.map(item => [

    item.fecha,
    item.concepto,
    item.tipo,
    item.medioPago || "",
    Number(item.monto) || 0,
    item.estado || "pendiente"

  ]);

  const contenidoCsv = [encabezados, ...filas]
    .map(fila =>
      fila
        .map(valor =>
          `"${String(valor).replace(/"/g, '""')}"`
        )
        .join(";")
    )
    .join("\r\n");

  const blob = new Blob(
    ["\uFEFF" + contenidoCsv],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);

  const enlace = document.createElement("a");

  enlace.href = url;

  enlace.download =
    `reporte_contador_${new Date().toISOString().slice(0, 10)}.csv`;

  document.body.appendChild(enlace);

  enlace.click();

  document.body.removeChild(enlace);

  setTimeout(() => URL.revokeObjectURL(url), 1000);

}

/* =========================================================
   9. ACTUALIZACIÓN GENERAL
   ========================================================= */

function actualizarVistaContador(movimientosBase) {

  const filtrados = obtenerMovimientosFiltrados(
    movimientosBase
  );

  const resumen = calcularResumenContable(filtrados);

  renderizarKpis(resumen);

  renderizarTabla(filtrados);

  renderizarEstadosRevision(filtrados);

}

/* =========================================================
   10. NAVEGACIÓN ENTRE MÓDULOS
   ========================================================= */

function cambiarVista(nombreVista) {

  const vista = document.getElementById(
    "vista-" + nombreVista
  );

  if (!vista || !nombresVistas[nombreVista]) {
    return;
  }

  document.querySelectorAll(".vista-contenido").forEach(
    elemento => elemento.classList.remove("activa")
  );

  document.querySelectorAll(".nav-item").forEach(
    boton => boton.classList.remove("activo")
  );

  vista.classList.add("activa");

  document.querySelectorAll(".nav-item").forEach(boton => {

    if (boton.dataset.vista === nombreVista) {
      boton.classList.add("activo");
    }

  });

  actualizarElemento(
    "tituloVista",
    nombresVistas[nombreVista]
  );

  const sidebar = document.getElementById("contadorSidebar");

  sidebar.classList.remove("abierto");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}

/* =========================================================
   11. NAVEGACIÓN Y EVENTOS
   ========================================================= */

function inicializarNavegacion() {

  document.querySelectorAll("[data-vista]").forEach(elemento => {

    elemento.addEventListener("click", () => {

      cambiarVista(elemento.dataset.vista);

    });

  });

  const btnMenu = document.getElementById("btnMenu");

  const sidebar = document.getElementById("contadorSidebar");

  btnMenu.addEventListener("click", () => {

    sidebar.classList.toggle("abierto");

  });

}

/* =========================================================
   12. INICIALIZACIÓN DEL PORTAL
   ========================================================= */

/* =========================================================
   SELECTOR INTERNACIONAL DE PAÍS Y MONEDA
   ========================================================= */

function inicializarSelectorPais(movimientosTenant) {
  const selectorPais = document.getElementById("selectorPais");

  if (!selectorPais) return;

  const paisGuardado = localStorage.getItem("edgar_pais");

  paisActual = CONFIG_PAISES[paisGuardado] ? paisGuardado : "CO";

  selectorPais.value = paisActual;

  function aplicarConfiguracionPais(codigo) {
    const configuracion = CONFIG_PAISES[codigo];

    if (!configuracion) return;

    paisActual = codigo;

    formatoMoneda = new Intl.NumberFormat(configuracion.locale, {
      style: "currency",
      currency: configuracion.moneda,
      maximumFractionDigits: 0
    });

    localStorage.setItem("edgar_pais", codigo);

    const encabezado = document.getElementById("encabezadoMoneda");

    if (encabezado) {
      encabezado.textContent = "VALOR " + configuracion.moneda;
    }

    actualizarVistaContador(movimientosTenant);
  }

  aplicarConfiguracionPais(paisActual);

  selectorPais.addEventListener("change", function () {
    aplicarConfiguracionPais(this.value);
  });
}


function inicializarPortalContador(
  movimientosTenant = movimientosEjemplo
) {

  const fechaDesde = document.getElementById("fechaDesde");

  const fechaHasta = document.getElementById("fechaHasta");

  const filtroTipo = document.getElementById("filtroTipo");

  const btnExportarCsv = document.getElementById("btnExportarCsv");

  const btnLimpiarFiltros = document.getElementById(
    "btnLimpiarFiltros"
  );

  fechaDesde.addEventListener("change", () => {

    actualizarVistaContador(movimientosTenant);

  });

  fechaHasta.addEventListener("change", () => {

    actualizarVistaContador(movimientosTenant);

  });

  filtroTipo.addEventListener("change", () => {

    actualizarVistaContador(movimientosTenant);

  });

  btnExportarCsv.addEventListener("click", () => {

    const filtrados = obtenerMovimientosFiltrados(
      movimientosTenant
    );

    exportarMovimientosCsv(filtrados);

  });

  btnLimpiarFiltros.addEventListener("click", () => {

    fechaDesde.value = "";
    fechaHasta.value = "";
    filtroTipo.value = "todos";

    actualizarVistaContador(movimientosTenant);

  });

  inicializarNavegacion();
  inicializarSelectorPais(movimientosTenant);

  actualizarVistaContador(movimientosTenant);

}

/* =========================================================
   13. ARRANQUE
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  inicializarPortalContador();

});
