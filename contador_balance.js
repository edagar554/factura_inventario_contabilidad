/* ============================================================
   EDGAR SAAS - MÓDULO BALANCE DE PRUEBA
   Archivo: contador_balance.js
   Nota: No modifica archivos existentes ni usa estilos inline.
   ============================================================ */

(function () {
  "use strict";

  const CLAVE_PUC = "edgar_puc_v1";
  const CLAVE_COMPROBANTES = "edgar_comprobantes_v1";
  const CLAVE_MOVIMIENTOS = "edgar_movimientos_manuales_v1";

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
      console.error("Balance de prueba: error leyendo " + clave, error);
      return fallback;
    }
  } // fin de leerJsonSeguro

  function formatearValorBalance(monto) {
    const numero = Number(monto) || 0;
    if (
      typeof formatoMoneda !== "undefined" &&
      formatoMoneda &&
      typeof formatoMoneda.format === "function"
    ) {
      return formatoMoneda.format(numero);
    }
    return numero.toLocaleString("es-CO");
  } // fin de formatearValorBalance

      const CLAVE_ASIENTOS = "edgar_asientos_v1";

  function construirFilasBalance() {
    const clave = obtenerClaveContexto();
    const mapaPuc = leerJsonSeguro(CLAVE_PUC, {});
    const mapaAsientos = leerJsonSeguro(CLAVE_ASIENTOS, {});
    const mapaComp = leerJsonSeguro(CLAVE_COMPROBANTES, {});
    const mapaMov = leerJsonSeguro(CLAVE_MOVIMIENTOS, {});

    const cuentas = Array.isArray(mapaPuc[clave]) && mapaPuc[clave].length > 0
      ? mapaPuc[clave]
      : [
          { codigo: "1105", nombre: "Caja", naturaleza: "Débito" },
          { codigo: "4135", nombre: "Ingresos operacionales", naturaleza: "Crédito" },
          { codigo: "5105", nombre: "Gastos y egresos operativos", naturaleza: "Débito" }
        ];

    const saldosPorCuenta = {};
    cuentas.forEach(function (cta) {
      const cod = String(cta.codigo || "0000");
      saldosPorCuenta[cod] = {
        codigo: cod,
        cuenta: cta.nombre || "Cuenta contable",
        naturaleza: cta.naturaleza || "Débito",
        debito: Number(cta.saldoInicialDebito) || 0,
        credito: Number(cta.saldoInicialCredito) || 0
      };
    }); // fin de cuentas.forEach

    function asegurarCuenta(codigo, nombreFallback, naturalezaFallback) {
      const cod = String(codigo);
      if (!saldosPorCuenta[cod]) {
        saldosPorCuenta[cod] = {
          codigo: cod,
          cuenta: nombreFallback || "Cuenta " + cod,
          naturaleza: naturalezaFallback || "Débito",
          debito: 0,
          credito: 0
        };
      }
      return saldosPorCuenta[cod];
    } // fin de asegurarCuenta

    const asientos = Array.isArray(mapaAsientos[clave]) ? mapaAsientos[clave] : [];
    asientos.forEach(function (asiento) {
      if (asiento.estado && asiento.estado !== "contabilizado") return;
      const lineas = Array.isArray(asiento.lineas) ? asiento.lineas : [];
      lineas.forEach(function (linea) {
        if (!linea.codigo) return;
        const cta = asegurarCuenta(linea.codigo, linea.nombre, linea.naturaleza);
        cta.debito += Math.abs(Number(linea.debito) || 0);
        cta.credito += Math.abs(Number(linea.credito) || 0);
      }); // fin de lineas.forEach
      }); // fin de asientos.forEach
    

    const comprobantes = Array.isArray(mapaComp[clave]) ? mapaComp[clave] : [];
    comprobantes.forEach(function (comp) {
      if (comp.asientoGenerado) return;
      const monto = Math.abs(Number(comp.monto) || 0);
      const ctaCajaBanco = comp.cuentaPago || "1105";
      const ctaContrapartida =
        comp.cuentaCodigo || (comp.tipo === "egreso" ? "5105" : "4135");

      if (comp.tipo === "ingreso") {
        asegurarCuenta(ctaCajaBanco, "Caja", "Débito").debito += monto;
        asegurarCuenta(ctaContrapartida, "Ingresos operacionales", "Crédito").credito += monto;
      } else if (comp.tipo === "egreso") {
        asegurarCuenta(ctaContrapartida, "Gastos y egresos operativos", "Débito").debito += monto;
        asegurarCuenta(ctaCajaBanco, "Caja", "Débito").credito += monto;
      } else {
        asegurarCuenta(ctaCajaBanco, "Caja", "Débito").debito += monto;
        asegurarCuenta("3115", "Aportes sociales / Ajustes", "Crédito").credito += monto;
      }
    }); // fin de comprobantes.forEach

    const manuales = Array.isArray(mapaMov[clave]) ? mapaMov[clave] : [];
    const ejemplos = Array.isArray(window.movimientosEjemplo)
      ? window.movimientosEjemplo
      : [];

    manuales.concat(ejemplos).forEach(function (mov) {
      const monto = Math.abs(Number(mov.monto) || 0);
      if (mov.tipo === "egreso") {
        asegurarCuenta("5105", "Gastos y egresos operativos", "Débito").debito += monto;
        asegurarCuenta("1105", "Caja", "Débito").credito += monto;
      } else {
        asegurarCuenta("1105", "Caja", "Débito").debito += monto;
        asegurarCuenta("4135", "Ingresos operacionales", "Crédito").credito += monto;
      }
    }); // fin de manuales.concat(ejemplos).forEach

    return Object.keys(saldosPorCuenta)
      .sort()
      .map(function (cod) {
        const item = saldosPorCuenta[cod];
        const esCredito = String(item.naturaleza).toLowerCase().startsWith("cr");
        const neto = esCredito
          ? item.credito - item.debito
          : item.debito - item.credito;

        return {
          codigo: item.codigo,
          cuenta: item.cuenta,
          naturaleza: item.naturaleza,
          debito: item.debito,
          credito: item.credito,
          saldo: neto
        };
      });
  } // fin de construirFilasBalance


  function renderizarBalancePrueba() {
    const tbody = document.getElementById("cuerpoTablaBalance");
    const totalDebEl = document.getElementById("balanceTotalDebitos");
    const totalCreEl = document.getElementById("balanceTotalCreditos");
    const difEl = document.getElementById("balanceDiferencia");
    const badgeEl = document.getElementById("contadorCuentasBalance");

    if (!tbody) return;

    tbody.innerHTML = "";

    const filas = construirFilasBalance();
    let sumaDebitos = 0;
    let sumaCreditos = 0;

    filas.forEach(function (f) {
      sumaDebitos += f.debito;
      sumaCreditos += f.credito;
    });

    const diferencia = sumaDebitos - sumaCreditos;

    if (totalDebEl) totalDebEl.textContent = formatearValorBalance(sumaDebitos);
    if (totalCreEl) totalCreEl.textContent = formatearValorBalance(sumaCreditos);
    if (difEl) {
      difEl.textContent =
        diferencia === 0
          ? "Cuadrado (0)"
          : formatearValorBalance(diferencia);
    }
    if (badgeEl) {
      badgeEl.textContent = `${filas.length} cuentas`;
    }

    if (filas.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 5;
      td.textContent = "No hay cuentas o saldos para mostrar en este contexto.";
      tr.appendChild(td);
      tbody.appendChild(tr);
      return;
    }

    filas.forEach(function (f) {
      const tr = document.createElement("tr");

      const tdCod = document.createElement("td");
      tdCod.textContent = f.codigo;

      const tdCta = document.createElement("td");
      tdCta.textContent = f.cuenta;

      const tdDeb = document.createElement("td");
      tdDeb.textContent = formatearValorBalance(f.debito);

      const tdCre = document.createElement("td");
      tdCre.textContent = formatearValorBalance(f.credito);

      const tdSaldo = document.createElement("td");
      tdSaldo.textContent = formatearValorBalance(f.saldo);

      tr.append(tdCod, tdCta, tdDeb, tdCre, tdSaldo);
      tbody.appendChild(tr);
    });
  } // fin de renderizarBalancePrueba

  function montarModuloBalance() {
    const seccion = document.getElementById("vista-balance");
    if (!seccion) return;

    let panel = document.getElementById("panelBalancePrueba");
    if (!panel) {
      panel = document.createElement("article");
      panel.id = "panelBalancePrueba";
      panel.className = "panel-card";
      seccion.appendChild(panel);
    }

    panel.innerHTML = `
      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">BALANCE DE COMPROBACIÓN</span>
          <h3>Saldos por cuenta contable</h3>
        </div>
        <span class="estado-modulo" id="contadorCuentasBalance">0 cuentas</span>
      </div>

      <div class="contador-kpis kpis-compactos">
        <article class="kpi-card">
          <span>Total débitos</span>
          <strong id="balanceTotalDebitos">$0</strong>
        </article>
        <article class="kpi-card">
          <span>Total créditos</span>
          <strong id="balanceTotalCreditos">$0</strong>
        </article>
        <article class="kpi-card">
          <span>Diferencia</span>
          <strong id="balanceDiferencia">$0</strong>
        </article>
      </div>

      <div class="contador-tabla-wrap">
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Cuenta</th>
              <th>Débitos</th>
              <th>Créditos</th>
              <th>Saldo neto</th>
            </tr>
          </thead>
          <tbody id="cuerpoTablaBalance"></tbody>
        </table>
      </div>
    `;

    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");

    if (selectorPais) {
      selectorPais.addEventListener("change", renderizarBalancePrueba);
    }
    if (selectorEmpresa) {
      selectorEmpresa.addEventListener("change", renderizarBalancePrueba);
    }

    renderizarBalancePrueba();
  } // fin de montarModuloBalance

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montarModuloBalance);
  } else {
    montarModuloBalance();
  }

  window.EdgarBalance = Object.freeze({
    refrescar: renderizarBalancePrueba
  });
})(); // fin de funcion anonima contador_balance