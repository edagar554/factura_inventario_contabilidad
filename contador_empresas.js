/* ============================================================
   EDGAR SAAS - MÓDULO EMPRESAS Y CLIENTES
   Archivo: contador_empresas.js
   Nota: No modifica contador.js ni contador_internacional.js.
   ============================================================ */

(function () {
  "use strict";

  const CLAVE_CARTERA = "edgar_empresas_cartera_v1";

  const empresasIniciales = [
    {
      id: "demo",
      nombre: "Empresa demostrativa",
      nit: "000.000.000-0",
      pais: "CO",
      actividad: "Comercio y servicios generales",
      estado: "Activa"
    }
  ];

  function leerEmpresas() {
    try {
      const raw = localStorage.getItem(CLAVE_CARTERA);
      if (!raw) return empresasIniciales.slice();
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0
        ? parsed
        : empresasIniciales.slice();
    } catch (error) {
      console.error("Empresas: error al leer cartera local.", error);
      return empresasIniciales.slice();
    }
  } // fin de leerEmpresas

  function guardarEmpresas(lista) {
    try {
      localStorage.setItem(CLAVE_CARTERA, JSON.stringify(lista));
      return true;
    } catch (error) {
      console.error("Empresas: error al guardar cartera local.", error);
      return false;
    }
  } // fin de guardarEmpresas

  function sincronizarSelectorEmpresa(lista, idSeleccionado) {
    const selector = document.getElementById("selectorEmpresa");
    if (!selector) return;

    selector.innerHTML = "";
    lista.forEach(function (emp) {
      const opcion = document.createElement("option");
      opcion.value = emp.id;
      opcion.textContent = emp.nombre;
      selector.appendChild(opcion);
    });

    if (idSeleccionado) {
      selector.value = idSeleccionado;
    }
  } // fin de sincronizarSelectorEmpresa

  function aplicarEmpresaActiva(empresaObj) {
    if (!empresaObj) return;

    const h2Nombre = document.getElementById("nombreEmpresa");
    const spanNit = document.getElementById("nitEmpresa");
    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");

    if (h2Nombre) h2Nombre.textContent = empresaObj.nombre;
    if (spanNit) spanNit.textContent = "NIT / ID: " + empresaObj.nit;

    if (selectorPais && empresaObj.pais) {
      selectorPais.value = empresaObj.pais;
      selectorPais.dispatchEvent(new Event("change", { bubbles: true }));
    }

    if (selectorEmpresa) {
      selectorEmpresa.value = empresaObj.id;
      selectorEmpresa.dispatchEvent(new Event("change", { bubbles: true }));
    }
  } // fin de aplicarEmpresaActiva

  function renderizarVistaEmpresas() {
    const seccion = document.getElementById("vista-empresas");
    if (!seccion) return;

    const lista = leerEmpresas();
    const selectorActual = document.getElementById("selectorEmpresa");
    sincronizarSelectorEmpresa(lista, selectorActual ? selectorActual.value : "demo");

    let panelDinamico = document.getElementById("panelCarteraEmpresas");
    if (!panelDinamico) {
      panelDinamico = document.createElement("article");
      panelDinamico.id = "panelCarteraEmpresas";
      panelDinamico.className = "panel-card";
      seccion.appendChild(panelDinamico);
    }

    panelDinamico.innerHTML = `
      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">CARTERA REGISTRADA</span>
          <h3>Empresas y clientes (${lista.length})</h3>
        </div>
      </div>
      <div class="filtro-campo">
        <label for="empNombre">Nombre o razón social</label>
        <input type="text" id="empNombre" placeholder="Ej. Comercializadora Andina S.A.S.">
      </div>
      <div class="filtro-campo">
        <label for="empNit">NIT / Identificación fiscal</label>
        <input type="text" id="empNit" placeholder="Ej. 900.123.456-7">
      </div>
      <div class="filtro-campo">
        <label for="empActividad">Actividad económica / giro</label>
        <input type="text" id="empActividad" placeholder="Ej. Reciclaje, abarrotes, ropa...">
      </div>
      <button type="button" class="btn-principal" id="btnAgregarEmpresa">
        Guardar empresa
      </button>
      <div class="contador-tabla-wrap">
        <table>
          <thead>
            <tr>
              <th>Empresa</th>
              <th>NIT / ID</th>
              <th>País</th>
              <th>Actividad</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody id="cuerpoTablaEmpresas"></tbody>
        </table>
      </div>
    `;

    const tbody = document.getElementById("cuerpoTablaEmpresas");
    if (tbody) {
      tbody.innerHTML = "";
      lista.forEach(function (emp) {
        const tr = document.createElement("tr");

        const tdNombre = document.createElement("td");
        tdNombre.textContent = emp.nombre;

        const tdNit = document.createElement("td");
        tdNit.textContent = emp.nit;

        const tdPais = document.createElement("td");
        tdPais.textContent = emp.pais || "CO";

        const tdAct = document.createElement("td");
        tdAct.textContent = emp.actividad || "-";

        const tdAccion = document.createElement("td");
        const btnActivar = document.createElement("button");
        btnActivar.type = "button";
        btnActivar.className = "btn-secundario";
        btnActivar.textContent = "Activar";
        btnActivar.addEventListener("click", function () {
          aplicarEmpresaActiva(emp);
        });
        tdAccion.appendChild(btnActivar);

        tr.append(tdNombre, tdNit, tdPais, tdAct, tdAccion);
        tbody.appendChild(tr);
      });
    }

    const btnAgregar = document.getElementById("btnAgregarEmpresa");
    if (btnAgregar) {
      btnAgregar.addEventListener("click", function () {
        const inputNombre = document.getElementById("empNombre");
        const inputNit = document.getElementById("empNit");
        const inputAct = document.getElementById("empActividad");
        const selectorPais = document.getElementById("selectorPais");

        const nombre = inputNombre ? inputNombre.value.trim() : "";
        const nit = inputNit ? inputNit.value.trim() : "";
        const actividad = inputAct ? inputAct.value.trim() : "";
        const pais = selectorPais ? selectorPais.value : "CO";

        if (!nombre || !nit) return;

        const nuevaLista = leerEmpresas();
        const nuevaEmpresa = {
          id: "emp_" + Date.now(),
          nombre: nombre,
          nit: nit,
          pais: pais,
          actividad: actividad || "General",
          estado: "Activa"
        };

        nuevaLista.push(nuevaEmpresa);
        guardarEmpresas(nuevaLista);
        renderizarVistaEmpresas();
        aplicarEmpresaActiva(nuevaEmpresa);
      });
    }
  } // fin de renderizarVistaEmpresas

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderizarVistaEmpresas);
  } else {
    renderizarVistaEmpresas();
  }

  window.EdgarEmpresas = Object.freeze({
    listar: leerEmpresas,
    activar: aplicarEmpresaActiva,
    refrescar: renderizarVistaEmpresas
  });
})(); // fin de funcion anonima contador_empresas