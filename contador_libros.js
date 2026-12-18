/* ============================================================
   EDGAR SAAS - MÓDULO LIBROS CONTABLES (DIARIO, MAYOR, AUXILIAR)
   Archivo: contador_libros.js
   Nota: No modifica archivos existentes ni usa estilos inline.
   ============================================================ */

(function () {
  "use strict";

  const CLAVE_MOVIMIENTOS = "edgar_movimientos_manuales_v1";
  const CLAVE_COMPROBANTES = "edgar_comprobantes_v1";
  const CLAVE_ASIENTOS = "edgar_asientos_v1";
  const ID_CONTENEDOR_LIBRO = "panelLibrosDinamico";

  let libroActivo = "diario";

  function obtenerClaveContexto() {
    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");
    const pais = selectorPais ? selectorPais.value : "CO";
    const empresa = selectorEmpresa ? selectorEmpresa.value : "demo";
    return `${pais}_${empresa}`;
  } // fin de obtenerClaveContexto

  function leerJsonSeguro(clave, valorDefecto) {
    try {
      const raw = localStorage.getItem(clave);
      return raw ? JSON.parse(raw) : valorDefecto;
    } catch (error) {
      console.error("Libros contables: error leyendo " + clave, error);
      return valorDefecto;
    }
  } // fin de leerJsonSeguro

  function formatearMontoLibro(monto) {
    const numero = Number(monto) || 0;
    if (
      typeof formatoMoneda !== "undefined" &&
      formatoMoneda &&
      typeof formatoMoneda.format === "function"
    ) {
      return formatoMoneda.format(numero);
    }
    return numero.toLocaleString("es-CO");
  } // fin de formatearMontoLibro

  function escaparTexto(valor) {
    return String(valor == null ? "" : valor)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  } // fin de escaparTexto

  function asegurarInterfazLibro() {
    const vistaLibros = document.getElementById("vista-libros");
    if (!vistaLibros) return null;

    let panel = document.getElementById(ID_CONTENEDOR_LIBRO);
    if (!panel) {
      panel = document.createElement("div");
      panel.id = ID_CONTENEDOR_LIBRO;
      panel.innerHTML = `
        <div class="panel-card filtros-panel">
          <div class="filtro-campo">
            <label for="selectorTipoLibro">Libro contable</label>
            <select id="selectorTipoLibro">
              <option value="diario">Libro diario</option>
              <option value="mayor">Libro mayor</option>
              <option value="auxiliar">Libros auxiliares</option>
            </select>
          </div>
          <div class="filtro-campo">
            <label for="filtroLibro">Buscar en el libro</label>
            <input type="text" id="filtroLibro" placeholder="Fecha, soporte, cuenta o concepto...">
          </div>
          <button type="button" id="btnLimpiarFiltroLibro" class="btn-secundario">
            Limpiar filtro
          </button>
        </div>

        <article class="panel-card tabla-panel">
          <div class="panel-cabecera">
            <div>
              <span class="sobretitulo" id="subtituloLibroActivo">REGISTRO CRONOLÓGICO</span>
              <h3 id="tituloLibroActivo">Libro diario</h3>
            </div>
            <span class="estado-modulo" id="contadorRegistrosLibro">0 registros</span>
          </div>

          <div class="contador-tabla-wrap">
            <table id="tablaLibroContable">
              <thead id="encabezadoTablaLibro"></thead>
              <tbody id="cuerpoTablaLibro"></tbody>
            </table>
          </div>
        </article>
      `;
      vistaLibros.appendChild(panel);
    }

    return panel;
  } // fin de asegurarInterfazLibro

  function obtenerRegistrosLibro() {
    const clave = obtenerClaveContexto();
    const mapaMov = leerJsonSeguro(CLAVE_MOVIMIENTOS, {});
    const mapaComp = leerJsonSeguro(CLAVE_COMPROBANTES, {});
    const mapaAsientos = leerJsonSeguro(CLAVE_ASIENTOS, {});

    const manuales = Array.isArray(mapaMov[clave]) ? mapaMov[clave] : [];
    const base = Array.isArray(window.movimientosEjemplo)
      ? window.movimientosEjemplo
      : [];
    const comprobantes = Array.isArray(mapaComp[clave]) ? mapaComp[clave] : [];
    const asientos = Array.isArray(mapaAsientos[clave]) ? mapaAsientos[clave] : [];

    const registrosMov = manuales.concat(base).map(function (m, idx) {
      const esEgreso = m.tipo === "egreso";
      return {
        fecha: m.fecha || "",
        soporte: m.medioPago || "Movimiento",
        cuenta: m.cuenta || (esEgreso ? "5105 - Gastos operativos" : "4135 - Ingresos operacionales"),
        tercero: m.tercero || "General",
        concepto: m.concepto || "Sin concepto",
        naturaleza: esEgreso ? "Egreso" : "Ingreso",
        tipoCodigo: esEgreso ? "egreso" : "ingreso",
        monto: Math.abs(Number(m.monto) || 0),
        id: m.id || "mov_" + idx
      };
    }); // fin de registrosMov.map

    const registrosComp = comprobantes.map(function (c, idx) {
      const esEgreso = c.tipo === "egreso";
      return {
        fecha: c.fecha || "",
        soporte: c.numero || "Comprobante",
        cuenta: c.cuentaCodigo || (esEgreso ? "5105" : "4135"),
        tercero: c.tercero || c.beneficiario || "Tercero general",
        concepto: c.concepto || "Soporte contable",
        naturaleza: esEgreso ? "Egreso" : "Ingreso",
        tipoCodigo: esEgreso ? "egreso" : "ingreso",
        monto: Math.abs(Number(c.monto) || 0),
        id: c.id || "cmp_" + idx
      };
    }); // fin de registrosComp.map

    const registrosAsientos = [];
    asientos.forEach(function (asiento, aIdx) {
      if (asiento.estado && asiento.estado !== "contabilizado") return;
      const lineas = Array.isArray(asiento.lineas) ? asiento.lineas : [];
      lineas.forEach(function (linea, lIdx) {
        const deb = Math.abs(Number(linea.debito) || 0);
        const cre = Math.abs(Number(linea.credito) || 0);
        const esCredito = cre > deb;
        registrosAsientos.push({
          fecha: asiento.fecha || "",
          soporte: asiento.numero || "Asiento #" + (aIdx + 1),
          cuenta: linea.codigo
            ? `${linea.codigo}${linea.nombre ? " - " + linea.nombre : ""}`
            : "Cuenta contable",
          tercero: asiento.tercero || "Asiento contable",
          concepto: asiento.concepto || linea.detalle || "Registro contable",
          naturaleza: esCredito ? "Crédito" : "Débito",
          tipoCodigo: esCredito ? "egreso" : "ingreso",
          monto: esCredito ? cre : deb,
          id: asiento.id || `ast_${aIdx}_${lIdx}`
        });
      }); // fin de lineas.forEach
    }); // fin de asientos.forEach

    return registrosMov
      .concat(registrosComp)
      .concat(registrosAsientos)
      .sort(function (a, b) {
        return String(b.fecha).localeCompare(String(a.fecha));
      });
  } // fin de obtenerRegistrosLibro

  function actualizarCabeceraLibro(totalFilas) {
    const tituloEl = document.getElementById("tituloLibroActivo");
    const subtituloEl = document.getElementById("subtituloLibroActivo");
    const contadorEl = document.getElementById("contadorRegistrosLibro");
    const selectorLibro = document.getElementById("selectorTipoLibro");

    if (selectorLibro && selectorLibro.value !== libroActivo) {
      selectorLibro.value = libroActivo;
    }

    if (tituloEl && subtituloEl) {
      if (libroActivo === "mayor") {
        subtituloEl.textContent = "SALDOS AGRUPADOS POR CUENTA";
        tituloEl.textContent = "Libro mayor";
      } else if (libroActivo === "auxiliar") {
        subtituloEl.textContent = "DETALLE POR CUENTA Y TERCERO";
        tituloEl.textContent = "Libros auxiliares";
      } else {
        subtituloEl.textContent = "REGISTRO CRONOLÓGICO";
        tituloEl.textContent = "Libro diario";
      }
    }

    if (contadorEl) {
      contadorEl.textContent = `${totalFilas} ${totalFilas === 1 ? "registro" : "registros"}`;
    }
  } // fin de actualizarCabeceraLibro

  function renderizarLibroDiario(registros, filtro) {
    const tbody = document.getElementById("cuerpoTablaLibro");
    const thead = document.getElementById("encabezadoTablaLibro");
    if (!tbody || !thead) return;

    const term = (filtro || "").trim().toLowerCase();
    const filtrados = registros.filter(function (r) {
      if (!term) return true;
      return (
        String(r.fecha).toLowerCase().includes(term) ||
        String(r.soporte).toLowerCase().includes(term) ||
        String(r.concepto).toLowerCase().includes(term) ||
        String(r.naturaleza).toLowerCase().includes(term)
      );
    }); // fin de registros.filter

    actualizarCabeceraLibro(filtrados.length);

    thead.innerHTML = `
      <tr>
        <th>Fecha</th>
        <th>Soporte / Medio</th>
        <th>Concepto</th>
        <th>Naturaleza</th>
        <th>Valor</th>
      </tr>
    `;

    if (filtrados.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5">No hay registros en el libro diario para este contexto o filtro.</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtrados
      .map(function (r) {
        return `
          <tr>
            <td>${escaparTexto(r.fecha)}</td>
            <td>${escaparTexto(r.soporte)}</td>
            <td>${escaparTexto(r.concepto)}</td>
            <td>${escaparTexto(r.naturaleza)}</td>
            <td>${formatearMontoLibro(r.monto)}</td>
          </tr>
        `;
      })
      .join("");
  } // fin de renderizarLibroDiario

  function renderizarLibroMayor(registros, filtro) {
    const tbody = document.getElementById("cuerpoTablaLibro");
    const thead = document.getElementById("encabezadoTablaLibro");
    if (!tbody || !thead) return;

    const acumulado = {};
    registros.forEach(function (r) {
      const claveCuenta = r.cuenta || "Cuenta general";
      if (!acumulado[claveCuenta]) {
        acumulado[claveCuenta] = {
          cuenta: claveCuenta,
          movimientos: 0,
          entradas: 0,
          salidas: 0
        };
      }
      acumulado[claveCuenta].movimientos += 1;
      if (r.tipoCodigo === "egreso") {
        acumulado[claveCuenta].salidas += r.monto;
      } else {
        acumulado[claveCuenta].entradas += r.monto;
      }
    }); // fin de registros.forEach

    const term = (filtro || "").trim().toLowerCase();
    const filas = Object.keys(acumulado)
      .sort()
      .map(function (k) {
        const item = acumulado[k];
        return {
          cuenta: item.cuenta,
          movimientos: item.movimientos,
          entradas: item.entradas,
          salidas: item.salidas,
          saldo: item.entradas - item.salidas
        };
      })
      .filter(function (fila) {
        if (!term) return true;
        return String(fila.cuenta).toLowerCase().includes(term);
      });

    actualizarCabeceraLibro(filas.length);

    thead.innerHTML = `
      <tr>
        <th>Cuenta</th>
        <th>Movimientos</th>
        <th>Entradas / Débitos</th>
        <th>Salidas / Créditos</th>
        <th>Saldo neto</th>
      </tr>
    `;

    if (filas.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5">No hay cuentas agrupadas para mostrar.</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filas
      .map(function (fila) {
        return `
          <tr>
            <td>${escaparTexto(fila.cuenta)}</td>
            <td>${fila.movimientos}</td>
            <td>${formatearMontoLibro(fila.entradas)}</td>
            <td>${formatearMontoLibro(fila.salidas)}</td>
            <td>${formatearMontoLibro(fila.saldo)}</td>
          </tr>
        `;
      })
      .join("");
  } // fin de renderizarLibroMayor

  function renderizarLibroAuxiliar(registros, filtro) {
    const tbody = document.getElementById("cuerpoTablaLibro");
    const thead = document.getElementById("encabezadoTablaLibro");
    if (!tbody || !thead) return;

    const term = (filtro || "").trim().toLowerCase();
    const filtrados = registros.filter(function (r) {
      if (!term) return true;
      return (
        String(r.fecha).toLowerCase().includes(term) ||
        String(r.cuenta).toLowerCase().includes(term) ||
        String(r.tercero).toLowerCase().includes(term) ||
        String(r.concepto).toLowerCase().includes(term) ||
        String(r.soporte).toLowerCase().includes(term)
      );
    }); // fin de registros.filter

    actualizarCabeceraLibro(filtrados.length);

    thead.innerHTML = `
      <tr>
        <th>Fecha</th>
        <th>Cuenta</th>
        <th>Tercero / Soporte</th>
        <th>Concepto</th>
        <th>Valor</th>
      </tr>
    `;

    if (filtrados.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5">No hay registros auxiliares para este filtro.</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filtrados
      .map(function (r) {
        return `
          <tr>
            <td>${escaparTexto(r.fecha)}</td>
            <td>${escaparTexto(r.cuenta)}</td>
            <td>${escaparTexto(r.tercero)} · ${escaparTexto(r.soporte)}</td>
            <td>${escaparTexto(r.concepto)}</td>
            <td>${formatearMontoLibro(r.monto)}</td>
          </tr>
        `;
      })
      .join("");
  } // fin de renderizarLibroAuxiliar

  function cambiarLibroActivo(nuevoLibro) {
    if (nuevoLibro === "mayor" || nuevoLibro === "auxiliar" || nuevoLibro === "diario") {
      libroActivo = nuevoLibro;
      renderizarLibrosContables();
    }
  } // fin de cambiarLibroActivo

  function renderizarLibrosContables() {
    asegurarInterfazLibro();
    const registros = obtenerRegistrosLibro();
    const inputFiltro = document.getElementById("filtroLibro");
    const filtro = inputFiltro ? inputFiltro.value : "";

    if (libroActivo === "mayor") {
      renderizarLibroMayor(registros, filtro);
    } else if (libroActivo === "auxiliar") {
      renderizarLibroAuxiliar(registros, filtro);
    } else {
      renderizarLibroDiario(registros, filtro);
    }
  } // fin de renderizarLibrosContables

  function enlazarTarjetasLibros() {
    const vistaLibros = document.getElementById("vista-libros");
    if (!vistaLibros) return;

    const tarjetas = vistaLibros.querySelectorAll(".modulo-card");
    const tipos = ["diario", "mayor", "auxiliar"];

    tarjetas.forEach(function (tarjeta, idx) {
      if (tarjeta.dataset.libroEnlazado === "1") return;
      tarjeta.dataset.libroEnlazado = "1";
      tarjeta.addEventListener("click", function () {
        const tipo = tipos[idx] || "diario";
        cambiarLibroActivo(tipo);
        const panel = document.getElementById(ID_CONTENEDOR_LIBRO);
        if (panel) {
          panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }); // fin de tarjetas.forEach
  } // fin de enlazarTarjetasLibros

  function enlazarEventosLibros() {
    asegurarInterfazLibro();
    enlazarTarjetasLibros();

    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");
    const selectorLibro = document.getElementById("selectorTipoLibro");
    const inputFiltro = document.getElementById("filtroLibro");
    const btnLimpiar = document.getElementById("btnLimpiarFiltroLibro");

    if (selectorPais) {
      selectorPais.addEventListener("change", renderizarLibrosContables);
    }
    if (selectorEmpresa) {
      selectorEmpresa.addEventListener("change", renderizarLibrosContables);
    }
    if (selectorLibro) {
      selectorLibro.addEventListener("change", function () {
        cambiarLibroActivo(selectorLibro.value);
      });
    }
    if (inputFiltro) {
      inputFiltro.addEventListener("input", renderizarLibrosContables);
    }
    if (btnLimpiar) {
      btnLimpiar.addEventListener("click", function () {
        if (inputFiltro) inputFiltro.value = "";
        renderizarLibrosContables();
      });
    }

    document.addEventListener("DOMContentLoaded", function () {
      asegurarInterfazLibro();
      enlazarTarjetasLibros();
      renderizarLibrosContables();
    });

    renderizarLibrosContables();
  } // fin de enlazarEventosLibros

  window.renderizarLibrosContables = renderizarLibrosContables;
  window.cambiarLibroActivo = cambiarLibroActivo;
  enlazarEventosLibros();
})(); // fin del módulo contador_libros
