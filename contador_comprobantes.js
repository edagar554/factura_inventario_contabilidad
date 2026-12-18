/* ============================================================
   EDGAR SAAS - MÓDULO COMPROBANTES CONTABLES
   Archivo: contador_comprobantes.js
   Nota: No modifica archivos existentes ni usa estilos inline.
   ============================================================ */

(function () {
  "use strict";

  const CLAVE_COMPROBANTES = "edgar_comprobantes_v1";

  function obtenerContextoActual() {
    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");

    return {
      pais: selectorPais ? selectorPais.value : "CO",
      empresa: selectorEmpresa ? selectorEmpresa.value : "demo"
    };
  } // fin de obtenerContextoActual

  function obtenerClaveContexto() {
    const ctx = obtenerContextoActual();
    return `${ctx.pais}_${ctx.empresa}`;
  } // fin de obtenerClaveContexto

  function leerTodosComprobantes() {
    try {
      const raw = localStorage.getItem(CLAVE_COMPROBANTES);
      return raw ? JSON.parse(raw) : {};
    } catch (error) {
      console.error("Comprobantes: error al leer almacenamiento.", error);
      return {};
    }
  } // fin de leerTodosComprobantes

  function guardarTodosComprobantes(mapa) {
    try {
      localStorage.setItem(CLAVE_COMPROBANTES, JSON.stringify(mapa));
      return true;
    } catch (error) {
      console.error("Comprobantes: error al guardar almacenamiento.", error);
      return false;
    }
  } // fin de guardarTodosComprobantes

  function listarComprobantesContexto() {
    const mapa = leerTodosComprobantes();
    const clave = obtenerClaveContexto();
    return Array.isArray(mapa[clave]) ? mapa[clave] : [];
  } // fin de listarComprobantesContexto

  function guardarListaContexto(lista) {
    const mapa = leerTodosComprobantes();
    const clave = obtenerClaveContexto();
    mapa[clave] = lista;
    return guardarTodosComprobantes(mapa);
  } // fin de guardarListaContexto

  function formatearValor(monto) {
    const numero = Number(monto) || 0;
    if (typeof formatoMoneda !== "undefined" && formatoMoneda && typeof formatoMoneda.format === "function") {
      return formatoMoneda.format(numero);
    }
    return numero.toLocaleString("es-CO");
  } // fin de formatearValor

  function seleccionarTipoEnFormulario(tipo) {
    const selectTipo = document.getElementById("compTipo");
    const inputConcepto = document.getElementById("compConcepto");
    if (selectTipo && tipo) {
      selectTipo.value = tipo;
    }
    if (inputConcepto) {
      inputConcepto.focus();
    }
  } // fin de seleccionarTipoEnFormulario

  function renderizarTablaComprobantes(lista) {
    const tbody = document.getElementById("cuerpoTablaComprobantes");
    const contador = document.getElementById("contadorComprobantes");

    if (contador) {
      contador.textContent = `${lista.length} comprobantes`;
    }

    if (!tbody) return;
    tbody.innerHTML = "";

    if (lista.length === 0) {
      const fila = document.createElement("tr");
      const celda = document.createElement("td");
      celda.colSpan = 6;
      celda.textContent = "Aún no hay comprobantes registrados para este contexto.";
      fila.appendChild(celda);
      tbody.appendChild(fila);
      return;
    }

    lista.forEach(function (comp) {
      const fila = document.createElement("tr");

      const tdNumero = document.createElement("td");
      tdNumero.textContent = comp.numero || "-";

      const tdFecha = document.createElement("td");
      tdFecha.textContent = comp.fecha || "-";

      const tdTipo = document.createElement("td");
      tdTipo.textContent = comp.tipoLabel || comp.tipo;

      const tdConcepto = document.createElement("td");
      tdConcepto.textContent = comp.concepto || "-";

      const tdValor = document.createElement("td");
      tdValor.textContent = formatearValor(comp.monto);

      const tdAccion = document.createElement("td");
      const btnEliminar = document.createElement("button");
      btnEliminar.type = "button";
      btnEliminar.className = "btn-secundario";
      btnEliminar.textContent = "Eliminar";
      btnEliminar.addEventListener("click", function () {
        const actualizada = listarComprobantesContexto().filter(function (item) {
          return item.id !== comp.id;
        });
        guardarListaContexto(actualizada);
        renderizarTablaComprobantes(actualizada);
      });
      tdAccion.appendChild(btnEliminar);

      fila.append(tdNumero, tdFecha, tdTipo, tdConcepto, tdValor, tdAccion);
      tbody.appendChild(fila);
    });
  } // fin de renderizarTablaComprobantes

  function montarModuloComprobantes() {
    const seccion = document.getElementById("vista-comprobantes");
    if (!seccion) return;

    // Vincula las 3 tarjetas existentes (ingreso, egreso, diario)
    const tarjetas = seccion.querySelectorAll(".modulo-card");
    const tiposTarjeta = ["ingreso", "egreso", "diario"];
    tarjetas.forEach(function (tarjeta, idx) {
      const tipoAsignado = tiposTarjeta[idx];
      if (!tipoAsignado) return;
      tarjeta.addEventListener("click", function () {
        seleccionarTipoEnFormulario(tipoAsignado);
      });
    });

    let panel = document.getElementById("panelRegistroComprobantes");
    if (!panel) {
      panel = document.createElement("article");
      panel.id = "panelRegistroComprobantes";
      panel.className = "panel-card";
      seccion.appendChild(panel);
    }

    const hoy = new Date().toISOString().slice(0, 10);

    panel.innerHTML = `
      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">NUEVO SOPORTE CONTABLE</span>
          <h3>Registrar comprobante</h3>
        </div>
        <span class="estado-modulo" id="contadorComprobantes">0 comprobantes</span>
      </div>

      <div class="filtros-panel">
        <div class="filtro-campo">
          <label for="compTipo">Tipo de comprobante</label>
          <select id="compTipo">
            <option value="ingreso">Comprobante de ingreso</option>
            <option value="egreso">Comprobante de egreso</option>
            <option value="diario">Comprobante de diario</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="compNumero">Consecutivo / Soporte</label>
          <input type="text" id="compNumero" placeholder="Ej. RC-001">
        </div>

        <div class="filtro-campo">
          <label for="compFecha">Fecha</label>
          <input type="date" id="compFecha" value="${hoy}">
        </div>

        <div class="filtro-campo">
          <label for="compMonto">Valor</label>
          <input type="number" id="compMonto" min="0" step="0.01" placeholder="0">
        </div>
      </div>

      <div class="filtro-campo">
        <label for="compConcepto">Concepto / Detalle contable</label>
        <input type="text" id="compConcepto" placeholder="Ej. Recaudo cliente o pago proveedor">
      </div>

      <button type="button" class="btn-principal" id="btnGuardarComprobante">
        Guardar comprobante
      </button>

      <div class="contador-tabla-wrap">
        <table>
          <thead>
            <tr>
              <th>Consecutivo</th>
              <th>Fecha</th>
              <th>Tipo</th>
              <th>Concepto</th>
              <th>Valor</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody id="cuerpoTablaComprobantes"></tbody>
        </table>
      </div>
    `;

    const btnGuardar = document.getElementById("btnGuardarComprobante");
    if (btnGuardar) {
      btnGuardar.addEventListener("click", function () {
        const tipoEl = document.getElementById("compTipo");
        const numEl = document.getElementById("compNumero");
        const fecEl = document.getElementById("compFecha");
        const monEl = document.getElementById("compMonto");
        const conEl = document.getElementById("compConcepto");

        const tipo = tipoEl ? tipoEl.value : "ingreso";
        const concepto = conEl ? conEl.value.trim() : "";
        const monto = monEl ? Number(monEl.value) : 0;

        if (!concepto || monto <= 0) return;

        const mapaLabels = {
          ingreso: "Ingreso",
          egreso: "Egreso",
          diario: "Diario"
        };

        const listaActual = listarComprobantesContexto();
        const consecutivoDefecto = `CMP-${String(listaActual.length + 1).padStart(3, "0")}`;

        const nuevoComprobante = {
          id: "cmp_" + Date.now(),
          tipo: tipo,
          tipoLabel: mapaLabels[tipo] || tipo,
          numero: (numEl && numEl.value.trim()) || consecutivoDefecto,
          fecha: (fecEl && fecEl.value) || hoy,
          monto: monto,
          concepto: concepto
        };

        listaActual.unshift(nuevoComprobante);
        guardarListaContexto(listaActual);
        renderizarTablaComprobantes(listaActual);

        if (numEl) numEl.value = "";
        if (monEl) monEl.value = "";
        if (conEl) conEl.value = "";
      });
    }

    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");

    const refrescarPorContexto = function () {
      renderizarTablaComprobantes(listarComprobantesContexto());
    };

    if (selectorPais) {
      selectorPais.addEventListener("change", refrescarPorContexto);
    }
    if (selectorEmpresa) {
      selectorEmpresa.addEventListener("change", refrescarPorContexto);
    }

    refrescarPorContexto();
  } // fin de montarModuloComprobantes

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montarModuloComprobantes);
  } else {
    montarModuloComprobantes();
  }

  window.EdgarComprobantes = Object.freeze({
    listar: listarComprobantesContexto,
    refrescar: function () {
      renderizarTablaComprobantes(listarComprobantesContexto());
    }
  });
})(); // fin de funcion anonima contador_comprobantes

function actualizarTarjetasComprobantes(lista) {
    const seccion = document.getElementById("vista-comprobantes");
    if (!seccion) return;

    const tarjetas = seccion.querySelectorAll(".modulo-card");
    const tipos = ["ingreso", "egreso", "diario"];
    const prefijos = {
      ingreso: "RC-",
      egreso: "CE-",
      diario: "CD-"
    };

    tarjetas.forEach(function (tarjeta, indice) {
      const tipo = tipos[indice];
      if (!tipo) return;

      const cantidad = lista.filter(function (item) {
        return item.tipo === tipo;
      }).length;

      const badge = tarjeta.querySelector(".estado-modulo");
      if (badge) {
        badge.textContent = `${cantidad} registrados`;
      }

      if (!tarjeta.dataset.enlaceActivo) {
        tarjeta.dataset.enlaceActivo = "1";
        tarjeta.addEventListener("click", function () {
          const selectTipo = document.getElementById("compTipo");
          const inputNumero = document.getElementById("compNumero");
          const inputConcepto = document.getElementById("compConcepto");

          if (selectTipo) {
            selectTipo.value = tipo;
          }
          if (inputNumero && !inputNumero.value.trim()) {
            const correlativo = String(cantidad + 1).padStart(3, "0");
            inputNumero.value = `${prefijos[tipo]}${correlativo}`;
          }
          if (inputConcepto) {
            inputConcepto.focus();
          }
        });
      }
    });
  } // fin de actualizarTarjetasComprobantes

