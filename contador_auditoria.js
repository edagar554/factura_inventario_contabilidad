/* ==========================================================================
   MODULO AUTONOMO: AUDITORIA Y CIERRES CONTABLES (contador_auditoria.js)
   ========================================================================== */

(function () {
  "use strict";

  const STORAGE_KEY_PREFIX = "edgar_saas_auditoria_cierres_v1_";

  let estadoAuditoria = {
    bitacora: [],
    periodos: []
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

  function cargarEstado() {
    const clave = obtenerClaveStorage();
    try {
      const guardado = localStorage.getItem(clave);
      if (guardado) {
        const parsed = JSON.parse(guardado);
        estadoAuditoria = {
          bitacora: Array.isArray(parsed.bitacora) ? parsed.bitacora : [],
          periodos: Array.isArray(parsed.periodos) ? parsed.periodos : []
        };
        return;
      }
    } catch (_error) {
      // Continuar con estado vacío
    }

    estadoAuditoria = {
      bitacora: [],
      periodos: []
    };
  }

  function guardarEstado() {
    const clave = obtenerClaveStorage();
    try {
      localStorage.setItem(clave, JSON.stringify(estadoAuditoria));
    } catch (_error) {
      // Evitar error si el almacenamiento local no está disponible
    }
  }

  function obtenerContenedor() {
    let contenedor = document.getElementById("modulo-auditoria");
    if (!contenedor) {
      const seccion = document.getElementById("vista-auditoria");
      if (!seccion) return null;
      contenedor = document.createElement("div");
      contenedor.id = "modulo-auditoria";
      seccion.appendChild(contenedor);
    }
    return contenedor;
  }

  function renderizarEstructura(contenedor) {
    contenedor.innerHTML = `
      <div class="contador-kpis kpis-compactos" id="auditoriaKpis">
        <article class="kpi-card">
          <span>Eventos en bitácora</span>
          <strong id="audTotalEventos">0</strong>
        </article>
        <article class="kpi-card">
          <span>Observaciones abiertas</span>
          <strong id="audTotalObservaciones">0</strong>
        </article>
        <article class="kpi-card">
          <span>Periodos cerrados</span>
          <strong id="audPeriodosCerrados">0</strong>
        </article>
      </div>

      <article class="panel-card" id="auditoriaCierresPanel">
        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">CONTROL DE PERIODOS</span>
            <h3>Cierre contable y ajustes autorizados</h3>
          </div>
        </div>

        <form id="formPeriodoCierre" class="filtros-panel">
          <div class="filtro-campo">
            <label for="periodoCodigo">Periodo (AAAA-MM)</label>
            <input type="month" id="periodoCodigo" required>
          </div>
          <div class="filtro-campo">
            <label for="periodoResponsable">Responsable</label>
            <input type="text" id="periodoResponsable" placeholder="Ej. Contador principal" required>
          </div>
          <div class="filtro-campo">
            <label for="periodoEstado">Estado del periodo</label>
            <select id="periodoEstado">
              <option value="abierto">Abierto</option>
              <option value="en_revision">En revisión</option>
              <option value="cerrado">Cerrado</option>
              <option value="ajuste_autorizado">Ajuste autorizado</option>
            </select>
          </div>
          <div class="filtro-campo">
            <label for="periodoNota">Observación / Nota de cierre</label>
            <input type="text" id="periodoNota" placeholder="Ej. Cierre mensual verificado">
          </div>
          <button type="submit" class="btn-principal">+ Registrar periodo</button>
        </form>

        <div class="contador-tabla-wrap">
          <table id="tablaPeriodosCierre">
            <thead>
              <tr>
                <th>Periodo</th>
                <th>Responsable</th>
                <th>Nota / Observación</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="cuerpoPeriodosCierre"></tbody>
          </table>
        </div>
      </article>

      <article class="panel-card tabla-panel" id="auditoriaBitacoraPanel">
        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">TRAZABILIDAD</span>
            <h3>Bitácora de auditoría</h3>
          </div>
          <div class="filtros-panel">
            <select id="filtroEstadoAuditoria" aria-label="Filtrar eventos de auditoría">
              <option value="todos">Todos los estados</option>
              <option value="registrado">Registrado</option>
              <option value="revisado">Revisado</option>
              <option value="observado">Observado</option>
            </select>
            <button type="button" class="btn-secundario" id="btnExportarAuditoria">
              ↓ Exportar CSV
            </button>
          </div>
        </div>

        <form id="formEventoAuditoria" class="filtros-panel">
          <div class="filtro-campo">
            <label for="audFecha">Fecha y hora</label>
            <input type="datetime-local" id="audFecha" required>
          </div>
          <div class="filtro-campo">
            <label for="audUsuario">Usuario / Revisor</label>
            <input type="text" id="audUsuario" placeholder="Ej. Auditor / Auxiliar" required>
          </div>
          <div class="filtro-campo">
            <label for="audOperacion">Operación / Módulo</label>
            <input type="text" id="audOperacion" placeholder="Ej. Revisión comprobantes / Ajuste saldo" required>
          </div>
          <div class="filtro-campo">
            <label for="audDetalle">Detalle del cambio o hallazgo</label>
            <input type="text" id="audDetalle" placeholder="Descripción breve de la trazabilidad" required>
          </div>
          <button type="submit" class="btn-principal">+ Registrar evento</button>
        </form>

        <div class="contador-tabla-wrap">
          <table id="tablaBitacoraAuditoria">
            <thead>
              <tr>
                <th>Fecha</th>
                <th>Usuario</th>
                <th>Operación</th>
                <th>Detalle</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody id="cuerpoBitacoraAuditoria"></tbody>
          </table>
        </div>
      </article>
    `;
  }

  function etiquetaEstadoPeriodo(estado) {
    const mapa = {
      abierto: "Abierto",
      en_revision: "En revisión",
      cerrado: "Cerrado",
      ajuste_autorizado: "Ajuste autorizado"
    };
    return mapa[estado] || "Abierto";
  }

  function etiquetaEstadoEvento(estado) {
    const mapa = {
      registrado: "Registrado",
      revisado: "Revisado",
      observado: "Observado"
    };
    return mapa[estado] || "Registrado";
  }

  function actualizarVista() {
    const totalEventos = estadoAuditoria.bitacora.length;
    const totalObservaciones = estadoAuditoria.bitacora.filter(
      (ev) => ev.estado === "observado"
    ).length;
    const periodosCerrados = estadoAuditoria.periodos.filter(
      (per) => per.estado === "cerrado"
    ).length;

    const elEventos = document.getElementById("audTotalEventos");
    const elObs = document.getElementById("audTotalObservaciones");
    const elCerrados = document.getElementById("audPeriodosCerrados");

    if (elEventos) elEventos.textContent = String(totalEventos);
    if (elObs) elObs.textContent = String(totalObservaciones);
    if (elCerrados) elCerrados.textContent = String(periodosCerrados);

    const cuerpoPeriodos = document.getElementById("cuerpoPeriodosCierre");
    if (cuerpoPeriodos) {
      if (estadoAuditoria.periodos.length === 0) {
        cuerpoPeriodos.innerHTML = `
          <tr>
            <td colspan="5">No hay periodos de cierre registrados para este contexto.</td>
          </tr>
        `;
      } else {
        cuerpoPeriodos.innerHTML = estadoAuditoria.periodos
          .map((per) => `
            <tr data-id="${per.id}">
              <td>${per.periodo}</td>
              <td>${per.responsable}</td>
              <td>${per.nota || "—"}</td>
              <td><span class="estado-modulo">${etiquetaEstadoPeriodo(per.estado)}</span></td>
              <td>
                <select class="select-estado-periodo" data-id="${per.id}" aria-label="Cambiar estado de periodo">
                  <option value="abierto" ${per.estado === "abierto" ? "selected" : ""}>Abierto</option>
                  <option value="en_revision" ${per.estado === "en_revision" ? "selected" : ""}>En revisión</option>
                  <option value="cerrado" ${per.estado === "cerrado" ? "selected" : ""}>Cerrado</option>
                  <option value="ajuste_autorizado" ${per.estado === "ajuste_autorizado" ? "selected" : ""}>Ajuste autorizado</option>
                </select>
                <button type="button" class="btn-secundario btn-eliminar-periodo" data-id="${per.id}">
                  Eliminar
                </button>
              </td>
            </tr>
          `)
          .join("");
      }
    }

    const cuerpoBitacora = document.getElementById("cuerpoBitacoraAuditoria");
    if (cuerpoBitacora) {
      const filtroSel = document.getElementById("filtroEstadoAuditoria");
      const filtro = filtroSel ? filtroSel.value : "todos";

      const eventosFiltrados = estadoAuditoria.bitacora.filter((ev) => {
        if (filtro === "todos") return true;
        return ev.estado === filtro;
      });

      if (eventosFiltrados.length === 0) {
        cuerpoBitacora.innerHTML = `
          <tr>
            <td colspan="6">No hay eventos de auditoría para el filtro seleccionado.</td>
          </tr>
        `;
      } else {
        cuerpoBitacora.innerHTML = eventosFiltrados
          .map((ev) => `
            <tr data-id="${ev.id}">
              <td>${ev.fecha.replace("T", " ")}</td>
              <td>${ev.usuario}</td>
              <td>${ev.operacion}</td>
              <td>${ev.detalle}</td>
              <td><span class="estado-modulo">${etiquetaEstadoEvento(ev.estado)}</span></td>
              <td>
                <select class="select-estado-evento" data-id="${ev.id}" aria-label="Cambiar estado de evento">
                  <option value="registrado" ${ev.estado === "registrado" ? "selected" : ""}>Registrado</option>
                  <option value="revisado" ${ev.estado === "revisado" ? "selected" : ""}>Revisado</option>
                  <option value="observado" ${ev.estado === "observado" ? "selected" : ""}>Observado</option>
                </select>
                <button type="button" class="btn-secundario btn-eliminar-evento" data-id="${ev.id}">
                  Eliminar
                </button>
              </td>
            </tr>
          `)
          .join("");
      }
    }
  }

  function exportarCsv() {
    const filas = [
      ["Fecha", "Usuario", "Operación", "Detalle", "Estado"]
    ];

    estadoAuditoria.bitacora.forEach((ev) => {
      filas.push([
        ev.fecha.replace("T", " "),
        ev.usuario,
        ev.operacion,
        ev.detalle,
        etiquetaEstadoEvento(ev.estado)
      ]);
    });

    const csv = filas
      .map((fila) => fila.map((celda) => `"${String(celda).replace(/"/g, '""')}"`).join(";"))
      .join("\n");

    const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `auditoria_${obtenerContextoActual().empresa}.csv`;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
  }

  function enlazarEventos() {
    const formPeriodo = document.getElementById("formPeriodoCierre");
    const cuerpoPeriodos = document.getElementById("cuerpoPeriodosCierre");
    const formEvento = document.getElementById("formEventoAuditoria");
    const cuerpoBitacora = document.getElementById("cuerpoBitacoraAuditoria");
    const filtroEstado = document.getElementById("filtroEstadoAuditoria");
    const btnExportar = document.getElementById("btnExportarAuditoria");
    const selectPais = document.getElementById("selectorPais");
    const selectEmpresa = document.getElementById("selectorEmpresa");

    if (formPeriodo) {
      formPeriodo.addEventListener("submit", (e) => {
        e.preventDefault();
        const perEl = document.getElementById("periodoCodigo");
        const respEl = document.getElementById("periodoResponsable");
        const estEl = document.getElementById("periodoEstado");
        const notaEl = document.getElementById("periodoNota");

        const nuevoPeriodo = {
          id: "per_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          periodo: (perEl && perEl.value) || "2026-12",
          responsable: (respEl && respEl.value.trim()) || "Contador",
          estado: (estEl && estEl.value) || "abierto",
          nota: (notaEl && notaEl.value.trim()) || ""
        };

        estadoAuditoria.periodos.unshift(nuevoPeriodo);
        guardarEstado();
        actualizarVista();
        formPeriodo.reset();
      });
    }

    if (cuerpoPeriodos) {
      cuerpoPeriodos.addEventListener("change", (e) => {
        const selectEst = e.target.closest(".select-estado-periodo");
        if (!selectEst) return;
        const id = selectEst.getAttribute("data-id");
        const per = estadoAuditoria.periodos.find((item) => item.id === id);
        if (per) {
          per.estado = selectEst.value;
          guardarEstado();
          actualizarVista();
        }
      });

      cuerpoPeriodos.addEventListener("click", (e) => {
        const btnDel = e.target.closest(".btn-eliminar-periodo");
        if (!btnDel) return;
        const id = btnDel.getAttribute("data-id");
        estadoAuditoria.periodos = estadoAuditoria.periodos.filter((item) => item.id !== id);
        guardarEstado();
        actualizarVista();
      });
    }

    if (formEvento) {
      formEvento.addEventListener("submit", (e) => {
        e.preventDefault();
        const fechaEl = document.getElementById("audFecha");
        const userEl = document.getElementById("audUsuario");
        const opEl = document.getElementById("audOperacion");
        const detEl = document.getElementById("audDetalle");

        const nuevoEvento = {
          id: "aud_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
          fecha: (fechaEl && fechaEl.value) || new Date().toISOString().slice(0, 16),
          usuario: (userEl && userEl.value.trim()) || "Sistema",
          operacion: (opEl && opEl.value.trim()) || "Auditoría",
          detalle: (detEl && detEl.value.trim()) || "",
          estado: "registrado"
        };

        estadoAuditoria.bitacora.unshift(nuevoEvento);
        guardarEstado();
        actualizarVista();
        formEvento.reset();
      });
    }

    if (cuerpoBitacora) {
      cuerpoBitacora.addEventListener("change", (e) => {
        const selectEst = e.target.closest(".select-estado-evento");
        if (!selectEst) return;
        const id = selectEst.getAttribute("data-id");
        const ev = estadoAuditoria.bitacora.find((item) => item.id === id);
        if (ev) {
          ev.estado = selectEst.value;
          guardarEstado();
          actualizarVista();
        }
      });

      cuerpoBitacora.addEventListener("click", (e) => {
        const btnDel = e.target.closest(".btn-eliminar-evento");
        if (!btnDel) return;
        const id = btnDel.getAttribute("data-id");
        estadoAuditoria.bitacora = estadoAuditoria.bitacora.filter((item) => item.id !== id);
        guardarEstado();
        actualizarVista();
      });
    }

    if (filtroEstado) {
      filtroEstado.addEventListener("change", actualizarVista);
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

  function inicializarAuditoria() {
    const contenedor = obtenerContenedor();
    if (!contenedor) return;
    renderizarEstructura(contenedor);
    cargarEstado();
    enlazarEventos();
    actualizarVista();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializarAuditoria);
  } else {
    inicializarAuditoria();
  }
})();
