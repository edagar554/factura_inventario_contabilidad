/* ==========================================================================
   MODULO AUTONOMO: CONCILIACION BANCARIA (contador_conciliacion.js)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY_PREFIX = "edgar_saas_conciliacion_v1_";

  const MONEDAS_POR_PAIS = {
    CO: { codigo: "COP", locale: "es-CO", simbolo: "$" },
    CL: { codigo: "CLP", locale: "es-CL", simbolo: "$" },
    MX: { codigo: "MXN", locale: "es-MX", simbolo: "$" },
    BR: { codigo: "BRL", locale: "pt-BR", simbolo: "R$" },
    PE: { codigo: "PEN", locale: "es-PE", simbolo: "S/" },
    PR: { codigo: "USD", locale: "es-PR", simbolo: "$" },
    US: { codigo: "USD", locale: "en-US", simbolo: "$" },
    AR: { codigo: "ARS", locale: "es-AR", simbolo: "$" },
    EC: { codigo: "USD", locale: "es-EC", simbolo: "$" },
    CA: { codigo: "CAD", locale: "en-CA", simbolo: "$" },
    CR: { codigo: "CRC", locale: "es-CR", simbolo: "₡" },
    PA: { codigo: "PAB", locale: "es-PA", simbolo: "B/." }
  };

  let estadoConciliacion = {
    saldoExtracto: 0,
    partidas: []
  };

  function obtenerContextoActual() {
    const selectPais = document.getElementById("selectorPais");
    const selectEmpresa = document.getElementById("selectorEmpresa");
    const pais = (selectPais && selectPais.value) || "CO";
    const empresa = (selectEmpresa && selectEmpresa.value) || "demo";
    return { pais, empresa };
  }

  function obtenerClaveStorage() {
    const { pais, empresa } = obtenerContextoActual();
    return `${STORAGE_KEY_PREFIX}${pais}_${empresa}`;
  }

  function formatearMoneda(valor) {
    const { pais } = obtenerContextoActual();
    const cfg = MONEDAS_POR_PAIS[pais] || MONEDAS_POR_PAIS.CO;
    const numero = Number(valor) || 0;
    try {
      return new Intl.NumberFormat(cfg.locale, {
        style: "currency",
        currency: cfg.codigo,
        maximumFractionDigits: cfg.codigo === "COP" || cfg.codigo === "CLP" ? 0 : 2
      }).format(numero);
    } catch (_error) {
      return `${cfg.simbolo} ${numero.toLocaleString("es-CO")}`;
    }
  }

  function cargarEstado() {
    const clave = obtenerClaveStorage();
    try {
      const guardado = localStorage.getItem(clave);
      if (guardado) {
        const parsed = JSON.parse(guardado);
        estadoConciliacion = {
          saldoExtracto: Number(parsed.saldoExtracto) || 0,
          partidas: Array.isArray(parsed.partidas) ? parsed.partidas : []
        };
        return;
      }
    } catch (_error) {
      // Continuar con estado inicial limpio
    }

    estadoConciliacion = {
      saldoExtracto: 0,
      partidas: []
    };
  }

  function guardarEstado() {
    const clave = obtenerClaveStorage();
    try {
      localStorage.setItem(clave, JSON.stringify(estadoConciliacion));
    } catch (_error) {
      // Evitar fallo si el almacenamiento local no está disponible
    }
  }

  function obtenerContenedor() {
    let contenedor = document.getElementById("modulo-conciliacion");
    if (!contenedor) {
      const seccion = document.getElementById("vista-conciliacion");
      if (!seccion) return null;
      contenedor = document.createElement("div");
      contenedor.id = "modulo-conciliacion";
      seccion.appendChild(contenedor);
    }
    return contenedor;
  }

  function renderizarEstructura(contenedor) {
    contenedor.innerHTML = `
      <div class="contador-kpis kpis-compactos" id="conciliacionKpis">
        <article class="kpi-card">
          <span>Saldo en libros (partidas)</span>
          <strong id="concSaldoLibros">$0</strong>
        </article>
        <article class="kpi-card">
          <span>Saldo según extracto</span>
          <strong id="concSaldoExtracto">$0</strong>
        </article>
        <article class="kpi-card">
          <span>Diferencia por conciliar</span>
          <strong id="concDiferencia">$0</strong>
        </article>
      </div>

      <article class="panel-card" id="conciliacionConfigPanel">
        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">EXTRACTO Y PARTIDAS</span>
            <h3>Registro de conciliación</h3>
          </div>
          <div class="conciliacion-acciones">
            <button type="button" class="btn-secundario" id="btnExportarConciliacion">
              ↓ Exportar CSV
            </button>
          </div>
        </div>

        <form id="formSaldoExtracto" class="filtros-panel">
          <div class="filtro-campo">
            <label for="inputSaldoExtracto">Saldo final del extracto bancario</label>
            <input type="number" step="0.01" id="inputSaldoExtracto" placeholder="0.00">
          </div>
          <button type="submit" class="btn-secundario">Guardar saldo extracto</button>
        </form>

        <form id="formNuevaPartida" class="filtros-panel">
          <div class="filtro-campo">
            <label for="partidaFecha">Fecha</label>
            <input type="date" id="partidaFecha" required>
          </div>
          <div class="filtro-campo">
            <label for="partidaReferencia">Referencia / Soporte</label>
            <input type="text" id="partidaReferencia" placeholder="Ej. CHQ-104 / TRF-88" required>
          </div>
          <div class="filtro-campo">
            <label for="partidaOrigen">Origen</label>
            <select id="partidaOrigen">
              <option value="libros">Contabilidad (Libros)</option>
              <option value="banco">Extracto bancario</option>
            </select>
          </div>
          <div class="filtro-campo">
            <label for="partidaMonto">Valor (+ ingreso / - egreso)</label>
            <input type="number" step="0.01" id="partidaMonto" placeholder="Ej. 250000 o -120000" required>
          </div>
          <button type="submit" class="btn-principal">+ Agregar partida</button>
        </form>
      </article>

      <article class="panel-card tabla-panel" id="conciliacionTablaPanel">
        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">DETALLE DE PARTIDAS</span>
            <h3>Control de conciliación</h3>
          </div>
          <div class="filtros-panel">
            <select id="filtroEstadoConciliacion" aria-label="Filtrar estado de conciliación">
              <option value="todas">Todas las partidas</option>
              <option value="pendiente">Pendientes</option>
              <option value="conciliada">Conciliadas</option>
            </select>
          </div>
        </div>

        <div class="contador-tabla-wrap">
          <table id="tablaConciliacion">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Referencia</th>
                <th>Origen</th>
                <th>Valor</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="cuerpoConciliacion"></tbody>
          </table>
        </div>
      </article>
    `;
  }

  function calcularTotales() {
    let saldoLibros = 0;
    let partidasNoConciliadas = 0;

    estadoConciliacion.partidas.forEach((partida) => {
      const monto = Number(partida.monto) || 0;
      saldoLibros += monto;
      if (partida.estado !== "conciliada") {
        partidasNoConciliadas += monto;
      }
    });

    const saldoExtracto = Number(estadoConciliacion.saldoExtracto) || 0;
    const diferencia = saldoLibros - saldoExtracto;

    return {
      saldoLibros,
      saldoExtracto,
      diferencia,
      partidasNoConciliadas
    };
  }

  function actualizarVista() {
    const totales = calcularTotales();

    const elLibros = document.getElementById("concSaldoLibros");
    const elExtracto = document.getElementById("concSaldoExtracto");
    const elDif = document.getElementById("concDiferencia");
    const inputSaldo = document.getElementById("inputSaldoExtracto");
    const cuerpo = document.getElementById("cuerpoConciliacion");
    const filtro = document.getElementById("filtroEstadoConciliacion");

    if (elLibros) elLibros.textContent = formatearMoneda(totales.saldoLibros);
    if (elExtracto) elExtracto.textContent = formatearMoneda(totales.saldoExtracto);
    if (elDif) elDif.textContent = formatearMoneda(totales.diferencia);
    if (inputSaldo && document.activeElement !== inputSaldo) {
      inputSaldo.value = estadoConciliacion.saldoExtracto || "";
    }

    if (!cuerpo) return;

    const estadoFiltro = filtro ? filtro.value : "todas";
    const filtradas = estadoConciliacion.partidas.filter((item) => {
      if (estadoFiltro === "todas") return true;
      return item.estado === estadoFiltro;
    });

    if (filtradas.length === 0) {
      cuerpo.innerHTML = `
        <tr>
          <td colspan="6">No hay partidas de conciliación registradas para el filtro actual.</td>
        </tr>
      `;
      return;
    }

    cuerpo.innerHTML = filtradas
      .map((partida) => {
        const esConciliada = partida.estado === "conciliada";
        const textoEstado = esConciliada ? "Conciliada" : "Pendiente";
        const textoBoton = esConciliada ? "Marcar pendiente" : "Conciliar";
        return `
          <tr data-id="${partida.id}">
            <td>${partida.fecha}</td>
            <td>${partida.referencia}</td>
            <td>${partida.origen === "banco" ? "Extracto bancario" : "Contabilidad (Libros)"}</td>
            <td>${formatearMoneda(partida.monto)}</td>
            <td><span class="estado-modulo">${textoEstado}</span></td>
            <td>
              <button type="button" class="btn-secundario btn-toggle-conciliar" data-id="${partida.id}">
                ${textoBoton}
              </button>
              <button type="button" class="btn-secundario btn-eliminar-partida" data-id="${partida.id}">
                Eliminar
              </button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  function exportarCsv() {
    const filas = [
      ["Fecha", "Referencia", "Origen", "Valor", "Estado"]
    ];

    estadoConciliacion.partidas.forEach((p) => {
      filas.push([
        p.fecha,
        p.referencia,
        p.origen === "banco" ? "Extracto bancario" : "Contabilidad (Libros)",
        String(p.monto),
        p.estado
      ]);
    });

    const csv = filas
      .map((fila) => fila.map((celda) => `"${String(celda).replace(/"/g, '""')}"`).join(";"))
      .join("\n");

    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `conciliacion_${obtenerContextoActual().empresa}.csv`;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
  }

  function enlazarEventos() {
    const formSaldo = document.getElementById("formSaldoExtracto");
    const formPartida = document.getElementById("formNuevaPartida");
    const filtroEstado = document.getElementById("filtroEstadoConciliacion");
    const cuerpo = document.getElementById("cuerpoConciliacion");
    const btnExportar = document.getElementById("btnExportarConciliacion");
    const selectPais = document.getElementById("selectorPais");
    const selectEmpresa = document.getElementById("selectorEmpresa");

    if (formSaldo) {
      formSaldo.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("inputSaldoExtracto");
        estadoConciliacion.saldoExtracto = Number(input && input.value) || 0;
        guardarEstado();
        actualizarVista();
      });
    }

    if (formPartida) {
      formPartida.addEventListener("submit", (e) => {
        e.preventDefault();
        const fechaEl = document.getElementById("partidaFecha");
        const refEl = document.getElementById("partidaReferencia");
        const origenEl = document.getElementById("partidaOrigen");
        const montoEl = document.getElementById("partidaMonto");

        const nuevaPartida = {
          id: "prt_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          fecha: (fechaEl && fechaEl.value) || new Date().toISOString().slice(0, 10),
          referencia: (refEl && refEl.value.trim()) || "SIN-REF",
          origen: (origenEl && origenEl.value) || "libros",
          monto: Number(montoEl && montoEl.value) || 0,
          estado: "pendiente"
        };

        estadoConciliacion.partidas.unshift(nuevaPartida);
        guardarEstado();
        actualizarVista();
        formPartida.reset();
      });
    }

    if (filtroEstado) {
      filtroEstado.addEventListener("change", actualizarVista);
    }

    if (cuerpo) {
      cuerpo.addEventListener("click", (e) => {
        const btnToggle = e.target.closest(".btn-toggle-conciliar");
        if (btnToggle) {
          const id = btnToggle.getAttribute("data-id");
          const partida = estadoConciliacion.partidas.find((p) => p.id === id);
          if (partida) {
            partida.estado = partida.estado === "conciliada" ? "pendiente" : "conciliada";
            guardarEstado();
            actualizarVista();
          }
          return;
        }

        const btnEliminar = e.target.closest(".btn-eliminar-partida");
        if (btnEliminar) {
          const id = btnEliminar.getAttribute("data-id");
          estadoConciliacion.partidas = estadoConciliacion.partidas.filter((p) => p.id !== id);
          guardarEstado();
          actualizarVista();
        }
      });
    }

    if (btnExportar) {
      btnExportar.addEventListener("click", exportarCsv);
    }

    const recargarPorContexto = () => {
      cargarEstado();
      actualizarVista();
    };

    if (selectPais) {
      selectPais.addEventListener("change", recargarPorContexto);
    }
    if (selectEmpresa) {
      selectEmpresa.addEventListener("change", recargarPorContexto);
    }
  }

  function inicializarConciliacion() {
    const contenedor = obtenerContenedor();
    if (!contenedor) return;
    renderizarEstructura(contenedor);
    cargarEstado();
    enlazarEventos();
    actualizarVista();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarConciliacion);
  } else {
    inicializarConciliacion();
  }
})();
