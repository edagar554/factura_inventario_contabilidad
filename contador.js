/* =========================================================
   EDGAR SAAS - PORTAL PROFESIONAL DEL CONTADOR
   contador.js
   Interfaz, navegación, filtros, renderizado y exportación
   ========================================================= */

"use strict";

/* =========================================================
   1. DATOS DEMOSTRATIVOS Y CATÁLOGO DE VISTAS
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
]; // fin movimientosEjemplo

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
}; // fin nombresVistas

const formatoBaseUI = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0
});

/* =========================================================
   2. FILTROS DE INTERFAZ
   ========================================================= */

function obtenerMovimientosFiltrados(movimientos) {
  const desdeEl = document.getElementById("fechaDesde");
  const hastaEl = document.getElementById("fechaHasta");
  const tipoEl = document.getElementById("filtroTipo");

  const desde = desdeEl ? desdeEl.value : "";
  const hasta = hastaEl ? hastaEl.value : "";
  const tipo = tipoEl ? tipoEl.value : "todos";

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
} // fin obtenerMovimientosFiltrados

/* =========================================================
   3. RESUMEN E INDICADORES (UI)
   ========================================================= */

function calcularResumenUI(movimientos) {
  let ingresos = 0;
  let egresos = 0;

  for (const item of movimientos) {
    const valor = Number(item.monto) || 0;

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
} // fin calcularResumenUI

function actualizarElemento(id, valor) {
  const elemento = document.getElementById(id);

  if (elemento) {
    elemento.textContent = valor;
  }
} // fin actualizarElemento

function renderizarKpis(resumen) {
  actualizarElemento("kpiIngresos", formatoBaseUI.format(resumen.ingresos));
  actualizarElemento("kpiEgresos", formatoBaseUI.format(resumen.egresos));
  actualizarElemento("kpiBalance", formatoBaseUI.format(resumen.balance));
  actualizarElemento("kpiRegistros", resumen.registros);

  actualizarElemento("kpiIngresosMovimientos", formatoBaseUI.format(resumen.ingresos));
  actualizarElemento("kpiEgresosMovimientos", formatoBaseUI.format(resumen.egresos));
  actualizarElemento("kpiBalanceMovimientos", formatoBaseUI.format(resumen.balance));
} // fin renderizarKpis

/* =========================================================
   4. ESTADOS DE REVISIÓN Y TABLA
   ========================================================= */

function obtenerClaseEstado(estado) {
  if (estado === "revisado") {
    return "badge-estado badge-revisado";
  }

  if (estado === "observado") {
    return "badge-estado badge-observado";
  }

  return "badge-estado badge-pendiente";
} // fin obtenerClaseEstado

function renderizarEstadosRevision(movimientos) {
  const pendientes = movimientos.filter((item) => item.estado === "pendiente").length;
  const revisados = movimientos.filter((item) => item.estado === "revisado").length;
  const observados = movimientos.filter((item) => item.estado === "observado").length;

  actualizarElemento("totalPendientes", pendientes);
  actualizarElemento("totalRevisados", revisados);
  actualizarElemento("totalObservados", observados);
} // fin renderizarEstadosRevision

function renderizarTabla(movimientos) {
  const tbody = document.getElementById("cuerpoMovimientos");
  if (!tbody) return;

  tbody.innerHTML = "";

  actualizarElemento("contadorResultados", movimientos.length + " registros");

  if (movimientos.length === 0) {
    const filaVacia = document.createElement("tr");
    const celdaVacia = document.createElement("td");

    celdaVacia.colSpan = 6;
    celdaVacia.textContent = "No hay movimientos para los filtros seleccionados.";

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
    celdaTipo.textContent = item.tipo === "ingreso" ? "Ingreso" : "Egreso";

    const celdaMedio = document.createElement("td");
    celdaMedio.textContent = item.medioPago || "-";

    const celdaMonto = document.createElement("td");
    celdaMonto.textContent = formatoBaseUI.format(Number(item.monto) || 0);
    celdaMonto.className = item.tipo === "ingreso" ? "texto-ingreso" : "texto-egreso";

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
} // fin renderizarTabla


/* =========================================================
   5. EXPORTACIÓN CSV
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

  const filas = movimientos.map((item) => [
    item.fecha,
    item.concepto,
    item.tipo,
    item.medioPago || "",
    Number(item.monto) || 0,
    item.estado || "pendiente"
  ]);

  const contenidoCsv = [encabezados, ...filas]
    .map((fila) =>
      fila
        .map((valor) => `"${String(valor).replace(/"/g, '""')}"`)
        .join(";")
    )
    .join("\r\n");

  const blob = new Blob(["\uFEFF" + contenidoCsv], {
    type: "text/csv;charset=utf-8;"
  });

  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");

  enlace.href = url;
  enlace.download = `reporte_contador_${new Date().toISOString().slice(0, 10)}.csv`;

  document.body.appendChild(enlace);
  enlace.click();
  document.body.removeChild(enlace);

  setTimeout(() => URL.revokeObjectURL(url), 1000);
} // fin exportarMovimientosCsv

/* =========================================================
   6. ACTUALIZACIÓN GENERAL DE INTERFAZ
   ========================================================= */

function actualizarVistaContador(movimientosBase) {
  const filtrados = obtenerMovimientosFiltrados(movimientosBase);
  const resumen = calcularResumenUI(filtrados);

  renderizarKpis(resumen);
  renderizarTabla(filtrados);
  renderizarEstadosRevision(filtrados);
} // fin actualizarVistaContador

/* =========================================================
   7. NAVEGACIÓN ENTRE MÓDULOS
   ========================================================= */

function cambiarVista(nombreVista) {
  const vista = document.getElementById("vista-" + nombreVista);

  if (!vista || !nombresVistas[nombreVista]) {
    return;
  }

  document.querySelectorAll(".vista-contenido").forEach((elemento) => {
    elemento.classList.remove("activa");
  });

  document.querySelectorAll("[data-vista]").forEach((boton) => {
    boton.classList.toggle("activo", boton.dataset.vista === nombreVista);
  });

  vista.classList.add("activa");

  actualizarElemento("tituloVista", nombresVistas[nombreVista]);

  const sidebar = document.getElementById("contadorSidebar");
  if (sidebar) {
    sidebar.classList.remove("abierto");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
} // fin cambiarVista

/* =========================================================
   8. NAVEGACIÓN Y EVENTOS DE INTERFAZ
   ========================================================= */

function inicializarNavegacion() {
  document.querySelectorAll("[data-vista]").forEach((elemento) => {
    elemento.addEventListener("click", () => {
      cambiarVista(elemento.dataset.vista);
    });
  });

  const btnMenu = document.getElementById("btnMenu");
  const sidebar = document.getElementById("contadorSidebar");

  if (btnMenu && sidebar) {
    btnMenu.addEventListener("click", () => {
      sidebar.classList.toggle("abierto");
    });
  }
} // fin inicializarNavegacion

/* =========================================================
   9. INICIALIZACIÓN Y ARRANQUE DEL PORTAL
   ========================================================= */

function inicializarPortalContador(movimientosTenant = movimientosEjemplo) {
  const fechaDesde = document.getElementById("fechaDesde");
  const fechaHasta = document.getElementById("fechaHasta");
  const filtroTipo = document.getElementById("filtroTipo");
  const btnExportarCsv = document.getElementById("btnExportarCsv");
  const btnLimpiarFiltros = document.getElementById("btnLimpiarFiltros");

  if (fechaDesde) {
    fechaDesde.addEventListener("change", () => {
      actualizarVistaContador(movimientosTenant);
    });
  }

  if (fechaHasta) {
    fechaHasta.addEventListener("change", () => {
      actualizarVistaContador(movimientosTenant);
    });
  }

  if (filtroTipo) {
    filtroTipo.addEventListener("change", () => {
      actualizarVistaContador(movimientosTenant);
    });
  }

  if (btnExportarCsv) {
    btnExportarCsv.addEventListener("click", () => {
      const filtrados = obtenerMovimientosFiltrados(movimientosTenant);
      exportarMovimientosCsv(filtrados);
    });
  }

  if (btnLimpiarFiltros) {
    btnLimpiarFiltros.addEventListener("click", () => {
      if (fechaDesde) fechaDesde.value = "";
      if (fechaHasta) fechaHasta.value = "";
      if (filtroTipo) filtroTipo.value = "todos";

      actualizarVistaContador(movimientosTenant);
    });
  }

  inicializarNavegacion();
  actualizarVistaContador(movimientosTenant);
} // fin inicializarPortalContador

document.addEventListener("DOMContentLoaded", () => {
  inicializarPortalContador();
}); // fin arranque portal


