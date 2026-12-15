// ----------------------------------------------------------
  // 6. CONSTRUCCIÓN DEL CUESTIONARIO COLOMBIANO
  // ----------------------------------------------------------

  function crearCuestionarioColombia() {
    return `
      <div id="cuestionarioColombia" hidden>

        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
            <h3>Cuestionario de elegibilidad - Colombia</h3>
          </div>
          <span class="estado-modulo">Evaluación preliminar</span>
        </div>

        <p>
          Responde con información de la empresa y sus estados financieros.
          El resultado será una orientación preliminar conforme al marco
          normativo colombiano.
        </p>

        <h4> A. Condiciones para pertenecer al Grupo 1 </h4>

        <div class="filtro-campo">
          <label for="coRnve">
            ¿La entidad es emisora de valores inscrita en el RNVE?
          </label>
          <select id="coRnve" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coInteresPublico">
            ¿La entidad es una entidad de interés público conforme a la regulación aplicable?
          </label>
          <select id="coInteresPublico" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <p><strong>Dimensión empresarial</strong></p>

        <div class="filtro-campo">
          <label for="coTrabajadores">
            Promedio de trabajadores del año anterior
          </label>
          <input
            type="number"
            id="coTrabajadores"
            data-co
            min="0"
            step="1"
            placeholder="Ejemplo: 25"
          >
          <small>
            Registra el promedio aplicable conforme a la normativa.
          </small>
        </div>

        <div class="filtro-campo">
          <label for="coActivos">
            Activos totales en SMMLV
          </label>
          <input
            type="number"
            id="coActivos"
            data-co
            min="0"
            step="0.01"
            placeholder="Ejemplo: 15000"
          >
          <small>
            Expresa el valor de los activos en salarios mínimos mensuales
            legales vigentes.
          </small>
        </div>

        <p><strong>Vínculos y operaciones internacionales</strong></p>

        <div class="filtro-campo">
          <label for="coVinculoExtranjero">
            ¿Es subordinada o sucursal de una entidad extranjera que aplica NIIF plenas?
          </label>
          <select id="coVinculoExtranjero" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coVinculoColombiano">
            ¿Es subordinada o matriz de una entidad colombiana obligada a aplicar NIIF plenas?
          </label>
          <select id="coVinculoColombiano" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coAsociadaExtranjera">
            ¿Es matriz, asociada o negocio conjunto de una o más entidades extranjeras que aplican NIIF plenas?
          </label>
          <select id="coAsociadaExtranjera" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coImportaciones">
            ¿Las importaciones representan más del 50 % de sus compras?
          </label>
          <select id="coImportaciones" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coExportaciones">
            ¿Las exportaciones representan más del 50 % de sus ventas?
          </label>
          <select id="coExportaciones" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <h4>B. Condiciones para pertenecer al Grupo 3</h4>

        <div class="filtro-campo">
          <label for="coInversiones">
            ¿La entidad tiene inversiones en subsidiarias, negocios conjuntos o asociadas?
          </label>
          <select id="coInversiones" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coEstadosConsolidados">
            ¿Está obligada a presentar estados financieros combinados, consolidados o separados?
          </label>
          <select id="coEstadosConsolidados" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coPagosAcciones">
            ¿Realiza transacciones con pagos basados en acciones?
          </label>
          <select id="coPagosAcciones" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coBeneficiosDefinidos">
            ¿Tiene planes de beneficios posempleo definidos?
          </label>
          <select id="coBeneficiosDefinidos" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coCooperativa">
            ¿Es una cooperativa de ahorro y crédito?
          </label>
          <select id="coCooperativa" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coSector">
            Sector económico principal
          </label>
          <select id="coSector" data-co>
            <option value="">Seleccionar sector</option>
            <option value="manufactura">Manufactura</option>
            <option value="servicios">Servicios</option>
            <option value="comercio">Comercio</option>
            <option value="otros">Otros sectores</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="coIngresosUVT">
            Ingresos ordinarios anuales expresados en UVT
          </label>
          <input
            type="number"
            id="coIngresosUVT"
            data-co
            min="0"
            step="0.01"
            placeholder="Ejemplo: 12000"
          >
          <small>
            Utiliza los ingresos ordinarios del período correspondiente.
            Los límites se expresan en UVT para evitar valores fijos en pesos.
          </small>
        </div>

        <div class="filtro-campo">
          <label for="coEmpresaNueva">
            ¿Es una entidad nueva que lleva menos de tres años de operaciones?
          </label>
          <select id="coEmpresaNueva" data-co>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
          <small>
            Esta respuesta activa una advertencia de revisión especial;
            no determina por sí sola el grupo contable.
          </small>
        </div>

        <div id="resultadoElegibilidadCO"
             class="revision-lista"
             aria-live="polite"
             style="margin-top:18px;">
          <p>
            Completa las preguntas para obtener una clasificación preliminar.
          </p>
        </div>

        <div class="filtro-campo" style="margin-top:18px;">
          <label for="selectorMarcoContable">
            MARCO CONTABLE PROPUESTO
          </label>
          <select id="selectorMarcoContable">
            <option value="">Completa primero el cuestionario</option>
          </select>
        </div>

        <div id="opcionGrupo1Voluntario" hidden>
          <label>
            <input type="checkbox" id="coSolicitaGrupo1Voluntario">
            La entidad desea evaluar la aplicación voluntaria del Grupo 1,
            asumiendo sus requisitos, obligaciones y permanencia normativa.
          </label>
        </div>

        <div class="filtro-campo" id="contenedorMarcoLocal" hidden>
          <label for="detalleMarcoLocal">
            IDENTIFICACIÓN DEL MARCO LOCAL
          </label>
          <input
            type="text"
            id="detalleMarcoLocal"
            maxlength="150"
            placeholder="Indicar norma o marco local aplicable"
          >
        </div>

        <p id="descripcionMarco" aria-live="polite">
          Completa el cuestionario para conocer los marcos disponibles.
        </p>

        <div class="revision-lista">
          <div>
            <span class="revision-punto pendiente"></span>
            <span>Validación documental y legal</span>
            <strong id="estadoValidacionMarco">Pendiente</strong>
          </div>
        </div>

        <div style="margin-top:18px;">
          <button
            type="button"
            class="btn-principal"
            id="btnGuardarMarcoContable"
          >
            Guardar configuración
          </button>
        </div>

        <p id="mensajeMarcoContable" role="status" aria-live="polite"></p>

        <small>
          Resultado orientativo. La clasificación definitiva requiere
          comprobar los documentos, las condiciones particulares de la
          entidad y la regulación vigente.
        </small>

      </div>
    `;
  }


  
// ==========================================================
// 7. MATRIZ DE ELEGIBILIDAD CONTABLE - COLOMBIA
// ==========================================================

(function () {
  "use strict";

  const CLAVE_ALMACEN = "edgar_configuracion_contable_v1";

  const MARCOS_CO = {
    GRUPO1: {
      codigo: "CO_GRUPO1",
      nombre: "Grupo 1 - NIIF plenas"
    },
    GRUPO2: {
      codigo: "CO_GRUPO2",
      nombre: "Grupo 2 - NIIF para las PYMES"
    },
    GRUPO3: {
      codigo: "CO_GRUPO3",
      nombre: "Grupo 3 - Norma para microempresas"
    }
  };

  const CAMPOS_OBLIGATORIOS = [
    "coRnve",
    "coInteresPublico",
    "coTrabajadores",
    "coActivos",
    "coVinculoExtranjero",
    "coVinculoColombiano",
    "coAsociadaExtranjera",
    "coImportaciones",
    "coExportaciones",
    "coInversiones",
    "coEstadosConsolidados",
    "coPagosAcciones",
    "coBeneficiosDefinidos",
    "coCooperativa",
    "coSector",
    "coIngresosUVT",
    "coEmpresaNueva"
  ];

  let resultadoActual = null;

  // ----------------------------------------------------------
  // 7.1. CONTEXTO DE EMPRESA
  // ----------------------------------------------------------

  function obtenerContextoColombia() {
    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    return {
      pais: "CO",
      empresa: selectorEmpresa
        ? selectorEmpresa.value
        : "demo"
    };
  }

  function obtenerClaveColombia(empresa) {
    return "CO_" + empresa;
  }

  // ----------------------------------------------------------
  // 7.2. ALMACENAMIENTO
  // ----------------------------------------------------------

  function leerConfiguracionesColombia() {
    try {
      const datos = localStorage.getItem(CLAVE_ALMACEN);
      return datos ? JSON.parse(datos) : {};
    } catch (error) {
      console.error(
        "EDGAR Colombia: error leyendo configuraciones.",
        error
      );
      return {};
    }
  }

  function guardarConfiguracionesColombia(datos) {
    try {
      localStorage.setItem(
        CLAVE_ALMACEN,
        JSON.stringify(datos)
      );
      return true;
    } catch (error) {
      console.error(
        "EDGAR Colombia: error guardando configuraciones.",
        error
      );
      return false;
    }
  }

  // ----------------------------------------------------------
  // 7.3. CAPTURA DE RESPUESTAS
  // ----------------------------------------------------------

  function obtenerRespuestasColombia() {
    const respuestas = {};

    CAMPOS_OBLIGATORIOS.forEach(function (id) {
      const campo = document.getElementById(id);

      respuestas[id] = campo
        ? campo.value.trim()
        : "";
    });

    const voluntario =
      document.getElementById("coSolicitaGrupo1Voluntario");

    respuestas.coSolicitaGrupo1Voluntario =
      voluntario ? voluntario.checked : false;

    const detalle =
      document.getElementById("detalleMarcoLocal");

    respuestas.detalleMarcoLocal =
      detalle ? detalle.value.trim() : "";

    return respuestas;
  }

  // ----------------------------------------------------------
  // 7.4. VALIDACIÓN DE RESPUESTAS
  // ----------------------------------------------------------

  function validarRespuestasColombia(respuestas) {
    const faltantes = CAMPOS_OBLIGATORIOS.filter(
      function (id) {
        return respuestas[id] === "";
      }
    );

    return {
      completo: faltantes.length === 0,
      faltantes: faltantes
    };
  }

  // ----------------------------------------------------------
  // 7.5. CRITERIOS DE MICROEMPRESA
  // Decreto 1074 de 2015, artículo 2.2.1.13.2.2
  // ----------------------------------------------------------

  function obtenerLimiteMicroempresa(sector) {
    const limites = {
      manufactura: 23563,
      servicios: 32988,
      comercio: 44769,
      otros: 23563
    };

    return limites[sector] || null;
  }

  // ----------------------------------------------------------
  // 7.6. EVALUACIÓN DE LA MATRIZ
  // ----------------------------------------------------------

  function evaluarMatrizColombia() {
    const respuestas = obtenerRespuestasColombia();

    const validacion =
      validarRespuestasColombia(respuestas);

    if (!validacion.completo) {
      return {
        completo: false,
        faltantes: validacion.faltantes,
        grupo: null,
        disponibles: [],
        observaciones: [
          "Completa todas las preguntas obligatorias."
        ]
      };
    }

    const si = function (id) {
      return respuestas[id] === "si";
    };

    const trabajadores =
      Number(respuestas.coTrabajadores);

    const activos =
      Number(respuestas.coActivos);

    const ingresos =
      Number(respuestas.coIngresosUVT);

    const dimensionEmpresarial =
      trabajadores > 200 || activos > 30000;

    const vinculosInternacionales =
      si("coVinculoExtranjero") ||
      si("coVinculoColombiano") ||
      si("coAsociadaExtranjera") ||
      si("coImportaciones") ||
      si("coExportaciones");

    const cumpleGrupo1 =
      si("coRnve") ||
      si("coInteresPublico") ||
      (
        dimensionEmpresarial &&
        vinculosInternacionales
      );

    const limiteMicro =
      obtenerLimiteMicroempresa(respuestas.coSector);

    const sinRestriccionesGrupo3 =
      !si("coInversiones") &&
      !si("coEstadosConsolidados") &&
      !si("coPagosAcciones") &&
      !si("coBeneficiosDefinidos") &&
      !si("coCooperativa");

    const cumpleIngresosMicro =
      limiteMicro !== null &&
      ingresos <= limiteMicro;

    const entidadNueva =
      si("coEmpresaNueva");

    let grupo = "GRUPO2";
    let explicacion = "";
    const observaciones = [];

    if (cumpleGrupo1) {
      grupo = "GRUPO1";

      explicacion =
        "Las respuestas indican condiciones de pertenencia al Grupo 1. " +
        "Se requiere comprobar documentalmente los criterios aplicables.";

    } else if (entidadNueva) {
      grupo = "GRUPO3";

      explicacion =
        "La entidad indica que lleva menos de tres años de operaciones. " +
        "La regulación contempla un tratamiento especial para nuevas entidades " +
        "en el Grupo 3, sujeto a revisión de sus condiciones.";

      observaciones.push(
        "Debe verificarse la fecha de constitución, el período aplicable " +
        "y las condiciones normativas de la entidad."
      );

    } else if (
      sinRestriccionesGrupo3 &&
      cumpleIngresosMicro
    ) {
      grupo = "GRUPO3";

      explicacion =
        "Las respuestas son compatibles preliminarmente con los requisitos " +
        "del Grupo 3 y el límite de ingresos de microempresa.";

    } else {
      grupo = "GRUPO2";

      explicacion =
        "Con las respuestas registradas, la entidad se orienta " +
        "preliminarmente al Grupo 2, al no acreditarse las condiciones " +
        "para los Grupos 1 o 3.";
    }

    if (!sinRestriccionesGrupo3) {
      observaciones.push(
        "Una o más respuestas impiden cumplir las condiciones " +
        "generales del Grupo 3."
      );
    }

    if (!cumpleIngresosMicro) {
      observaciones.push(
        "Los ingresos registrados superan el límite de microempresa " +
        "o requieren verificación sectorial."
      );
    }

    if (respuestas.coEmpresaNueva === "si") {
      observaciones.push(
        "La condición de entidad nueva debe revisarse documentalmente."
      );
    }

    const disponibles = [MARCOS_CO[grupo].codigo];

    if (grupo === "GRUPO3") {
      disponibles.push(MARCOS_CO.GRUPO2.codigo);
    }

    if (
      grupo !== "GRUPO1" &&
      respuestas.coSolicitaGrupo1Voluntario
    ) {
      disponibles.push(MARCOS_CO.GRUPO1.codigo);
    }

    return {
      completo: true,
      grupo: grupo,
      nombreGrupo: MARCOS_CO[grupo].nombre,
      explicacion: explicacion,
      disponibles: disponibles,
      observaciones: observaciones,
      dimensionEmpresarial: dimensionEmpresarial,
      vinculosInternacionales: vinculosInternacionales,
      limiteMicroempresaUVT: limiteMicro
    };
  }

  // ----------------------------------------------------------
  // 7.7. ACTUALIZAR RESULTADO EN PANTALLA
  // ----------------------------------------------------------

  function mostrarResultadoColombia(resultado) {
    const contenedor =
      document.getElementById("resultadoElegibilidadCO");

    const selector =
      document.getElementById("selectorMarcoContable");

    const descripcion =
      document.getElementById("descripcionMarco");

    const opcionVoluntaria =
      document.getElementById("opcionGrupo1Voluntario");

    if (!contenedor) return;

    if (!resultado.completo) {
      contenedor.innerHTML =
        "<p>Completa las preguntas obligatorias para evaluar la entidad.</p>";

      if (selector) {
        selector.innerHTML =
          '<option value="">Completa primero el cuestionario</option>';
      }

      if (descripcion) {
        descripcion.textContent =
          "Faltan respuestas para determinar los marcos disponibles.";
      }

      return;
    }

    let html =
      "<h4>Resultado preliminar: " +
      resultado.nombreGrupo +
      "</h4>";

    html += "<p>" + resultado.explicacion + "</p>";

    if (resultado.observaciones.length) {
      html += "<ul>";

      resultado.observaciones.forEach(function (observacion) {
        html += "<li>" + observacion + "</li>";
      });

      html += "</ul>";
    }

    contenedor.innerHTML = html;

    if (selector) {
      const seleccionAnterior = selector.value;

      selector.innerHTML =
        '<option value="">Seleccionar marco contable</option>';

      resultado.disponibles.forEach(function (codigo) {
        const marco = Object.values(MARCOS_CO).find(
          function (item) {
            return item.codigo === codigo;
          }
        );

        if (marco) {
          const opcion = document.createElement("option");
          opcion.value = marco.codigo;
          opcion.textContent = marco.nombre;
          selector.appendChild(opcion);
        }
      });

      if (
        resultado.disponibles.includes(seleccionAnterior)
      ) {
        selector.value = seleccionAnterior;
      }
    }

    if (opcionVoluntaria) {
      opcionVoluntaria.hidden =
        resultado.grupo === "GRUPO1";
    }

    if (descripcion) {
      descripcion.textContent =
        "Selecciona el marco contable que corresponda. " +
        "La selección requiere validación documental y legal.";
    }
  }

  // ----------------------------------------------------------
  // 7.8. EVALUAR CUESTIONARIO
  // ----------------------------------------------------------

  function evaluarColombia() {
    resultadoActual = evaluarMatrizColombia();
    mostrarResultadoColombia(resultadoActual);
    return resultadoActual;
  }

  // ----------------------------------------------------------
  // 7.9. GUARDAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function guardarSeleccionColombia() {
    const mensaje =
      document.getElementById("mensajeMarcoContable");

    const resultado = evaluarColombia();

    if (!resultado.completo) {
      if (mensaje) {
        mensaje.textContent =
          "Completa las preguntas obligatorias antes de guardar.";
      }
      return;
    }

    const selector =
      document.getElementById("selectorMarcoContable");

    const marco = selector ? selector.value : "";

    if (!marco || !resultado.disponibles.includes(marco)) {
      if (mensaje) {
        mensaje.textContent =
          "Selecciona un marco contable disponible.";
      }
      return;
    }

    const contexto = obtenerContextoColombia();
    const configuraciones = leerConfiguracionesColombia();

    const clave = obtenerClaveColombia(contexto.empresa);

    const marcoEncontrado =
      Object.values(MARCOS_CO).find(function (item) {
        return item.codigo === marco;
      });

    const detalle =
      document.getElementById("detalleMarcoLocal");

    const configuracion = {
      empresa: contexto.empresa,
      pais: "CO",
      marcoContable: marco,
      nombreMarco: marcoEncontrado
        ? marcoEncontrado.nombre
        : "",
      cuestionarioColombia: obtenerRespuestasColombia(),
      resultadoElegibilidad: resultado,
      detalleMarcoLocal: detalle
        ? detalle.value.trim()
        : "",
      validacionLegal: false,
      estado: "pendiente_validacion",
      actualizadoEn: new Date().toISOString()
    };

    configuraciones[clave] = configuracion;

    if (!guardarConfiguracionesColombia(configuraciones)) {
      if (mensaje) {
        mensaje.textContent =
          "No fue posible guardar la configuración en este navegador.";
      }
      return;
    }

    const estado =
      document.getElementById("estadoValidacionMarco");

    if (estado) {
      estado.textContent = "Pendiente";
    }

    if (mensaje) {
      mensaje.textContent =
        "Cuestionario y configuración de Colombia guardados correctamente. " +
        "La clasificación sigue pendiente de validación documental y legal.";
    }

    console.log(
      "EDGAR Colombia: configuración preliminar guardada.",
      configuracion
    );
  }

  // ----------------------------------------------------------
  // 7.10. RECUPERAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function cargarRespuestasColombia(configuracion) {
    const respuestas =
      configuracion && configuracion.cuestionarioColombia
        ? configuracion.cuestionarioColombia
        : {};

    Object.keys(respuestas).forEach(function (id) {
      const campo = document.getElementById(id);

      if (!campo) return;

      if (campo.type === "checkbox") {
        campo.checked = Boolean(respuestas[id]);
      } else {
        campo.value = respuestas[id];
      }
    });
  }

  function cargarConfiguracionColombia() {
    const contexto = obtenerContextoColombia();
    const configuraciones = leerConfiguracionesColombia();

    const clave = obtenerClaveColombia(contexto.empresa);
    const configuracion = configuraciones[clave];

    const mensaje =
      document.getElementById("mensajeMarcoContable");

    if (mensaje) mensaje.textContent = "";

    if (configuracion) {
      cargarRespuestasColombia(configuracion);
    }

    const resultado = evaluarColombia();

    if (
      configuracion &&
      configuracion.marcoContable &&
      resultado.disponibles.includes(configuracion.marcoContable)
    ) {
      const selector =
        document.getElementById("selectorMarcoContable");

      if (selector) {
        selector.value = configuracion.marcoContable;
      }
    }
  }

  // ----------------------------------------------------------
  // 7.11. EVENTOS DEL CUESTIONARIO
  // ----------------------------------------------------------

  function conectarEventosColombia() {
    document
      .querySelectorAll("#cuestionarioColombia [data-co]")
      .forEach(function (campo) {
        campo.addEventListener("change", evaluarColombia);
        campo.addEventListener("input", evaluarColombia);
      });

    const boton =
      document.getElementById("btnGuardarMarcoContable");

    if (boton) {
      boton.addEventListener(
        "click",
        guardarSeleccionColombia
      );
    }

    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    if (selectorEmpresa) {
      selectorEmpresa.addEventListener(
        "change",
        cargarConfiguracionColombia
      );
    }
  }

  // ----------------------------------------------------------
  // 7.12. MONTAR CUESTIONARIO EN EL CONTENEDOR
  // ----------------------------------------------------------

  function montar(contenedor) {
    const destino =
      typeof contenedor === "string"
        ? document.getElementById(contenedor)
        : contenedor;

    if (!destino) {
      console.error(
        "EDGAR Colombia: no se encontró el contenedor."
      );
      return false;
    }

    if (!document.getElementById("cuestionarioColombia")) {
      destino.insertAdjacentHTML(
        "beforeend",
        crearCuestionarioColombia()
      );
    }

    const cuestionario =
      document.getElementById("cuestionarioColombia");

    if (cuestionario) {
      cuestionario.hidden = false;
    }

    conectarEventosColombia();
    cargarConfiguracionColombia();

    return true;
  }

  // ----------------------------------------------------------
  // 7.13. MOSTRAR Y OCULTAR
  // ----------------------------------------------------------

  function mostrar() {
    const cuestionario =
      document.getElementById("cuestionarioColombia");

    if (cuestionario) {
      cuestionario.hidden = false;
      cargarConfiguracionColombia();
    }
  }

  function ocultar() {
    const cuestionario =
      document.getElementById("cuestionarioColombia");

    if (cuestionario) {
      cuestionario.hidden = true;
    }
  }

  // ----------------------------------------------------------
  // 7.14. API PÚBLICA DEL MÓDULO
  // ----------------------------------------------------------

  window.EdgarContadorColombia = Object.freeze({
    montar: montar,
    mostrar: mostrar,
    ocultar: ocultar,
    evaluar: evaluarColombia,
    guardar: guardarSeleccionColombia,
    cargar: cargarConfiguracionColombia,
    obtenerRespuestas: obtenerRespuestasColombia,
    obtenerMarcos: function () {
      return Object.values(MARCOS_CO);
    }
  });

})();
