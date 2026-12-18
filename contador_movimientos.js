/* ============================================================
   EDGAR SAAS - MÓDULO DE REGISTRO Y SINCRONIZACIÓN DE MOVIMIENTOS
   Archivo: contador_movimientos.js
   Nota: No modifica archivos existentes ni usa estilos inline.
   ============================================================ */

(function () {
  "use strict";

  const CLAVE_MOVIMIENTOS = "edgar_movimientos_manuales_v1";

  function obtenerClaveContexto() {
    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");
    const pais = selectorPais ? selectorPais.value : "CO";
    const empresa = selectorEmpresa ? selectorEmpresa.value : "demo";
    return `${pais}_${empresa}`;
  } // fin de obtenerClaveContexto

  function leerMapaMovimientos() {
    try {
      const raw = localStorage.getItem(CLAVE_MOVIMIENTOS);
      return raw ? JSON.parse(raw) : {};
    } catch (error) {
      console.error("Movimientos: error al leer almacenamiento.", error);
      return {};
    }
  } // fin de leerMapaMovimientos

  function guardarMapaMovimientos(mapa) {
    try {
      localStorage.setItem(CLAVE_MOVIMIENTOS, JSON.stringify(mapa));
      return true;
    } catch (error) {
      console.error("Movimientos: error al guardar almacenamiento.", error);
      return false;
    }
  } // fin de guardarMapaMovimientos

  function listarMovimientosManuales() {
    const mapa = leerMapaMovimientos();
    const clave = obtenerClaveContexto();
    return Array.isArray(mapa[clave]) ? mapa[clave] : [];
  } // fin de listarMovimientosManuales

  function guardarMovimientosManuales(lista) {
    const mapa = leerMapaMovimientos();
    const clave = obtenerClaveContexto();
    mapa[clave] = lista;
    return guardarMapaMovimientos(mapa);
  } // fin de guardarMovimientosManuales

  function obtenerMovimientosCombinados() {
    const base = Array.isArray(window.movimientosEjemplo)
      ? window.movimientosEjemplo
      : [];
    const manuales = listarMovimientosManuales();
    return manuales.concat(base);
  } // fin de obtenerMovimientosCombinados

  function refrescarPortalMovimientos() {
    if (typeof window.actualizarVistaContador === "function") {
      window.actualizarVistaContador(obtenerMovimientosCombinados());
    }
  } // fin de refrescarPortalMovimientos

  function montarFormularioMovimientos() {
    const seccion = document.getElementById("vista-movimientos");
    if (!seccion) return;

    const filtrosPanel = seccion.querySelector(".filtros-panel");
    if (!filtrosPanel) return;

    let formPanel = document.getElementById("panelNuevoMovimiento");
    if (!formPanel) {
      formPanel = document.createElement("article");
      formPanel.id = "panelNuevoMovimiento";
      formPanel.className = "panel-card";
      filtrosPanel.insertAdjacentElement("afterend", formPanel);
    }

    const hoy = new Date().toISOString().slice(0, 10);

    formPanel.innerHTML = `
      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">REGISTRO DIRECTO</span>
          <h3>Nuevo movimiento financiero</h3>
        </div>
      </div>

      <div class="filtros-panel">
        <div class="filtro-campo">
          <label for="movFecha">Fecha</label>
          <input type="date" id="movFecha" value="${hoy}">
        </div>

        <div class="filtro-campo">
          <label for="movTipo">Naturaleza</label>
          <select id="movTipo">
            <option value="ingreso">Ingreso</option>
            <option value="egreso">Egreso</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="movMedio">Medio de pago</label>
          <input type="text" id="movMedio" placeholder="Ej. Efectivo, Transferencia">
        </div>

        <div class="filtro-campo">
          <label for="movMonto">Valor (COP base)</label>
          <input type="number" id="movMonto" min="0" step="0.01" placeholder="0">
        </div>
      </div>

      <div class="filtro-campo">
        <label for="movConcepto">Concepto</label>
        <input type="text" id="movConcepto" placeholder="Ej. Venta del día o pago de servicio">
      </div>

      <button type="button" class="btn-principal" id="btnGuardarMovimiento">
        Registrar movimiento
      </button>
    `;

    const btnGuardar = document.getElementById("btnGuardarMovimiento");
    if (btnGuardar) {
      btnGuardar.addEventListener("click", function () {
        const fechaEl = document.getElementById("movFecha");
        const tipoEl = document.getElementById("movTipo");
        const medioEl = document.getElementById("movMedio");
        const montoEl = document.getElementById("movMonto");
        const conceptoEl = document.getElementById("movConcepto");

        const concepto = conceptoEl ? conceptoEl.value.trim() : "";
        const monto = montoEl ? Number(montoEl.value) : 0;

        if (!concepto || monto <= 0) return;

        const actual = listarMovimientosManuales();
        actual.unshift({
          id: "mov_" + Date.now(),
          fecha: (fechaEl && fechaEl.value) || hoy,
          concepto: concepto,
          tipo: tipoEl ? tipoEl.value : "ingreso",
          medioPago: (medioEl && medioEl.value.trim()) || "Efectivo",
          monto: monto,
          estado: "pendiente"
        });

        guardarMovimientosManuales(actual);
        refrescarPortalMovimientos();

        if (medioEl) medioEl.value = "";
        if (montoEl) montoEl.value = "";
        if (conceptoEl) conceptoEl.value = "";
      });
    }

    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");

    if (selectorPais) {
      selectorPais.addEventListener("change", refrescarPortalMovimientos);
    }
    if (selectorEmpresa) {
      selectorEmpresa.addEventListener("change", refrescarPortalMovimientos);
    }

    refrescarPortalMovimientos();
  } // fin de montarFormularioMovimientos

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montarFormularioMovimientos);
  } else {
    montarFormularioMovimientos();
  }

  window.EdgarMovimientos = Object.freeze({
    listarManuales: listarMovimientosManuales,
    refrescar: refrescarPortalMovimientos
  });
})(); // fin de funcion anonima contador_movimientos