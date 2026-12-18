/* ==========================================================================
   MODULO AUTONOMO: GESTION TRIBUTARIA (contador_gestion.js)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY_PREFIX = "edgar_saas_gestion_tributaria_v1_";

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

  let estadoTributario = {
    obligaciones: []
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
        estadoTributario = {
          obligaciones: Array.isArray(parsed.obligaciones) ? parsed.obligaciones : []
        };
        return;
      }
    } catch (_error) {
      // Continuar con arreglo vacío
    }

    estadoTributario = { obligaciones: [] };
  }

  function guardarEstado() {
    const clave = obtenerClaveStorage();
    try {
      localStorage.setItem(clave, JSON.stringify(estadoTributario));
    } catch (_error) {
      // Evitar error si el almacenamiento no está disponible
    }
  }

  function obtenerContenedor() {
    let contenedor = document.getElementById("modulo-tributaria");
    if (!contenedor) {
      const seccion = document.getElementById("vista-tributaria");
      if (!seccion) return null;
      contenedor = document.createElement("div");
      contenedor.id = "modulo-tributaria";
      seccion.appendChild(contenedor);
    }
    return contenedor;
  }

  function renderizarEstructura(contenedor) {
    contenedor.innerHTML = `
      <div class="contador-kpis kpis-compactos" id="tributariaKpis">
        <article class="kpi-card">
          <span>Total obligaciones</span>
          <strong id="tribTotalValor">$0</strong>
        </article>
        <article class="kpi-card">
          <span>Pendientes / por pagar</span>
          <strong id="tribPendienteValor">$0</strong>
        </article>
        <article class="kpi-card">
          <span>Presentadas / pagadas</span>
          <strong id="tribCumplidoValor">$0</strong>
        </article>
      </div>

      <article class="panel-card" id="tributariaRegistroPanel">
        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">CALENDARIO E IMPUESTOS</span>
            <h3>Registrar obligación o retención</h3>
          </div>
          <button type="button" class="btn-secundario" id="btnExportarTributaria">
            ↓ Exportar CSV
          </button>
        </div>

        <form id="formObligacionTributaria" class="filtros-panel">
          <div class="filtro-campo">
            <label for="tribTipo">Categoría fiscal</label>
            <select id="tribTipo">
              <option value="IVA">IVA / Impuesto al consumo</option>
              <option value="Retención">Retenciones y certificados</option>
              <option value="Renta">Renta / Impuesto directo</option>
              <option value="Municipal">Impuesto territorial / industria</option>
              <option value="Otra">Otra obligación tributaria</option>
            </select>
          </div>
          <div class="filtro-campo">
            <label for="tribConcepto">Concepto / Formulario</label>
            <input type="text" id="tribConcepto" placeholder="Ej. Declaración IVA bimestral / Retefuente" required>
          </div>
          <div class="filtro-campo">
            <label for="tribVencimiento">Fecha de vencimiento</label>
            <input type="date" id="tribVencimiento" required>
          </div>
          <div class="filtro-campo">
            <label for="tribBase">Base gravable</label>
            <input type="number" step="0.01" id="tribBase" placeholder="0.00">
          </div>
          <div class="filtro-campo">
            <label for="tribValor">Valor del impuesto / retención</label>
            <input type="number" step="0.01" id="tribValor" placeholder="0.00" required>
          </div>
          <button type="submit" class="btn-principal">+ Guardar registro</button>
        </form>
      </article>

      <article class="panel-card tabla-panel" id="tributariaTablaPanel">
        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">CONTROL FISCAL</span>
            <h3>Obligaciones, IVA y retenciones</h3>
          </div>
          <div class="filtros-panel">
            <select id="filtroTribCategoria" aria-label="Filtrar por categoría fiscal">
              <option value="todas">Todas las categorías</option>
              <option value="IVA">IVA</option>
              <option value="Retención">Retención</option>
              <option value="Renta">Renta</option>
              <option value="Municipal">Municipal</option>
              <option value="Otra">Otra</option>
            </select>
            <select id="filtroTribEstado" aria-label="Filtrar por estado tributario">
              <option value="todos">Todos los estados</option>
              <option value="pendiente">Pendiente</option>
              <option value="presentada">Presentada</option>
              <option value="pagada">Pagada</option>
            </select>
          </div>
        </div>

        <div class="contador-tabla-wrap">
          <table id="tablaTributaria">
            <thead>
              <tr>
                <th>Vencimiento</th>
                <th>Categoría</th>
                <th>Concepto</th>
                <th>Base gravable</th>
                <th>Valor</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="cuerpoTributaria"></tbody>
          </table>
        </div>
      </article>
    `;
  }

  function actualizarVista() {
    let totalValor = 0;
    let totalPendiente = 0;
    let totalCumplido = 0;

    estadoTributario.obligaciones.forEach((item) => {
      const val = Number(item.valor) || 0;
      totalValor += val;
      if (item.estado === "pendiente") {
        totalPendiente += val;
      } else {
        totalCumplido += val;
      }
    });

    const elTotal = document.getElementById("tribTotalValor");
    const elPendiente = document.getElementById("tribPendienteValor");
    const elCumplido = document.getElementById("tribCumplidoValor");
    const cuerpo = document.getElementById("cuerpoTributaria");

    if (elTotal) elTotal.textContent = formatearMoneda(totalValor);
    if (elPendiente) elPendiente.textContent = formatearMoneda(totalPendiente);
    if (elCumplido) elCumplido.textContent = formatearMoneda(totalCumplido);

    if (!cuerpo) return;

    const selCat = document.getElementById("filtroTribCategoria");
    const selEst = document.getElementById("filtroTribEstado");
    const catFiltro = selCat ? selCat.value : "todas";
    const estFiltro = selEst ? selEst.value : "todos";

    const filtradas = estadoTributario.obligaciones.filter((item) => {
      const coincideCat = catFiltro === "todas" || item.categoria === catFiltro;
      const coincideEst = estFiltro === "todos" || item.estado === estFiltro;
      return coincideCat && coincideEst;
    });

    if (filtradas.length === 0) {
      cuerpo.innerHTML = `
        <tr>
          <td colspan="7">No hay registros tributarios para los filtros seleccionados.</td>
        </tr>
      `;
      return;
    }

    cuerpo.innerHTML = filtradas
      .map((item) => {
        const etiquetasEstado = {
          pendiente: "Pendiente",
          presentada: "Presentada",
          pagada: "Pagada"
        };
        const estadoTexto = etiquetasEstado[item.estado] || "Pendiente";

        return `
          <tr data-id="${item.id}">
            <td>${item.vencimiento}</td>
            <td>${item.categoria}</td>
            <td>${item.concepto}</td>
            <td>${formatearMoneda(item.base)}</td>
            <td>${formatearMoneda(item.valor)}</td>
            <td><span class="estado-modulo">${estadoTexto}</span></td>
            <td>
              <select class="select-estado-trib" data-id="${item.id}" aria-label="Cambiar estado de obligación">
                <option value="pendiente" ${item.estado === "pendiente" ? "selected" : ""}>Pendiente</option>
                <option value="presentada" ${item.estado === "presentada" ? "selected" : ""}>Presentada</option>
                <option value="pagada" ${item.estado === "pagada" ? "selected" : ""}>Pagada</option>
              </select>
              <button type="button" class="btn-secundario btn-eliminar-trib" data-id="${item.id}">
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
      ["Vencimiento", "Categoría", "Concepto", "Base gravable", "Valor", "Estado"]
    ];

    estadoTributario.obligaciones.forEach((item) => {
      filas.push([
        item.vencimiento,
        item.categoria,
        item.concepto,
        String(item.base || 0),
        String(item.valor || 0),
        item.estado
      ]);
    });

    const csv = filas
      .map((fila) => fila.map((celda) => `"${String(celda).replace(/"/g, '""')}"`).join(";"))
      .join("\n");

    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `gestion_tributaria_${obtenerContextoActual().empresa}.csv`;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
  }

  function enlazarEventos() {
    const form = document.getElementById("formObligacionTributaria");
    const filtroCat = document.getElementById("filtroTribCategoria");
    const filtroEst = document.getElementById("filtroTribEstado");
    const cuerpo = document.getElementById("cuerpoTributaria");
    const btnExportar = document.getElementById("btnExportarTributaria");
    const selectPais = document.getElementById("selectorPais");
    const selectEmpresa = document.getElementById("selectorEmpresa");

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const tipoEl = document.getElementById("tribTipo");
        const conceptoEl = document.getElementById("tribConcepto");
        const vencEl = document.getElementById("tribVencimiento");
        const baseEl = document.getElementById("tribBase");
        const valorEl = document.getElementById("tribValor");

        const nuevaObligacion = {
          id: "trib_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          categoria: (tipoEl && tipoEl.value) || "IVA",
          concepto: (conceptoEl && conceptoEl.value.trim()) || "Obligación fiscal",
          vencimiento: (vencEl && vencEl.value) || new Date().toISOString().slice(0, 10),
          base: Number(baseEl && baseEl.value) || 0,
          valor: Number(valorEl && valorEl.value) || 0,
          estado: "pendiente"
        };

        estadoTributario.obligaciones.unshift(nuevaObligacion);
        guardarEstado();
        actualizarVista();
        form.reset();
      });
    }

    if (filtroCat) {
      filtroCat.addEventListener("change", actualizarVista);
    }

    if (filtroEst) {
      filtroEst.addEventListener("change", actualizarVista);
    }

    if (cuerpo) {
      cuerpo.addEventListener("change", (e) => {
        const selectEstado = e.target.closest(".select-estado-trib");
        if (!selectEstado) return;
        const id = selectEstado.getAttribute("data-id");
        const item = estadoTributario.obligaciones.find((o) => o.id === id);
        if (item) {
          item.estado = selectEstado.value;
          guardarEstado();
          actualizarVista();
        }
      });

      cuerpo.addEventListener("click", (e) => {
        const btnEliminar = e.target.closest(".btn-eliminar-trib");
        if (!btnEliminar) return;
        const id = btnEliminar.getAttribute("data-id");
        estadoTributario.obligaciones = estadoTributario.obligaciones.filter((o) => o.id !== id);
        guardarEstado();
        actualizarVista();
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

  function inicializarGestionTributaria() {
    const contenedor = obtenerContenedor();
    if (!contenedor) return;
    renderizarEstructura(contenedor);
    cargarEstado();
    enlazarEventos();
    actualizarVista();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarGestionTributaria);
  } else {
    inicializarGestionTributaria();
  }
})();
