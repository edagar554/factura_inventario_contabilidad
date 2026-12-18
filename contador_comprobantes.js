/* ==========================================================================
   EDGAR SaaS - Módulo de Comprobantes Contables (contador_comprobantes.js)
   Responsabilidad: Gestión, validación de partida doble y persistencia de
   comprobantes dentro de #modulo-comprobantes.
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_PREFIX = "edgar_saas_comprobantes_v1_";

  const TIPOS_COMPROBANTE = {
    ingreso: { codigo: "RC", nombre: "Recibo de caja / Ingreso", naturaleza: "ingreso" },
    egreso: { codigo: "CE", nombre: "Comprobante de egreso", naturaleza: "egreso" },
    diario: { codigo: "CD", nombre: "Comprobante de diario", naturaleza: "mixto" },
    nota_contable: { codigo: "NC", nombre: "Nota contable", naturaleza: "mixto" }
  };

  const ESTADOS_REVISION = ["pendiente", "revisado", "observado"];

  const estadoModulo = {
    comprobantes: [],
    filtroTexto: "",
    filtroTipo: "todos",
    filtroEstado: "todos",
    editandoId: null
  };

  /* ------------------------------------------------------------------------
     Obtiene el contexto activo (país y empresa) desde el DOM del portal.
     ------------------------------------------------------------------------ */
  function obtenerContextoActivo() {
    const selEmpresa = document.getElementById("selectorEmpresa");
    const selPais = document.getElementById("selectorPais");
    const nitTexto = document.getElementById("nitEmpresa")?.textContent || "000.000.000-0";

    const empresaId = selEmpresa?.value || "demo";
    const empresaNombre = selEmpresa?.selectedOptions?.[0]?.textContent?.trim() || "Empresa demostrativa";
    const pais = selPais?.value || "CO";

    return {
      empresaId,
      empresaNombre,
      nit: nitTexto.replace(/^NIT:\s*/i, "").trim(),
      pais,
      storageKey: `${STORAGE_PREFIX}${pais}_${empresaId}`
    };
  } // fin obtenerContextoActivo

  /* ------------------------------------------------------------------------
     Formatea números como moneda según el país seleccionado.
     ------------------------------------------------------------------------ */
  function formatearMoneda(valor, pais = "CO") {
    const config = {
      CO: { locale: "es-CO", currency: "COP" },
      CL: { locale: "es-CL", currency: "CLP" },
      MX: { locale: "es-MX", currency: "MXN" },
      BR: { locale: "pt-BR", currency: "BRL" },
      PE: { locale: "es-PE", currency: "PEN" },
      US: { locale: "en-US", currency: "USD" },
      EC: { locale: "es-EC", currency: "USD" },
      AR: { locale: "es-AR", currency: "ARS" },
      CA: { locale: "en-CA", currency: "CAD" },
      CR: { locale: "es-CR", currency: "CRC" },
      PA: { locale: "es-PA", currency: "PAB" },
      PR: { locale: "es-PR", currency: "USD" }
    };
    const cfg = config[pais] || config.CO;
    const numero = Number(valor) || 0;

    try {
      return new Intl.NumberFormat(cfg.locale, {
        style: "currency",
        currency: cfg.currency,
        maximumFractionDigits: 0
      }).format(numero);
    } catch (_err) {
      return `$${numero.toLocaleString("es-CO")}`;
    }
  } // fin formatearMoneda

  /* ------------------------------------------------------------------------
     Carga comprobantes desde localStorage para la empresa/país activos.
     ------------------------------------------------------------------------ */
  function cargarComprobantes() {
    const ctx = obtenerContextoActivo();
    try {
      const raw = localStorage.getItem(ctx.storageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      estadoModulo.comprobantes = Array.isArray(parsed) ? parsed : [];
    } catch (_err) {
      estadoModulo.comprobantes = [];
    }
    estadoModulo.editandoId = null;
    notificarActualizacion();
  } // fin cargarComprobantes

  /* ------------------------------------------------------------------------
     Guarda comprobantes en localStorage y notifica al resto del portal.
     ------------------------------------------------------------------------ */
  function guardarComprobantes() {
    const ctx = obtenerContextoActivo();
    try {
      localStorage.setItem(ctx.storageKey, JSON.stringify(estadoModulo.comprobantes));
    } catch (_err) {
      mostrarMensaje("No fue posible guardar en el almacenamiento local.", "error");
    }

    if (window.SupabaseContador && typeof window.SupabaseContador.sincronizarComprobantes === "function") {
      window.SupabaseContador.sincronizarComprobantes(ctx, estadoModulo.comprobantes);
    }

    notificarActualizacion();
  } // fin guardarComprobantes

  /* ------------------------------------------------------------------------
     Emite un evento global para sincronizar dashboards, libros y balance.
     ------------------------------------------------------------------------ */
  function notificarActualizacion() {
    const ctx = obtenerContextoActivo();
    window.dispatchEvent(
      new CustomEvent("edgar:comprobantesActualizados", {
        detail: {
          contexto: ctx,
          comprobantes: estadoModulo.comprobantes.slice()
        }
      })
    );
  } // fin notificarActualizacion

  /* ------------------------------------------------------------------------
     Genera el siguiente consecutivo según el tipo de comprobante.
     ------------------------------------------------------------------------ */
  function generarConsecutivo(tipo) {
    const prefijo = TIPOS_COMPROBANTE[tipo]?.codigo || "CB";
    const anio = new Date().getFullYear();
    const existentes = estadoModulo.comprobantes
      .filter((c) => c.tipo === tipo)
      .map((c) => {
        const match = String(c.numero || "").match(/(\d+)$/);
        return match ? parseInt(match[1], 10) : 0;
      });
    const siguiente = (existentes.length ? Math.max(...existentes) : 0) + 1;
    return `${prefijo}-${anio}-${String(siguiente).padStart(4, "0")}`;
  } // fin generarConsecutivo

  /* ------------------------------------------------------------------------
     Construye la estructura HTML del módulo dentro de #modulo-comprobantes.
     ------------------------------------------------------------------------ */
  function renderizarEstructura() {
    const contenedor = document.getElementById("modulo-comprobantes");
    if (!contenedor) return;

    contenedor.innerHTML = `
      <div class="contador-kpis kpis-compactos">
        <article class="kpi-card">
          <span>Comprobantes emitidos</span>
          <strong id="kpiTotalComprobantes">0</strong>
        </article>
        <article class="kpi-card">
          <span>Total débitos</span>
          <strong id="kpiDebitosComprobantes">$0</strong>
        </article>
        <article class="kpi-card">
          <span>Total créditos</span>
          <strong id="kpiCreditosComprobantes">$0</strong>
        </article>
        <article class="kpi-card">
          <span>Descuadrados</span>
          <strong id="kpiDescuadradosComprobantes">0</strong>
        </article>
      </div>

      <article class="panel-card">
        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">ASIENTO CONTABLE</span>
            <h3 id="tituloFormComprobante">Nuevo comprobante</h3>
          </div>
          <span class="estado-modulo" id="estadoCuadreComprobante">Diferencia: $0</span>
        </div>

        <form id="formComprobante" class="filtros-panel" novalidate>
          <div class="filtro-campo">
            <label for="compTipo">Tipo</label>
            <select id="compTipo" required>
              <option value="ingreso">RC · Recibo de caja / Ingreso</option>
              <option value="egreso">CE · Comprobante de egreso</option>
              <option value="diario">CD · Comprobante de diario</option>
              <option value="nota_contable">NC · Nota contable</option>
            </select>
          </div>

          <div class="filtro-campo">
            <label for="compNumero">Consecutivo</label>
            <input type="text" id="compNumero" required>
          </div>

          <div class="filtro-campo">
            <label for="compFecha">Fecha</label>
            <input type="date" id="compFecha" required>
          </div>

          <div class="filtro-campo">
            <label for="compTercero">Tercero / NIT</label>
            <input type="text" id="compTercero" placeholder="Ej. 900.123.456-7 · Proveedor">
          </div>

          <div class="filtro-campo">
            <label for="compMedioPago">Medio de pago</label>
            <select id="compMedioPago">
              <option value="Transferencia">Transferencia</option>
              <option value="Efectivo">Efectivo</option>
              <option value="Tarjeta">Tarjeta</option>
              <option value="Cheque">Cheque</option>
              <option value="Compensación">Compensación</option>
            </select>
          </div>

          <div class="filtro-campo">
            <label for="compEstado">Estado de revisión</label>
            <select id="compEstado">
              <option value="pendiente">Pendiente</option>
              <option value="revisado">Revisado</option>
              <option value="observado">Observado</option>
            </select>
          </div>

          <div class="filtro-campo">
            <label for="compConcepto">Concepto / Detalle</label>
            <input type="text" id="compConcepto" placeholder="Descripción de la operación" required>
          </div>

          <div class="filtro-campo">
            <label for="compCuentaDebito">Cuenta débito (PUC)</label>
            <input type="text" id="compCuentaDebito" placeholder="Ej. 110505 Caja general" required>
          </div>

          <div class="filtro-campo">
            <label for="compValorDebito">Valor débito</label>
            <input type="number" id="compValorDebito" min="0" step="0.01" value="0" required>
          </div>

          <div class="filtro-campo">
            <label for="compCuentaCredito">Cuenta crédito (PUC)</label>
            <input type="text" id="compCuentaCredito" placeholder="Ej. 4135 Comercio al por mayor" required>
          </div>

          <div class="filtro-campo">
            <label for="compValorCredito">Valor crédito</label>
            <input type="number" id="compValorCredito" min="0" step="0.01" value="0" required>
          </div>

          <div class="filtro-campo">
            <button type="submit" class="btn-principal" id="btnGuardarComprobante">
              Guardar comprobante
            </button>
            <button type="button" class="btn-secundario" id="btnCancelarComprobante">
              Limpiar
            </button>
          </div>
        </form>

        <p id="mensajeComprobante" role="status"></p>
      </article>

      <article class="panel-card tabla-panel">
        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">LIBRO AUXILIAR DE SOPORTES</span>
            <h3>Comprobantes registrados</h3>
          </div>
          <div class="filtros-panel">
            <input type="search" id="buscarComprobante" placeholder="Buscar número, tercero o concepto...">
            <select id="filtroTipoComprobante" aria-label="Filtrar por tipo">
              <option value="todos">Todos los tipos</option>
              <option value="ingreso">Ingresos (RC)</option>
              <option value="egreso">Egresos (CE)</option>
              <option value="diario">Diario (CD)</option>
              <option value="nota_contable">Notas contables (NC)</option>
            </select>
            <select id="filtroEstadoComprobante" aria-label="Filtrar por estado">
              <option value="todos">Todos los estados</option>
              <option value="pendiente">Pendientes</option>
              <option value="revisado">Revisados</option>
              <option value="observado">Observados</option>
            </select>
          </div>
        </div>

        <div class="contador-tabla-wrap">
          <table id="tablaComprobantes">
            <thead>
              <tr>
                <th>Consecutivo</th>
                <th>Fecha</th>
                <th>Tipo</th>
                <th>Tercero</th>
                <th>Concepto</th>
                <th>Débito</th>
                <th>Crédito</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="cuerpoComprobantes"></tbody>
          </table>
        </div>
      </article>
    `;

    establecerValoresPorDefecto();
    enlazarEventos();
  } // fin renderizarEstructura

  /* ------------------------------------------------------------------------
     Asigna fecha actual y consecutivo sugerido al formulario.
     ------------------------------------------------------------------------ */
  function establecerValoresPorDefecto() {
    const fechaInput = document.getElementById("compFecha");
    const tipoSelect = document.getElementById("compTipo");
    const numeroInput = document.getElementById("compNumero");

    if (fechaInput && !fechaInput.value) {
      fechaInput.value = new Date().toISOString().slice(0, 10);
    }
    if (tipoSelect && numeroInput && !estadoModulo.editandoId) {
      numeroInput.value = generarConsecutivo(tipoSelect.value);
    }
    actualizarIndicadorCuadre();
  } // fin establecerValoresPorDefecto

  /* ------------------------------------------------------------------------
     Muestra mensajes de validación o confirmación en el módulo.
     ------------------------------------------------------------------------ */
  function mostrarMensaje(texto, tipo = "info") {
    const el = document.getElementById("mensajeComprobante");
    if (!el) return;
    el.textContent = texto;
    el.dataset.estado = tipo;
  } // fin mostrarMensaje

  /* ------------------------------------------------------------------------
     Actualiza el indicador en vivo de partida doble (débito vs crédito).
     ------------------------------------------------------------------------ */
  function actualizarIndicadorCuadre() {
    const { pais } = obtenerContextoActivo();
    const deb = Number(document.getElementById("compValorDebito")?.value) || 0;
    const cred = Number(document.getElementById("compValorCredito")?.value) || 0;
    const diff = deb - cred;
    const badge = document.getElementById("estadoCuadreComprobante");
    if (!badge) return;

    if (Math.abs(diff) < 0.01) {
      badge.textContent = "Cuadrado · Diferencia $0";
      badge.dataset.cuadre = "ok";
    } else {
      badge.textContent = `Descuadrado · Dif: ${formatearMoneda(diff, pais)}`;
      badge.dataset.cuadre = "error";
    }
  } // fin actualizarIndicadorCuadre

  /* ------------------------------------------------------------------------
     Limpia el formulario y restaura el modo creación.
     ------------------------------------------------------------------------ */
  function limpiarFormulario() {
    const form = document.getElementById("formComprobante");
    if (form) form.reset();

    estadoModulo.editandoId = null;
    const titulo = document.getElementById("tituloFormComprobante");
    const btnGuardar = document.getElementById("btnGuardarComprobante");
    if (titulo) titulo.textContent = "Nuevo comprobante";
    if (btnGuardar) btnGuardar.textContent = "Guardar comprobante";

    establecerValoresPorDefecto();
    mostrarMensaje("", "info");
  } // fin limpiarFormulario

  /* ------------------------------------------------------------------------
     Carga un comprobante existente en el formulario para editarlo.
     ------------------------------------------------------------------------ */
  function editarComprobante(id) {
    const item = estadoModulo.comprobantes.find((c) => c.id === id);
    if (!item) return;

    estadoModulo.editandoId = item.id;
    document.getElementById("compTipo").value = item.tipo;
    document.getElementById("compNumero").value = item.numero;
    document.getElementById("compFecha").value = item.fecha;
    document.getElementById("compTercero").value = item.tercero || "";
    document.getElementById("compMedioPago").value = item.medioPago || "Transferencia";
    document.getElementById("compEstado").value = item.estado || "pendiente";
    document.getElementById("compConcepto").value = item.concepto || "";
    document.getElementById("compCuentaDebito").value = item.cuentaDebito || "";
    document.getElementById("compValorDebito").value = item.valorDebito || 0;
    document.getElementById("compCuentaCredito").value = item.cuentaCredito || "";
    document.getElementById("compValorCredito").value = item.valorCredito || 0;

    document.getElementById("tituloFormComprobante").textContent = `Editando ${item.numero}`;
    document.getElementById("btnGuardarComprobante").textContent = "Actualizar comprobante";
    actualizarIndicadorCuadre();
    mostrarMensaje("Comprobante cargado para edición.", "info");
  } // fin editarComprobante

  /* ------------------------------------------------------------------------
     Elimina un comprobante por ID.
     ------------------------------------------------------------------------ */
  function eliminarComprobante(id) {
    estadoModulo.comprobantes = estadoModulo.comprobantes.filter((c) => c.id !== id);
    if (estadoModulo.editandoId === id) {
      limpiarFormulario();
    }
    guardarComprobantes();
    renderizarTablaYMetricas();
    mostrarMensaje("Comprobante eliminado.", "info");
  } // fin eliminarComprobante

  /* ------------------------------------------------------------------------
     Cambia el estado de revisión de un comprobante.
     ------------------------------------------------------------------------ */
  function cambiarEstadoComprobante(id, nuevoEstado) {
    if (!ESTADOS_REVISION.includes(nuevoEstado)) return;
    const item = estadoModulo.comprobantes.find((c) => c.id === id);
    if (!item) return;

    item.estado = nuevoEstado;
    item.actualizadoEn = new Date().toISOString();
    guardarComprobantes();
    renderizarTablaYMetricas();
  } // fin cambiarEstadoComprobante

  /* ------------------------------------------------------------------------
     Valida y guarda (crea o actualiza) un comprobante contable.
     ------------------------------------------------------------------------ */
  function manejarSubmit(evento) {
    evento.preventDefault();

    const ctx = obtenerContextoActivo();
    const tipo = document.getElementById("compTipo").value;
    const numero = document.getElementById("compNumero").value.trim();
    const fecha = document.getElementById("compFecha").value;
    const tercero = document.getElementById("compTercero").value.trim();
    const medioPago = document.getElementById("compMedioPago").value;
    const estado = document.getElementById("compEstado").value;
    const concepto = document.getElementById("compConcepto").value.trim();
    const cuentaDebito = document.getElementById("compCuentaDebito").value.trim();
    const cuentaCredito = document.getElementById("compCuentaCredito").value.trim();
    const valorDebito = Number(document.getElementById("compValorDebito").value) || 0;
    const valorCredito = Number(document.getElementById("compValorCredito").value) || 0;

    if (!numero || !fecha || !concepto) {
      mostrarMensaje("Completa consecutivo, fecha y concepto.", "error");
      return;
    }

    if (valorDebito <= 0 && valorCredito <= 0) {
      mostrarMensaje("El comprobante debe tener valores en débito o crédito.", "error");
      return;
    }

    const cuadrado = Math.abs(valorDebito - valorCredito) < 0.01;
    const registro = {
      id: estadoModulo.editandoId || `comp_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      empresaId: ctx.empresaId,
      pais: ctx.pais,
      tipo,
      numero,
      fecha,
      tercero,
      medioPago,
      estado,
      concepto,
      cuentaDebito,
      cuentaCredito,
      valorDebito,
      valorCredito,
      cuadrado,
      actualizadoEn: new Date().toISOString()
    };

    if (estadoModulo.editandoId) {
      const idx = estadoModulo.comprobantes.findIndex((c) => c.id === estadoModulo.editandoId);
      if (idx !== -1) {
        estadoModulo.comprobantes[idx] = registro;
      }
    } else {
      estadoModulo.comprobantes.unshift(registro);
    }

    guardarComprobantes();
    renderizarTablaYMetricas();
    limpiarFormulario();
    mostrarMensaje(
      cuadrado
        ? "Comprobante guardado y cuadrado en partida doble."
        : "Comprobante guardado con diferencia contable (revisar).",
      cuadrado ? "ok" : "warning"
    );
  } // fin manejarSubmit

  /* ------------------------------------------------------------------------
     Renderiza KPIs y filas de la tabla según filtros activos.
     ------------------------------------------------------------------------ */
  function renderizarTablaYMetricas() {
    const { pais } = obtenerContextoActivo();
    const tbody = document.getElementById("cuerpoComprobantes");
    if (!tbody) return;

    const totalDebitos = estadoModulo.comprobantes.reduce((acc, c) => acc + (Number(c.valorDebito) || 0), 0);
    const totalCreditos = estadoModulo.comprobantes.reduce((acc, c) => acc + (Number(c.valorCredito) || 0), 0);
    const descuadrados = estadoModulo.comprobantes.filter((c) => !c.cuadrado).length;

    document.getElementById("kpiTotalComprobantes").textContent = String(estadoModulo.comprobantes.length);
    document.getElementById("kpiDebitosComprobantes").textContent = formatearMoneda(totalDebitos, pais);
    document.getElementById("kpiCreditosComprobantes").textContent = formatearMoneda(totalCreditos, pais);
    document.getElementById("kpiDescuadradosComprobantes").textContent = String(descuadrados);

    const texto = estadoModulo.filtroTexto.toLowerCase();
    const filtrados = estadoModulo.comprobantes.filter((c) => {
      const matchTipo = estadoModulo.filtroTipo === "todos" || c.tipo === estadoModulo.filtroTipo;
      const matchEstado = estadoModulo.filtroEstado === "todos" || c.estado === estadoModulo.filtroEstado;
      const matchTexto =
        !texto ||
        String(c.numero || "").toLowerCase().includes(texto) ||
        String(c.tercero || "").toLowerCase().includes(texto) ||
        String(c.concepto || "").toLowerCase().includes(texto);
      return matchTipo && matchEstado && matchTexto;
    });

    if (!filtrados.length) {
      tbody.innerHTML = `<tr><td colspan="9">No hay comprobantes registrados con los filtros actuales.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtrados
      .map((c) => {
        const tipoInfo = TIPOS_COMPROBANTE[c.tipo] || { codigo: "CB", nombre: c.tipo };
        return `
          <tr data-id="${c.id}">
            <td><strong>${escaparHtml(c.numero)}</strong></td>
            <td>${escaparHtml(c.fecha)}</td>
            <td>${escaparHtml(tipoInfo.codigo)}</td>
            <td>${escaparHtml(c.tercero || "—")}</td>
            <td>${escaparHtml(c.concepto)}</td>
            <td>${formatearMoneda(c.valorDebito, pais)}</td>
            <td>${formatearMoneda(c.valorCredito, pais)}</td>
            <td>
              <select class="select-estado-comp" data-accion="estado" aria-label="Estado de revisión">
                <option value="pendiente" ${c.estado === "pendiente" ? "selected" : ""}>Pendiente</option>
                <option value="revisado" ${c.estado === "revisado" ? "selected" : ""}>Revisado</option>
                <option value="observado" ${c.estado === "observado" ? "selected" : ""}>Observado</option>
              </select>
            </td>
            <td>
              <button type="button" class="btn-secundario" data-accion="editar">Editar</button>
              <button type="button" class="btn-secundario" data-accion="eliminar">Eliminar</button>
            </td>
          </tr>
        `;
      })
      .join("");
  } // fin renderizarTablaYMetricas

  /* ------------------------------------------------------------------------
     Escapa caracteres especiales para evitar inyección HTML en tablas.
     ------------------------------------------------------------------------ */
  function escaparHtml(valor) {
    return String(valor ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  } // fin escaparHtml

  /* ------------------------------------------------------------------------
     Enlaza eventos del formulario, filtros, tabla y cambios de contexto.
     ------------------------------------------------------------------------ */
  function enlazarEventos() {
    document.getElementById("formComprobante")?.addEventListener("submit", manejarSubmit);
    document.getElementById("btnCancelarComprobante")?.addEventListener("click", limpiarFormulario);

    document.getElementById("compTipo")?.addEventListener("change", (e) => {
      if (!estadoModulo.editandoId) {
        document.getElementById("compNumero").value = generarConsecutivo(e.target.value);
      }
    });

    document.getElementById("compValorDebito")?.addEventListener("input", actualizarIndicadorCuadre);
    document.getElementById("compValorCredito")?.addEventListener("input", actualizarIndicadorCuadre);

    document.getElementById("buscarComprobante")?.addEventListener("input", (e) => {
      estadoModulo.filtroTexto = e.target.value.trim();
      renderizarTablaYMetricas();
    });

    document.getElementById("filtroTipoComprobante")?.addEventListener("change", (e) => {
      estadoModulo.filtroTipo = e.target.value;
      renderizarTablaYMetricas();
    });

    document.getElementById("filtroEstadoComprobante")?.addEventListener("change", (e) => {
      estadoModulo.filtroEstado = e.target.value;
      renderizarTablaYMetricas();
    });

    const tbody = document.getElementById("cuerpoComprobantes");
    tbody?.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-accion]");
      const fila = e.target.closest("tr[data-id]");
      if (!btn || !fila) return;

      const id = fila.dataset.id;
      const accion = btn.dataset.accion;
      if (accion === "editar") editarComprobante(id);
      if (accion === "eliminar") eliminarComprobante(id);
    });

    tbody?.addEventListener("change", (e) => {
      const select = e.target.closest("select[data-accion='estado']");
      const fila = e.target.closest("tr[data-id]");
      if (!select || !fila) return;
      cambiarEstadoComprobante(fila.dataset.id, select.value);
    });

    const recargarPorContexto = () => {
      cargarComprobantes();
      establecerValoresPorDefecto();
      renderizarTablaYMetricas();
    };

    document.getElementById("selectorEmpresa")?.addEventListener("change", recargarPorContexto);
    document.getElementById("selectorPais")?.addEventListener("change", recargarPorContexto);
  } // fin enlazarEventos

  /* ------------------------------------------------------------------------
     Inicialización pública del módulo.
     ------------------------------------------------------------------------ */
  function init() {
    renderizarEstructura();
    cargarComprobantes();
    renderizarTablaYMetricas();
  } // fin init

  window.ContadorComprobantes = {
    init,
    obtenerTodos: () => estadoModulo.comprobantes.slice(),
    recargar: () => {
      cargarComprobantes();
      renderizarTablaYMetricas();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(); // fin módulo contador_comprobantes.js
