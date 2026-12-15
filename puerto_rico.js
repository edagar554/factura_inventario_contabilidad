// ----------------------------------------------------------
// 6. CONSTRUCCIÓN DEL CUESTIONARIO - PUERTO RICO
// ----------------------------------------------------------

function crearCuestionarioPuertoRico() {
  return `
    <div id="cuestionarioPuertoRico" hidden>

      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
          <h3>Cuestionario de elegibilidad - Puerto Rico</h3>
        </div>
        <span class="estado-modulo">Evaluación preliminar</span>
      </div>

      <p>
        Responde con la información de la entidad y sus estados financieros en
        dólares estadounidenses (USD). Esta herramienta ofrece una orientación
        práctica y clara para cualquier nivel de experiencia, sujeta a
        confirmación normativa y documental en Puerto Rico.
      </p>

      <h4>A. Condiciones de alcance mayor / interés público</h4>

      <div class="filtro-campo">
        <label for="prValoresPublicos">
          ¿La entidad emite o cotiza valores en mercados públicos o está sujeta a supervisión bursátil/regulador equivalente?
        </label>
        <select id="prValoresPublicos" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Útil para identificar entidades con mayor exigencia de reporte público.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="prInteresPublico">
          ¿La entidad es de interés público o regulada por supervisión especial (por ejemplo, sector financiero o asegurador)?
        </label>
        <select id="prInteresPublico" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <p><strong>Dimensión de la entidad</strong></p>

      <div class="filtro-campo">
        <label for="prEmpleados">
          Promedio de empleados del período anterior
        </label>
        <input
          type="number"
          id="prEmpleados"
          data-pr
          min="0"
          step="1"
          placeholder="Ejemplo: 25"
        >
        <small>
          Registra el promedio de personal del último período evaluado.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="prActivosUSD">
          Activos totales (USD)
        </label>
        <input
          type="number"
          id="prActivosUSD"
          data-pr
          min="0"
          step="0.01"
          placeholder="Ejemplo: 1500000"
        >
        <small>
          Indica el total de activos en dólares (USD) según los registros contables.
        </small>
      </div>

      <p><strong>Vínculos y operaciones externas</strong></p>

      <div class="filtro-campo">
        <label for="prVinculoExterno">
          ¿Es subsidiaria, matriz o sucursal vinculada a una entidad matriz o grupo que reporta bajo marco completo (por ejemplo, US GAAP pleno o NIIF plenas)?
        </label>
        <select id="prVinculoExterno" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="prVinculoLocalGrupo">
          ¿Forma parte de un grupo en Puerto Rico o EE. UU. obligado a aplicar un marco contable completo?
        </label>
        <select id="prVinculoLocalGrupo" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="prAsociadaExterna">
          ¿Tiene relación de matriz, asociada o negocio conjunto con entidades externas que aplican marco completo?
        </label>
        <select id="prAsociadaExterna" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="prImportaciones">
          ¿Las compras o importaciones desde fuera de Puerto Rico representan más del 50 % del total de compras?
        </label>
        <select id="prImportaciones" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="prExportaciones">
          ¿Las ventas o despachos hacia fuera de Puerto Rico representan más del 50 % del total de ingresos/ventas?
        </label>
        <select id="prExportaciones" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <h4>B. Condiciones de escala reducida / simplicidad operativa</h4>

      <div class="filtro-campo">
        <label for="prInversiones">
          ¿La entidad posee inversiones en subsidiarias, negocios conjuntos o asociadas?
        </label>
        <select id="prInversiones" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="prEstadosConsolidados">
          ¿Debe preparar o integrar estados financieros consolidados o combinados?
        </label>
        <select id="prEstadosConsolidados" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="prPagosAcciones">
          ¿Realiza operaciones de compensación o pagos basados en acciones o participaciones?
        </label>
        <select id="prPagosAcciones" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="prBeneficiosDefinidos">
          ¿Mantiene planes de beneficios posempleo o retiro de beneficios definidos?
        </label>
        <select id="prBeneficiosDefinidos" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="prCooperativa">
          ¿Es una cooperativa de ahorro y crédito o entidad financiera cooperativa?
        </label>
        <select id="prCooperativa" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="prSector">
          Sector económico principal
        </label>
        <select id="prSector" data-pr>
          <option value="">Seleccionar sector</option>
          <option value="manufactura">Manufactura</option>
          <option value="servicios">Servicios</option>
          <option value="comercio">Comercio</option>
          <option value="otros">Otros sectores</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="prIngresosUSD">
          Ingresos brutos / ordinarios anuales (USD)
        </label>
        <input
          type="number"
          id="prIngresosUSD"
          data-pr
          min="0"
          step="0.01"
          placeholder="Ejemplo: 500000"
        >
        <small>
          Ingresa los ingresos anuales en USD para contrastar el tamaño operativo de la entidad.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="prEmpresaNueva">
          ¿Es una entidad nueva con menos de tres años de operación?
        </label>
        <select id="prEmpresaNueva" data-pr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Activa una nota de revisión inicial; no define por sí sola el marco final.
        </small>
      </div>

      <div id="resultadoElegibilidadPR"
           class="revision-lista"
           aria-live="polite"
           style="margin-top:18px;">
        <p>
          Completa las preguntas para obtener una clasificación preliminar.
        </p>
      </div>

      <div class="filtro-campo" style="margin-top:18px;">
        <label for="selectorMarcoContablePR">
          MARCO CONTABLE PROPUESTO
        </label>
        <select id="selectorMarcoContablePR">
          <option value="">Completa primero el cuestionario</option>
        </select>
      </div>

      <div id="opcionMarcoAmplioVoluntarioPR" hidden>
        <label>
          <input type="checkbox" id="prSolicitaMarcoAmplioVoluntario">
          La entidad desea evaluar la adopción voluntaria del marco amplio /
          US GAAP pleno, asumiendo sus requisitos, políticas y continuidad.
        </label>
      </div>

      <div class="filtro-campo" id="contenedorMarcoLocalPR" hidden>
        <label for="detalleMarcoLocalPR">
          IDENTIFICACIÓN DEL MARCO O BASE LOCAL
        </label>
        <input
          type="text"
          id="detalleMarcoLocalPR"
          maxlength="150"
          placeholder="Indicar base contable, estatuto o nota aplicable en PR"
        >
      </div>

      <p id="descripcionMarcoPR" aria-live="polite">
        Completa el cuestionario para conocer los marcos disponibles.
      </p>

      <div class="revision-lista">
        <div>
          <span class="revision-punto pendiente"></span>
          <span>Validación documental y legal</span>
          <strong id="estadoValidacionMarcoPR">Pendiente</strong>
        </div>
      </div>

      <div style="margin-top:18px;">
        <button
          type="button"
          class="btn-principal"
          id="btnGuardarMarcoContablePR"
        >
          Guardar configuración
        </button>
      </div>

      <p id="mensajeMarcoContablePR" role="status" aria-live="polite"></p>

      <small>
        Resultado orientativo. La clasificación definitiva requiere verificar
        documentos, contratos, políticas internas y disposiciones aplicables en Puerto Rico.
      </small>

    </div>
  `;
}

// ==========================================================
// 7. MATRIZ DE ELEGIBILIDAD CONTABLE - PUERTO RICO
// ==========================================================

(function () {
  "use strict";

  const CLAVE_ALMACEN = "edgar_configuracion_contable_v1";

  const MARCOS_PR = {
    MARCO_AMPLIO: {
      codigo: "PR_MARCO_AMPLIO",
      nombre: "Marco Amplio / US GAAP Pleno"
    },
    MARCO_PYME: {
      codigo: "PR_MARCO_PYME",
      nombre: "Marco Privado / PYMES y Bases Alternativas Aceptadas"
    },
    MARCO_SIMPLIFICADO: {
      codigo: "PR_MARCO_SIMPLIFICADO",
      nombre: "Marco Simplificado para Pequeña Entidad"
    }
  };

  const CAMPOS_OBLIGATORIOS = [
    "prValoresPublicos",
    "prInteresPublico",
    "prEmpleados",
    "prActivosUSD",
    "prVinculoExterno",
    "prVinculoLocalGrupo",
    "prAsociadaExterna",
    "prImportaciones",
    "prExportaciones",
    "prInversiones",
    "prEstadosConsolidados",
    "prPagosAcciones",
    "prBeneficiosDefinidos",
    "prCooperativa",
    "prSector",
    "prIngresosUSD",
    "prEmpresaNueva"
  ];

  let resultadoActual = null;

  // ----------------------------------------------------------
  // 7.1. CONTEXTO DE EMPRESA
  // ----------------------------------------------------------

  function obtenerContextoPuertoRico() {
    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    return {
      pais: "PR",
      empresa: selectorEmpresa
        ? selectorEmpresa.value
        : "demo"
    };
  }

  function obtenerClavePuertoRico(empresa) {
    return "PR_" + empresa;
  }

  // ----------------------------------------------------------
  // 7.2. ALMACENAMIENTO
  // ----------------------------------------------------------

  function leerConfiguracionesPuertoRico() {
    try {
      const datos = localStorage.getItem(CLAVE_ALMACEN);
      return datos ? JSON.parse(datos) : {};
    } catch (error) {
      console.error(
        "EDGAR Puerto Rico: error leyendo configuraciones.",
        error
      );
      return {};
    }
  }

  function guardarConfiguracionesPuertoRico(datos) {
    try {
      localStorage.setItem(
        CLAVE_ALMACEN,
        JSON.stringify(datos)
      );
      return true;
    } catch (error) {
      console.error(
        "EDGAR Puerto Rico: error guardando configuraciones.",
        error
      );
      return false;
    }
  }

  // ----------------------------------------------------------
  // 7.3. CAPTURA DE RESPUESTAS
  // ----------------------------------------------------------

  function obtenerRespuestasPuertoRico() {
    const respuestas = {};

    CAMPOS_OBLIGATORIOS.forEach(function (id) {
      const campo = document.getElementById(id);

      respuestas[id] = campo
        ? campo.value.trim()
        : "";
    });

    const voluntario =
      document.getElementById("prSolicitaMarcoAmplioVoluntario");

    respuestas.prSolicitaMarcoAmplioVoluntario =
      voluntario ? voluntario.checked : false;

    const detalle =
      document.getElementById("detalleMarcoLocalPR");

    respuestas.detalleMarcoLocalPR =
      detalle ? detalle.value.trim() : "";

    return respuestas;
  }

  // ----------------------------------------------------------
  // 7.4. VALIDACIÓN DE RESPUESTAS
  // ----------------------------------------------------------

  function validarRespuestasPuertoRico(respuestas) {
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
  // 7.5. REFERENCIA DE ESCALA SIMPLIFICADA POR SECTOR (USD)
  // ----------------------------------------------------------

  function obtenerLimiteSimplificadoUSD(sector) {
    const limites = {
      manufactura: 1500000,
      servicios: 1500000,
      comercio: 2000000,
      otros: 1500000
    };

    return limites[sector] || null;
  }

  // ----------------------------------------------------------
  // 7.6. EVALUACIÓN DE LA MATRIZ
  // ----------------------------------------------------------

  function evaluarMatrizPuertoRico() {
    const respuestas = obtenerRespuestasPuertoRico();

    const validacion =
      validarRespuestasPuertoRico(respuestas);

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

    const empleados =
      Number(respuestas.prEmpleados);

    const activos =
      Number(respuestas.prActivosUSD);

    const ingresos =
      Number(respuestas.prIngresosUSD);

    const dimensionEntidad =
      empleados > 150 || activos > 10000000;

    const vinculosExternos =
      si("prVinculoExterno") ||
      si("prVinculoLocalGrupo") ||
      si("prAsociadaExterna") ||
      si("prImportaciones") ||
      si("prExportaciones");

    const cumpleMarcoAmplio =
      si("prValoresPublicos") ||
      si("prInteresPublico") ||
      (
        dimensionEntidad &&
        vinculosExternos
      );

    const limiteSimplificado =
      obtenerLimiteSimplificadoUSD(respuestas.prSector);

    const sinRestriccionesSimplificado =
      !si("prInversiones") &&
      !si("prEstadosConsolidados") &&
      !si("prPagosAcciones") &&
      !si("prBeneficiosDefinidos") &&
      !si("prCooperativa");

    const cumpleIngresosSimplificado =
      limiteSimplificado !== null &&
      ingresos <= limiteSimplificado;

    const entidadNueva =
      si("prEmpresaNueva");

    let grupo = "MARCO_PYME";
    let explicacion = "";
    const observaciones = [];

    if (cumpleMarcoAmplio) {
      grupo = "MARCO_AMPLIO";

      explicacion =
        "Las respuestas apuntan a un marco contable amplio. " +
        "Conviene confirmar requisitos de reporte, auditoría y políticas del grupo.";

    } else if (entidadNueva) {
      grupo = "MARCO_SIMPLIFICADO";

      explicacion =
        "La entidad indica menos de tres años de operación. " +
        "Se sugiere una base simplificada inicial, sujeta a revisión de su estructura y metas de reporte.";

      observaciones.push(
        "Verifica la fecha de constitución, requerimientos de bancos o acreedores " +
        "y el tratamiento fiscal aplicable en Puerto Rico."
      );

    } else if (
      sinRestriccionesSimplificado &&
      cumpleIngresosSimplificado
    ) {
      grupo = "MARCO_SIMPLIFICADO";

      explicacion =
        "Las respuestas son compatibles preliminarmente con un marco simplificado " +
        "según el nivel de ingresos y la simplicidad operativa de la entidad.";

    } else {
      grupo = "MARCO_PYME";

      explicacion =
        "Con las respuestas registradas, la entidad se orienta preliminarmente " +
        "hacia un marco privado / PYME o base alternativa aceptada.";
    }

    if (!sinRestriccionesSimplificado) {
      observaciones.push(
        "Existen operaciones o estructuras (como consolidación, inversiones o planes especiales) " +
        "que limitan un enfoque puramente simplificado."
      );
    }

    if (!cumpleIngresosSimplificado) {
      observaciones.push(
        "Los ingresos registrados superan el parámetro de referencia simplificado " +
        "o requieren revisión sectorial."
      );
    }

    if (respuestas.prEmpresaNueva === "si") {
      observaciones.push(
        "La condición de entidad nueva debe revisarse documentalmente."
      );
    }

    const disponibles = [MARCOS_PR[grupo].codigo];

    if (grupo === "MARCO_SIMPLIFICADO") {
      disponibles.push(MARCOS_PR.MARCO_PYME.codigo);
    }

    if (
      grupo !== "MARCO_AMPLIO" &&
      respuestas.prSolicitaMarcoAmplioVoluntario
    ) {
      disponibles.push(MARCOS_PR.MARCO_AMPLIO.codigo);
    }

    return {
      completo: true,
      grupo: grupo,
      nombreGrupo: MARCOS_PR[grupo].nombre,
      explicacion: explicacion,
      disponibles: disponibles,
      observaciones: observaciones,
      dimensionEntidad: dimensionEntidad,
      vinculosExternos: vinculosExternos,
      limiteSimplificadoUSD: limiteSimplificado
    };
  }

  // ----------------------------------------------------------
  // 7.7. ACTUALIZAR RESULTADO EN PANTALLA
  // ----------------------------------------------------------

  function mostrarResultadoPuertoRico(resultado) {
    const contenedor =
      document.getElementById("resultadoElegibilidadPR");

    const selector =
      document.getElementById("selectorMarcoContablePR");

    const descripcion =
      document.getElementById("descripcionMarcoPR");

    const opcionVoluntaria =
      document.getElementById("opcionMarcoAmplioVoluntarioPR");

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
        const marco = Object.values(MARCOS_PR).find(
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
        resultado.grupo === "MARCO_AMPLIO";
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

  function evaluarPuertoRico() {
    resultadoActual = evaluarMatrizPuertoRico();
    mostrarResultadoPuertoRico(resultadoActual);
    return resultadoActual;
  }

  // ----------------------------------------------------------
  // 7.9. GUARDAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function guardarSeleccionPuertoRico() {
    const mensaje =
      document.getElementById("mensajeMarcoContablePR");

    const resultado = evaluarPuertoRico();

    if (!resultado.completo) {
      if (mensaje) {
        mensaje.textContent =
          "Completa las preguntas obligatorias antes de guardar.";
      }
      return;
    }

    const selector =
      document.getElementById("selectorMarcoContablePR");

    const marco = selector ? selector.value : "";

    if (!marco || !resultado.disponibles.includes(marco)) {
      if (mensaje) {
        mensaje.textContent =
          "Selecciona un marco contable disponible.";
      }
      return;
    }

    const contexto = obtenerContextoPuertoRico();
    const configuraciones = leerConfiguracionesPuertoRico();

    const clave = obtenerClavePuertoRico(contexto.empresa);

    const marcoEncontrado =
      Object.values(MARCOS_PR).find(function (item) {
        return item.codigo === marco;
      });

    const detalle =
      document.getElementById("detalleMarcoLocalPR");

    const configuracion = {
      empresa: contexto.empresa,
      pais: "PR",
      marcoContable: marco,
      nombreMarco: marcoEncontrado
        ? marcoEncontrado.nombre
        : "",
      cuestionarioPuertoRico: obtenerRespuestasPuertoRico(),
      resultadoElegibilidad: resultado,
      detalleMarcoLocal: detalle
        ? detalle.value.trim()
        : "",
      validacionLegal: false,
      estado: "pendiente_validacion",
      actualizadoEn: new Date().toISOString()
    };

    configuraciones[clave] = configuracion;

    if (!guardarConfiguracionesPuertoRico(configuraciones)) {
      if (mensaje) {
        mensaje.textContent =
          "No fue posible guardar la configuración en este navegador.";
      }
      return;
    }

    const estado =
      document.getElementById("estadoValidacionMarcoPR");

    if (estado) {
      estado.textContent = "Pendiente";
    }

    if (mensaje) {
      mensaje.textContent =
        "Cuestionario y configuración de Puerto Rico guardados correctamente. " +
        "La clasificación sigue pendiente de validación documental y legal.";
    }

    console.log(
      "EDGAR Puerto Rico: configuración preliminar guardada.",
      configuracion
    );
  }

  // ----------------------------------------------------------
  // 7.10. RECUPERAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function cargarRespuestasPuertoRico(configuracion) {
    const respuestas =
      configuracion && configuracion.cuestionarioPuertoRico
        ? configuracion.cuestionarioPuertoRico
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

  function cargarConfiguracionPuertoRico() {
    const contexto = obtenerContextoPuertoRico();
    const configuraciones = leerConfiguracionesPuertoRico();

    const clave = obtenerClavePuertoRico(contexto.empresa);
    const configuracion = configuraciones[clave];

    const mensaje =
      document.getElementById("mensajeMarcoContablePR");

    if (mensaje) mensaje.textContent = "";

    if (configuracion) {
      cargarRespuestasPuertoRico(configuracion);
    }

    const resultado = evaluarPuertoRico();

    if (
      configuracion &&
      configuracion.marcoContable &&
      resultado.disponibles.includes(configuracion.marcoContable)
    ) {
      const selector =
        document.getElementById("selectorMarcoContablePR");

      if (selector) {
        selector.value = configuracion.marcoContable;
      }
    }
  }

  // ----------------------------------------------------------
  // 7.11. EVENTOS DEL CUESTIONARIO
  // ----------------------------------------------------------

  function conectarEventosPuertoRico() {
    document
      .querySelectorAll("#cuestionarioPuertoRico [data-pr]")
      .forEach(function (campo) {
        campo.addEventListener("change", evaluarPuertoRico);
        campo.addEventListener("input", evaluarPuertoRico);
      });

    const boton =
      document.getElementById("btnGuardarMarcoContablePR");

    if (boton) {
      boton.addEventListener(
        "click",
        guardarSeleccionPuertoRico
      );
    }

    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    if (selectorEmpresa) {
      selectorEmpresa.addEventListener(
        "change",
        cargarConfiguracionPuertoRico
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
        "EDGAR Puerto Rico: no se encontró el contenedor."
      );
      return false;
    }

    if (!document.getElementById("cuestionarioPuertoRico")) {
      destino.insertAdjacentHTML(
        "beforeend",
        crearCuestionarioPuertoRico()
      );
    }

    const cuestionario =
      document.getElementById("cuestionarioPuertoRico");

    if (cuestionario) {
      cuestionario.hidden = false;
    }

    conectarEventosPuertoRico();
    cargarConfiguracionPuertoRico();

    return true;
  }

  // ----------------------------------------------------------
  // 7.13. MOSTRAR Y OCULTAR
  // ----------------------------------------------------------

  function mostrar() {
    const cuestionario =
      document.getElementById("cuestionarioPuertoRico");

    if (cuestionario) {
      cuestionario.hidden = false;
      cargarConfiguracionPuertoRico();
    }
  }

  function ocultar() {
    const cuestionario =
      document.getElementById("cuestionarioPuertoRico");

    if (cuestionario) {
      cuestionario.hidden = true;
    }
  }

  // ----------------------------------------------------------
  // 7.14. API PÚBLICA DEL MÓDULO
  // ----------------------------------------------------------

  window.EdgarContadorPuertoRico = Object.freeze({
    montar: montar,
    mostrar: mostrar,
    ocultar: ocultar,
    evaluar: evaluarPuertoRico,
    guardar: guardarSeleccionPuertoRico,
    cargar: cargarConfiguracionPuertoRico,
    obtenerRespuestas: obtenerRespuestasPuertoRico,
    obtenerMarcos: function () {
      return Object.values(MARCOS_PR);
    }
  });

})();