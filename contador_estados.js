/* ============================================================
   EDGAR SAAS - MÓDULO ESTADOS FINANCIEROS
   Archivo: contador_estados.js
   Nota: No modifica archivos existentes ni usa estilos inline.
   ============================================================ */

(function () {
  "use strict";

  const CLAVE_PUC = "edgar_puc_v1";
  const CLAVE_ASIENTOS = "edgar_asientos_v1";
  const CLAVE_COMPROBANTES = "edgar_comprobantes_v1";
  const CLAVE_MOVIMIENTOS = "edgar_movimientos_manuales_v1";
  const ID_CONTENEDOR_ESTADOS = "panelEstadosDinamico";

  let estadoActivo = "situacion";

  function obtenerClaveContexto() {
    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");
    const pais = selectorPais ? selectorPais.value : "CO";
    const empresa = selectorEmpresa ? selectorEmpresa.value : "demo";
    return `${pais}_${empresa}`;
  } // fin de obtenerClaveContexto

  function leerJsonSeguro(clave, fallback) {
    try {
      const raw = localStorage.getItem(clave);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      console.error("Estados financieros: error leyendo " + clave, error);
      return fallback;
    }
  } // fin de leerJsonSeguro

  function formatearValorEstado(monto) {
    const numero = Number(monto) || 0;
    if (
      typeof formatoMoneda !== "undefined" &&
      formatoMoneda &&
      typeof formatoMoneda.format === "function"
    ) {
      return formatoMoneda.format(numero);
    }
    return numero.toLocaleString("es-CO");
  } // fin de formatearValorEstado

  function escaparTexto(valor) {
    return String(valor == null ? "" : valor)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  } // fin de escaparTexto

    function asegurarInterfazEstados() {
    const vistaEstados = document.getElementById("vista-estados");
    if (!vistaEstados) return null;

    let panel = document.getElementById(ID_CONTENEDOR_ESTADOS);
    if (!panel) {
      panel = document.createElement("div");
      panel.id = ID_CONTENEDOR_ESTADOS;
      panel.innerHTML = `
        <div class="panel-card filtros-panel">
          <div class="filtro-campo">
            <label for="selectorTipoEstado">Estado financiero</label>
            <select id="selectorTipoEstado">
              <option value="situacion">Situación financiera</option>
              <option value="resultados">Estado de resultados</option>
              <option value="flujos">Flujos de efectivo</option>
            </select>
          </div>
          <button type="button" id="btnRefrescarEstados" class="btn-secundario">
            Actualizar cálculos
          </button>
        </div>

        <div class="contador-kpis kpis-compactos" id="kpisEstadoFinanciero">
          <article class="kpi-card">
            <span id="etiquetaKpiEstado1">Total Activos</span>
            <strong id="valorKpiEstado1">$0</strong>
          </article>
          <article class="kpi-card">
            <span id="etiquetaKpiEstado2">Total Pasivos</span>
            <strong id="valorKpiEstado2">$0</strong>
          </article>
          <article class="kpi-card">
            <span id="etiquetaKpiEstado3">Patrimonio / Resultado</span>
            <strong id="valorKpiEstado3">$0</strong>
          </article>
        </div>

        <article class="panel-card tabla-panel">
          <div class="panel-cabecera">
            <div>
              <span class="sobretitulo" id="subtituloEstadoActivo">BALANCE GENERAL</span>
              <h3 id="tituloEstadoActivo">Estado de situación financiera</h3>
            </div>
            <span class="estado-modulo" id="indicadorCuadreEstado">0 partidas</span>
          </div>

          <div class="contador-tabla-wrap">
            <table id="tablaEstadoFinanciero">
              <thead id="encabezadoTablaEstado"></thead>
              <tbody id="cuerpoTablaEstado"></tbody>
            </table>
          </div>
        </article>
      `;
      vistaEstados.appendChild(panel);
    }

    let btnEjemplo = document.getElementById("btnCargarEjemploEstados");
    if (!btnEjemplo) {
      const btnRefrescar = document.getElementById("btnRefrescarEstados");
      if (btnRefrescar && btnRefrescar.parentNode) {
        btnEjemplo = document.createElement("button");
        btnEjemplo.type = "button";
        btnEjemplo.id = "btnCargarEjemploEstados";
        btnEjemplo.className = "btn-secundario";
        btnEjemplo.textContent = "Cargar ejemplo";
        btnRefrescar.parentNode.appendChild(btnEjemplo);
      }
    }

    return panel;
  } // fin de asegurarInterfazEstados


  function obtenerSaldosContables() {
    const clave = obtenerClaveContexto();
    const mapaPuc = leerJsonSeguro(CLAVE_PUC, {});
    const mapaAsientos = leerJsonSeguro(CLAVE_ASIENTOS, {});
    const mapaComp = leerJsonSeguro(CLAVE_COMPROBANTES, {});
    const mapaMov = leerJsonSeguro(CLAVE_MOVIMIENTOS, {});

    const cuentasBase = Array.isArray(mapaPuc[clave]) && mapaPuc[clave].length > 0
      ? mapaPuc[clave]
      : [
          { codigo: "1105", nombre: "Caja", naturaleza: "Débito" },
          { codigo: "3115", nombre: "Aportes sociales / Patrimonio", naturaleza: "Crédito" },
          { codigo: "4135", nombre: "Ingresos operacionales", naturaleza: "Crédito" },
          { codigo: "5105", nombre: "Gastos y egresos operativos", naturaleza: "Débito" }
        ];

    const saldos = {};
    cuentasBase.forEach(function (cta) {
      const cod = String(cta.codigo || "0000").trim();
      saldos[cod] = {
        codigo: cod,
        nombre: cta.nombre || "Cuenta " + cod,
        naturaleza: cta.naturaleza || (cod.startsWith("2") || cod.startsWith("3") || cod.startsWith("4") ? "Crédito" : "Débito"),
        debito: Math.abs(Number(cta.saldoInicialDebito) || 0),
        credito: Math.abs(Number(cta.saldoInicialCredito) || 0)
      };
    }); // fin de cuentasBase.forEach

    function asegurar(codigo, nombreFallback, natFallback) {
      const cod = String(codigo || "0000").trim();
      if (!saldos[cod]) {
        const natPorDefecto = cod.startsWith("2") || cod.startsWith("3") || cod.startsWith("4")
          ? "Crédito"
          : "Débito";
        saldos[cod] = {
          codigo: cod,
          nombre: nombreFallback || "Cuenta " + cod,
          naturaleza: natFallback || natPorDefecto,
          debito: 0,
          credito: 0
        };
      }
      return saldos[cod];
    } // fin de asegurar

    const asientos = Array.isArray(mapaAsientos[clave]) ? mapaAsientos[clave] : [];
    asientos.forEach(function (asiento) {
      if (asiento.estado && asiento.estado !== "contabilizado") return;
      const lineas = Array.isArray(asiento.lineas) ? asiento.lineas : [];
      lineas.forEach(function (linea) {
        if (!linea.codigo) return;
        const cta = asegurar(linea.codigo, linea.nombre, linea.naturaleza);
        cta.debito += Math.abs(Number(linea.debito) || 0);
        cta.credito += Math.abs(Number(linea.credito) || 0);
      }); // fin de lineas.forEach
    }); // fin de asientos.forEach

    const comprobantes = Array.isArray(mapaComp[clave]) ? mapaComp[clave] : [];
    comprobantes.forEach(function (comp) {
      if (comp.asientoGenerado) return;
      const monto = Math.abs(Number(comp.monto) || 0);
      const ctaCaja = comp.cuentaPago || "1105";
      const ctaContra = comp.cuentaCodigo || (comp.tipo === "egreso" ? "5105" : "4135");

      if (comp.tipo === "ingreso") {
        asegurar(ctaCaja, "Caja", "Débito").debito += monto;
        asegurar(ctaContra, "Ingresos operacionales", "Crédito").credito += monto;
      } else if (comp.tipo === "egreso") {
        asegurar(ctaContra, "Gastos y egresos operativos", "Débito").debito += monto;
        asegurar(ctaCaja, "Caja", "Débito").credito += monto;
      } else {
        asegurar(ctaCaja, "Caja", "Débito").debito += monto;
        asegurar("3115", "Aportes sociales / Patrimonio", "Crédito").credito += monto;
      }
    }); // fin de comprobantes.forEach

    const manuales = Array.isArray(mapaMov[clave]) ? mapaMov[clave] : [];
    const ejemplos = Array.isArray(window.movimientosEjemplo)
      ? window.movimientosEjemplo
      : [];

    manuales.concat(ejemplos).forEach(function (mov) {
      const monto = Math.abs(Number(mov.monto) || 0);
      if (mov.tipo === "egreso") {
        asegurar("5105", "Gastos y egresos operativos", "Débito").debito += monto;
        asegurar("1105", "Caja", "Débito").credito += monto;
      } else {
        asegurar("1105", "Caja", "Débito").debito += monto;
        asegurar("4135", "Ingresos operacionales", "Crédito").credito += monto;
      }
    }); // fin de manuales.concat(ejemplos).forEach

    return Object.keys(saldos)
      .sort()
      .map(function (cod) {
        const item = saldos[cod];
        const esCredito = String(item.naturaleza).toLowerCase().startsWith("cr");
        const saldoNeto = esCredito
          ? item.credito - item.debito
          : item.debito - item.credito;

        return {
          codigo: item.codigo,
          nombre: item.nombre,
          naturaleza: item.naturaleza,
          debito: item.debito,
          credito: item.credito,
          saldo: saldoNeto
        };
      });
  } // fin de obtenerSaldosContables

  function actualizarKpisEstado(lbl1, val1, lbl2, val2, lbl3, val3, badgeTexto) {
    const e1 = document.getElementById("etiquetaKpiEstado1");
    const v1 = document.getElementById("valorKpiEstado1");
    const e2 = document.getElementById("etiquetaKpiEstado2");
    const v2 = document.getElementById("valorKpiEstado2");
    const e3 = document.getElementById("etiquetaKpiEstado3");
    const v3 = document.getElementById("valorKpiEstado3");
    const badge = document.getElementById("indicadorCuadreEstado");

    if (e1) e1.textContent = lbl1;
    if (v1) v1.textContent = formatearValorEstado(val1);
    if (e2) e2.textContent = lbl2;
    if (v2) v2.textContent = formatearValorEstado(val2);
    if (e3) e3.textContent = lbl3;
    if (v3) v3.textContent = formatearValorEstado(val3);
    if (badge) badge.textContent = badgeTexto;
  } // fin de actualizarKpisEstado

  function renderizarSituacionFinanciera(cuentas) {
    const thead = document.getElementById("encabezadoTablaEstado");
    const tbody = document.getElementById("cuerpoTablaEstado");
    const titulo = document.getElementById("tituloEstadoActivo");
    const subtitulo = document.getElementById("subtituloEstadoActivo");
    if (!thead || !tbody) return;

    if (titulo) titulo.textContent = "Estado de situación financiera";
    if (subtitulo) subtitulo.textContent = "ACTIVOS, PASIVOS Y PATRIMONIO";

    let totalActivos = 0;
    let totalPasivos = 0;
    let totalPatrimonio = 0;
    let totalIngresos = 0;
    let totalEgresos = 0;

    const filas = [];

    cuentas.forEach(function (c) {
      const grupo = c.codigo.charAt(0);
      if (grupo === "1") {
        totalActivos += c.saldo;
        filas.push({ categoria: "Activo", codigo: c.codigo, cuenta: c.nombre, valor: c.saldo });
      } else if (grupo === "2") {
        totalPasivos += c.saldo;
        filas.push({ categoria: "Pasivo", codigo: c.codigo, cuenta: c.nombre, valor: c.saldo });
      } else if (grupo === "3") {
        totalPatrimonio += c.saldo;
        filas.push({ categoria: "Patrimonio", codigo: c.codigo, cuenta: c.nombre, valor: c.saldo });
      } else if (grupo === "4") {
        totalIngresos += c.saldo;
      } else if (grupo === "5" || grupo === "6" || grupo === "7") {
        totalEgresos += c.saldo;
      }
    }); // fin de cuentas.forEach

    const resultadoEjercicio = totalIngresos - totalEgresos;
    const patrimonioTotal = totalPatrimonio + resultadoEjercicio;
    const diferencia = totalActivos - (totalPasivos + patrimonioTotal);

    actualizarKpisEstado(
      "Total activos",
      totalActivos,
      "Total pasivos",
      totalPasivos,
      "Patrimonio + resultado",
      patrimonioTotal,
      Math.abs(diferencia) < 0.01 ? "Ecuación cuadrada" : `Diferencia: ${formatearValorEstado(diferencia)}`
    );

    thead.innerHTML = `
      <tr>
        <th>Grupo</th>
        <th>Código</th>
        <th>Cuenta</th>
        <th>Saldo</th>
      </tr>
    `;

    const filasRender = filas.concat([
      {
        categoria: "Resultado",
        codigo: "3605",
        cuenta: "Resultado neto del ejercicio",
        valor: resultadoEjercicio
      }
    ]);

    tbody.innerHTML = filasRender
      .map(function (f) {
        return `
          <tr>
            <td>${escaparTexto(f.categoria)}</td>
            <td>${escaparTexto(f.codigo)}</td>
            <td>${escaparTexto(f.cuenta)}</td>
            <td>${formatearValorEstado(f.valor)}</td>
          </tr>
        `;
      })
      .join("");
  } // fin de renderizarSituacionFinanciera

  function renderizarEstadoResultados(cuentas) {
    const thead = document.getElementById("encabezadoTablaEstado");
    const tbody = document.getElementById("cuerpoTablaEstado");
    const titulo = document.getElementById("tituloEstadoActivo");
    const subtitulo = document.getElementById("subtituloEstadoActivo");
    if (!thead || !tbody) return;

    if (titulo) titulo.textContent = "Estado de resultados";
    if (subtitulo) subtitulo.textContent = "INGRESOS, COSTOS, GASTOS Y UTILIDAD";

    let totalIngresos = 0;
    let totalEgresos = 0;
    const filas = [];

    cuentas.forEach(function (c) {
      const grupo = c.codigo.charAt(0);
      if (grupo === "4") {
        totalIngresos += c.saldo;
        filas.push({ categoria: "Ingreso", codigo: c.codigo, cuenta: c.nombre, valor: c.saldo });
      } else if (grupo === "5" || grupo === "6" || grupo === "7") {
        totalEgresos += c.saldo;
        filas.push({ categoria: "Costo / Gasto", codigo: c.codigo, cuenta: c.nombre, valor: c.saldo });
      }
    }); // fin de cuentas.forEach

    const utilidadNeta = totalIngresos - totalEgresos;

    actualizarKpisEstado(
      "Total ingresos",
      totalIngresos,
      "Total costos y gastos",
      totalEgresos,
      "Resultado neto",
      utilidadNeta,
      utilidadNeta >= 0 ? "Utilidad neta" : "Pérdida neta"
    );

    thead.innerHTML = `
      <tr>
        <th>Clasificación</th>
        <th>Código</th>
        <th>Cuenta</th>
        <th>Valor</th>
      </tr>
    `;

    if (filas.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="4">No hay cuentas de ingresos, costos o gastos registradas en este contexto.</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filas
      .map(function (f) {
        return `
          <tr>
            <td>${escaparTexto(f.categoria)}</td>
            <td>${escaparTexto(f.codigo)}</td>
            <td>${escaparTexto(f.cuenta)}</td>
            <td>${formatearValorEstado(f.valor)}</td>
          </tr>
        `;
      })
      .join("");
  } // fin de renderizarEstadoResultados

  function renderizarFlujosEfectivo(cuentas) {
    const thead = document.getElementById("encabezadoTablaEstado");
    const tbody = document.getElementById("cuerpoTablaEstado");
    const titulo = document.getElementById("tituloEstadoActivo");
    const subtitulo = document.getElementById("subtituloEstadoActivo");
    if (!thead || !tbody) return;

    if (titulo) titulo.textContent = "Flujos de efectivo";
    if (subtitulo) subtitulo.textContent = "ENTRADAS, SALIDAS Y SALDO DISPONIBLE";

    let entradas = 0;
    let salidas = 0;
    const filas = [];

    cuentas.forEach(function (c) {
      if (c.codigo.startsWith("11")) {
        entradas += c.debito;
        salidas += c.credito;
        filas.push({
          codigo: c.codigo,
          cuenta: c.nombre,
          entradas: c.debito,
          salidas: c.credito,
          neto: c.debito - c.credito
        });
      }
    }); // fin de cuentas.forEach

    const flujoNeto = entradas - salidas;

    actualizarKpisEstado(
      "Entradas de efectivo",
      entradas,
      "Salidas de efectivo",
      salidas,
      "Flujo neto disponible",
      flujoNeto,
      `${filas.length} ${filas.length === 1 ? "cuenta" : "cuentas"} de efectivo`
    );

    thead.innerHTML = `
      <tr>
        <th>Código</th>
        <th>Cuenta de efectivo</th>
        <th>Entradas</th>
        <th>Salidas</th>
        <th>Neto</th>
      </tr>
    `;

    if (filas.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5">No hay movimientos registrados en cuentas de efectivo (grupo 11).</td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = filas
      .map(function (f) {
        return `
          <tr>
            <td>${escaparTexto(f.codigo)}</td>
            <td>${escaparTexto(f.cuenta)}</td>
            <td>${formatearValorEstado(f.entradas)}</td>
            <td>${formatearValorEstado(f.salidas)}</td>
            <td>${formatearValorEstado(f.neto)}</td>
          </tr>
        `;
      })
      .join("");
  } // fin de renderizarFlujosEfectivo

  function cambiarEstadoActivo(nuevoEstado) {
    if (nuevoEstado === "situacion" || nuevoEstado === "resultados" || nuevoEstado === "flujos") {
      estadoActivo = nuevoEstado;
      const sel = document.getElementById("selectorTipoEstado");
      if (sel) sel.value = nuevoEstado;
      renderizarEstadosFinancieros();
    }
  } // fin de cambiarEstadoActivo

  function renderizarEstadosFinancieros() {
    asegurarInterfazEstados();
    const cuentas = obtenerSaldosContables();

    if (estadoActivo === "resultados") {
      renderizarEstadoResultados(cuentas);
    } else if (estadoActivo === "flujos") {
      renderizarFlujosEfectivo(cuentas);
    } else {
      renderizarSituacionFinanciera(cuentas);
    }
  } // fin de renderizarEstadosFinancieros



  function enlazarTarjetasEstados() {
    const vistaEstados = document.getElementById("vista-estados");
    if (!vistaEstados) return;

    const tarjetas = vistaEstados.querySelectorAll(".modulo-card");
    const estados = ["situacion", "resultados", "flujos"];

    tarjetas.forEach(function (tarjeta, idx) {
      if (tarjeta.dataset.estadoEnlazado === "1") return;
      tarjeta.dataset.estadoEnlazado = "1";
      tarjeta.addEventListener("click", function () {
        cambiarEstadoActivo(estados[idx] || "situacion");
        const panel = document.getElementById(ID_CONTENEDOR_ESTADOS);
        if (panel) {
          panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }); // fin de tarjetas.forEach
  } // fin de enlazarTarjetasEstados

    

  function cargarDatosEjemploEstado() {
    const clave = obtenerClaveContexto();
    const mapaMov = leerJsonSeguro(CLAVE_MOVIMIENTOS, {});
    const mapaComp = leerJsonSeguro(CLAVE_COMPROBANTES, {});

    mapaMov[clave] = [
      {
        id: "ej_mov_1",
        fecha: "2026-12-01",
        medioPago: "Caja",
        concepto: "Venta mostrador ejemplo",
        tipo: "ingreso",
        monto: 1200000
      },
      {
        id: "ej_mov_2",
        fecha: "2026-12-03",
        medioPago: "Caja",
        concepto: "Pago servicios / insumos ejemplo",
        tipo: "egreso",
        monto: 450000
      }
    ];

    mapaComp[clave] = [
      {
        id: "ej_cmp_1",
        fecha: "2026-12-05",
        numero: "RC-001",
        tipo: "ingreso",
        cuentaPago: "1110",
        cuentaCodigo: "4135",
        concepto: "Recaudo cliente ejemplo",
        monto: 800000
      }
    ];

    localStorage.setItem(CLAVE_MOVIMIENTOS, JSON.stringify(mapaMov));
    localStorage.setItem(CLAVE_COMPROBANTES, JSON.stringify(mapaComp));
    renderizarEstadosFinancieros();
  } // fin de cargarDatosEjemploEstado

  


  function enlazarEventosEstados() {
    asegurarInterfazEstados();
    enlazarTarjetasEstados();

    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");
    const selectorEstado = document.getElementById("selectorTipoEstado");
    const btnActualizar = document.getElementById("btnRefrescarEstados");

    if (selectorPais) {
      selectorPais.addEventListener("change", renderizarEstadosFinancieros);
    }
    if (selectorEmpresa) {
      selectorEmpresa.addEventListener("change", renderizarEstadosFinancieros);
    }
    if (selectorEstado) {
      selectorEstado.addEventListener("change", function () {
        cambiarEstadoActivo(selectorEstado.value);
      });
    }
    if (btnActualizar) {
      btnActualizar.addEventListener("click", renderizarEstadosFinancieros);
    }

        const btnEjemplo = document.getElementById("btnCargarEjemploEstados");
    if (btnEjemplo && typeof cargarDatosEjemploEstado === "function") {
      btnEjemplo.addEventListener("click", cargarDatosEjemploEstado);
    }


    document.addEventListener("DOMContentLoaded", function () {
      asegurarInterfazEstados();
      enlazarTarjetasEstados();
      renderizarEstadosFinancieros();
    });

    renderizarEstadosFinancieros();
  } // fin de enlazarEventosEstados

  window.renderizarEstadosFinancieros = renderizarEstadosFinancieros;
  window.cambiarEstadoActivo = cambiarEstadoActivo;
  enlazarEventosEstados();
})(); // fin del módulo contador_estados
