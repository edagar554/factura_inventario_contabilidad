/* ============================================================
   EDGAR SAAS - MÓDULO PLAN ÚNICO DE CUENTAS (PUC)
   Archivo: contador_puc.js
   Nota: No modifica archivos existentes ni usa estilos inline.
   ============================================================ */

(function () {
  "use strict";

  const CLAVE_PUC = "edgar_puc_v1";

  const cuentasBase = [
    { codigo: "1105", nombre: "Caja", naturaleza: "Débito", clase: "Activo" },
    { codigo: "1110", nombre: "Bancos", naturaleza: "Débito", clase: "Activo" },
    { codigo: "1305", nombre: "Clientes", naturaleza: "Débito", clase: "Activo" },
    { codigo: "1435", nombre: "Mercancías no fabricadas por la empresa", naturaleza: "Débito", clase: "Activo" },
    { codigo: "2205", nombre: "Proveedores nacionales", naturaleza: "Crédito", clase: "Pasivo" },
    { codigo: "2408", nombre: "Impuesto sobre las ventas por pagar", naturaleza: "Crédito", clase: "Pasivo" },
    { codigo: "3115", nombre: "Aportes sociales", naturaleza: "Crédito", clase: "Patrimonio" },
    { codigo: "4135", nombre: "Comercio al por mayor y al por menor", naturaleza: "Crédito", clase: "Ingresos" },
    { codigo: "5105", nombre: "Gastos de personal", naturaleza: "Débito", clase: "Gastos" },
    { codigo: "6135", nombre: "Comercio al por mayor y al por menor (Costo)", naturaleza: "Débito", clase: "Costos" }
  ];

  function obtenerClaveContexto() {
    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");
    const pais = selectorPais ? selectorPais.value : "CO";
    const empresa = selectorEmpresa ? selectorEmpresa.value : "demo";
    return `${pais}_${empresa}`;
  } // fin de obtenerClaveContexto

  function leerMapaPuc() {
    try {
      const raw = localStorage.getItem(CLAVE_PUC);
      return raw ? JSON.parse(raw) : {};
    } catch (error) {
      console.error("PUC: error al leer almacenamiento.", error);
      return {};
    }
  } // fin de leerMapaPuc

  function guardarMapaPuc(mapa) {
    try {
      localStorage.setItem(CLAVE_PUC, JSON.stringify(mapa));
      return true;
    } catch (error) {
      console.error("PUC: error al guardar almacenamiento.", error);
      return false;
    }
  } // fin de guardarMapaPuc

  function listarCuentasContexto() {
    const mapa = leerMapaPuc();
    const clave = obtenerClaveContexto();
    if (Array.isArray(mapa[clave]) && mapa[clave].length > 0) {
      return mapa[clave];
    }
    return cuentasBase.map(function (cta, idx) {
      return {
        id: "base_" + idx + "_" + cta.codigo,
        codigo: cta.codigo,
        nombre: cta.nombre,
        naturaleza: cta.naturaleza,
        clase: cta.clase,
        esBase: true
      };
    });
  } // fin de listarCuentasContexto

  function guardarCuentasContexto(lista) {
    const mapa = leerMapaPuc();
    const clave = obtenerClaveContexto();
    mapa[clave] = lista;
    return guardarMapaPuc(mapa);
  } // fin de guardarCuentasContexto

  function renderizarTablaPuc(lista, filtroTexto) {
    const tbody = document.getElementById("cuerpoTablaPuc");
    const contador = document.getElementById("contadorCuentasPuc");
    const termino = (filtroTexto || "").trim().toLowerCase();

    const filtradas = lista.filter(function (cta) {
      if (!termino) return true;
      return (
        String(cta.codigo).toLowerCase().includes(termino) ||
        String(cta.nombre).toLowerCase().includes(termino) ||
        String(cta.clase).toLowerCase().includes(termino)
      );
    });

    if (contador) {
      contador.textContent = `${filtradas.length} cuentas`;
    }

    if (!tbody) return;
    tbody.innerHTML = "";

    if (filtradas.length === 0) {
      const fila = document.createElement("tr");
      const celda = document.createElement("td");
      celda.colSpan = 5;
      celda.textContent = "No hay cuentas que coincidan con el filtro.";
      fila.appendChild(celda);
      tbody.appendChild(fila);
      return;
    }

    filtradas.forEach(function (cta) {
      const fila = document.createElement("tr");

      const tdCodigo = document.createElement("td");
      tdCodigo.textContent = cta.codigo;

      const tdNombre = document.createElement("td");
      tdNombre.textContent = cta.nombre;

      const tdClase = document.createElement("td");
      tdClase.textContent = cta.clase || "-";

      const tdNat = document.createElement("td");
      tdNat.textContent = cta.naturaleza || "Débito";

      const tdAccion = document.createElement("td");
      const btnBorrar = document.createElement("button");
      btnBorrar.type = "button";
      btnBorrar.className = "btn-secundario";
      btnBorrar.textContent = "Quitar";
      btnBorrar.addEventListener("click", function () {
        const actualizada = listarCuentasContexto().filter(function (item) {
          return item.id !== cta.id;
        });
        guardarCuentasContexto(actualizada);
        const inputBuscar = document.getElementById("pucBuscar");
        renderizarTablaPuc(actualizada, inputBuscar ? inputBuscar.value : "");
      });
      tdAccion.appendChild(btnBorrar);

      fila.append(tdCodigo, tdNombre, tdClase, tdNat, tdAccion);
      tbody.appendChild(fila);
    });
  } // fin de renderizarTablaPuc

  function montarModuloPuc() {
    const seccion = document.getElementById("vista-cuentas");
    if (!seccion) return;

    let panel = document.getElementById("panelCatalogoPuc");
    if (!panel) {
      panel = document.createElement("article");
      panel.id = "panelCatalogoPuc";
      panel.className = "panel-card";
      seccion.appendChild(panel);
    }

    panel.innerHTML = `
      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">CATÁLOGO CONTABLE</span>
          <h3>Cuentas del plan contable</h3>
        </div>
        <span class="estado-modulo" id="contadorCuentasPuc">0 cuentas</span>
      </div>

      <div class="filtros-panel">
        <div class="filtro-campo">
          <label for="pucCodigo">Código de cuenta</label>
          <input type="text" id="pucCodigo" placeholder="Ej. 111005">
        </div>

        <div class="filtro-campo">
          <label for="pucNombre">Nombre de la cuenta</label>
          <input type="text" id="pucNombre" placeholder="Ej. Moneda nacional">
        </div>

        <div class="filtro-campo">
          <label for="pucClase">Clase / Grupo</label>
          <select id="pucClase">
            <option value="Activo">Activo</option>
            <option value="Pasivo">Pasivo</option>
            <option value="Patrimonio">Patrimonio</option>
            <option value="Ingresos">Ingresos</option>
            <option value="Gastos">Gastos</option>
            <option value="Costos">Costos</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="pucNaturaleza">Naturaleza</label>
          <select id="pucNaturaleza">
            <option value="Débito">Débito</option>
            <option value="Crédito">Crédito</option>
          </select>
        </div>
      </div>

      <button type="button" class="btn-principal" id="btnGuardarCuentaPuc">
        Agregar cuenta al PUC
      </button>

      <div class="filtro-campo">
        <label for="pucBuscar">Buscar cuenta por código o nombre</label>
        <input type="text" id="pucBuscar" placeholder="Escribe código o nombre...">
      </div>

      <div class="contador-tabla-wrap">
        <table>
          <thead>
            <tr>
              <th>Código</th>
              <th>Nombre de cuenta</th>
              <th>Clase</th>
              <th>Naturaleza</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody id="cuerpoTablaPuc"></tbody>
        </table>
      </div>
    `;

    const btnGuardar = document.getElementById("btnGuardarCuentaPuc");
    if (btnGuardar) {
      btnGuardar.addEventListener("click", function () {
        const codEl = document.getElementById("pucCodigo");
        const nomEl = document.getElementById("pucNombre");
        const claEl = document.getElementById("pucClase");
        const natEl = document.getElementById("pucNaturaleza");

        const codigo = codEl ? codEl.value.trim() : "";
        const nombre = nomEl ? nomEl.value.trim() : "";
        const clase = claEl ? claEl.value : "Activo";
        const naturaleza = natEl ? natEl.value : "Débito";

        if (!codigo || !nombre) return;

        const actual = listarCuentasContexto();
        actual.push({
          id: "cta_" + Date.now(),
          codigo: codigo,
          nombre: nombre,
          clase: clase,
          naturaleza: naturaleza
        });

        guardarCuentasContexto(actual);
        const inputBuscar = document.getElementById("pucBuscar");
        renderizarTablaPuc(actual, inputBuscar ? inputBuscar.value : "");

        if (codEl) codEl.value = "";
        if (nomEl) nomEl.value = "";
      });
    }

    const inputBuscar = document.getElementById("pucBuscar");
    if (inputBuscar) {
      inputBuscar.addEventListener("input", function () {
        renderizarTablaPuc(listarCuentasContexto(), this.value);
      });
    }

    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");

    const refrescar = function () {
      const lista = listarCuentasContexto();
      guardarCuentasContexto(lista);
      renderizarTablaPuc(lista, inputBuscar ? inputBuscar.value : "");
    };

    if (selectorPais) selectorPais.addEventListener("change", refrescar);
    if (selectorEmpresa) selectorEmpresa.addEventListener("change", refrescar);

    refrescar();
  } // fin de montarModuloPuc

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montarModuloPuc);
  } else {
    montarModuloPuc();
  }

  window.EdgarPuc = Object.freeze({
    listar: listarCuentasContexto,
    refrescar: function () {
      const inputBuscar = document.getElementById("pucBuscar");
      renderizarTablaPuc(listarCuentasContexto(), inputBuscar ? inputBuscar.value : "");
    }
  });
})(); // fin de funcion anonima contador_puc