
// ----------------------------------------------------------
// 7. CONSTRUCCIÓN DEL CUESTIONARIO - COSTA RICA
// ----------------------------------------------------------

function crearCuestionarioCostaRica() {
  return `
    <div id="cuestionarioCostaRica" hidden>

      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
          <h3>Cuestionario de elegibilidad - Costa Rica</h3>
        </div>
        <span class="estado-modulo">Evaluación preliminar</span>
      </div>

      <p>
        Responde con la información de la entidad y sus estados financieros
        en colones costarricenses (CRC). Esta guía permite identificar
        preliminarmente el marco contable aplicable, considerando la
        naturaleza jurídica, actividad económica y regulación vigente
        en Costa Rica.
      </p>

      <h4>A. Condiciones de interés público y regulación especial</h4>

      <div class="filtro-campo">
        <label for="crEntidadPublica">
          ¿La entidad tiene valores inscritos o realiza oferta pública
          de valores en el mercado costarricense o internacional?
        </label>
        <select id="crEntidadPublica" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Considera las entidades sujetas a regulación del mercado de valores
          y disposiciones de SUGEVAL.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="crInteresPublico">
          ¿La entidad está sometida a supervisión financiera o regulatoria
          especial (SUGEF, SUGEVAL, SUPEN o SUGESE)?
        </label>
        <select id="crInteresPublico" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Incluye entidades financieras, aseguradoras, fondos de pensiones
          y otras entidades supervisadas.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="crSectorPublico">
          ¿La entidad pertenece al sector público costarricense?
        </label>
        <select id="crSectorPublico" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Considera instituciones públicas, municipalidades,
          entidades estatales y demás organismos del sector público.
        </small>
      </div>

      <p><strong>Dimensión de la entidad</strong></p>

      <div class="filtro-campo">
        <label for="crEmpleados">
          Promedio de empleados del período anterior
        </label>
        <input
          type="number"
          id="crEmpleados"
          data-cr
          min="0"
          step="1"
          placeholder="Ejemplo: 40"
        >
        <small>
          Registra el promedio de trabajadores del último período contable.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="crActivosCRC">
          Activos totales (CRC)
        </label>
        <input
          type="number"
          id="crActivosCRC"
          data-cr
          min="0"
          step="0.01"
          placeholder="Ejemplo: 150000000"
        >
        <small>
          Indica el total de activos en colones costarricenses (CRC).
        </small>
      </div>

      <p><strong>Vínculos y operaciones internacionales / de grupo</strong></p>

      <div class="filtro-campo">
        <label for="crVinculoMatriz">
          ¿Es subsidiaria, controlada, matriz o sucursal de una entidad
          que aplica NIIF completas?
        </label>
        <select id="crVinculoMatriz" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="crVinculoGrupo">
          ¿Forma parte de un grupo económico nacional o internacional
          con políticas contables corporativas unificadas?
        </label>
        <select id="crVinculoGrupo" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="crAsociadaExterna">
          ¿Tiene control, control conjunto o influencia significativa
          sobre otras entidades sujetas a reporte financiero?
        </label>
        <select id="crAsociadaExterna" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="crImportaciones">
          ¿Las importaciones o compras en el exterior representan
          más del 50 % del total de compras?
        </label>
        <select id="crImportaciones" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="crExportaciones">
          ¿Las exportaciones o ventas al exterior representan
          más del 50 % del total de ingresos?
        </label>
        <select id="crExportaciones" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <h4>B. Condiciones de complejidad contable y operativa</h4>

      <div class="filtro-campo">
        <label for="crInversiones">
          ¿La entidad posee inversiones en sociedades controladas,
          negocios conjuntos o asociadas?
        </label>
        <select id="crInversiones" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="crEstadosConsolidados">
          ¿Debe preparar o integrar estados financieros consolidados?
        </label>
        <select id="crEstadosConsolidados" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="crPagosAcciones">
          ¿Realiza operaciones de pagos basados en acciones
          o instrumentos de participación?
        </label>
        <select id="crPagosAcciones" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="crBeneficiosDefinidos">
          ¿Mantiene planes de beneficios definidos para sus empleados?
        </label>
        <select id="crBeneficiosDefinidos" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="crCooperativa">
          ¿Es una cooperativa, asociación solidarista,
          fundación o entidad sin fines de lucro?
        </label>
        <select id="crCooperativa" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Estas entidades pueden estar sujetas a disposiciones
          particulares según su naturaleza y regulación.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="crSector">
          Sector económico principal
        </label>
        <select id="crSector" data-cr>
          <option value="">Seleccionar sector</option>
          <option value="manufactura">Industria / Manufactura</option>
          <option value="servicios">Servicios</option>
          <option value="comercio">Comercio</option>
          <option value="agricultura">Agricultura / Ganadería</option>
          <option value="financiero">Financiero / Asegurador</option>
          <option value="publico">Administración pública</option>
          <option value="otros">Otros sectores</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="crIngresosCRC">
          Ingresos / ventas anuales ordinarias (CRC)
        </label>
        <input
          type="number"
          id="crIngresosCRC"
          data-cr
          min="0"
          step="0.01"
          placeholder="Ejemplo: 50000000"
        >
        <small>
          Ingresa los ingresos anuales en colones costarricenses (CRC).
        </small>
      </div>

      <div class="filtro-campo">
        <label for="crEmpresaNueva">
          ¿Es una entidad nueva con menos de tres años de operación?
        </label>
        <select id="crEmpresaNueva" data-cr>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          La antigüedad permite contextualizar la evaluación,
          pero no determina por sí sola el marco contable aplicable.
        </small>
      </div>

      <div
        id="resultadoElegibilidadCR"
        class="revision-lista"
        aria-live="polite"
        style="margin-top:18px;"
      >
        <p>
          Completa las preguntas para obtener una clasificación preliminar.
        </p>
      </div>

      <div class="filtro-campo" style="margin-top:18px;">
        <label for="selectorMarcoContableCR">
          MARCO CONTABLE PROPUESTO
        </label>
        <select id="selectorMarcoContableCR">
          <option value="">Completa primero el cuestionario</option>
        </select>
      </div>

      <div id="opcionMarcoAmplioVoluntarioCR" hidden>
        <label>
          <input
            type="checkbox"
            id="crSolicitaMarcoAmplioVoluntario"
          >
          La entidad desea evaluar voluntariamente la adopción de
          NIIF completas, considerando sus requisitos de aplicación,
          continuidad y revelación de información.
        </label>
      </div>

      <div
        class="filtro-campo"
        id="contenedorMarcoLocalCR"
        hidden
      >
        <label for="detalleMarcoLocalCR">
          IDENTIFICACIÓN DE NORMA / ORGANISMO DE CONTROL
        </label>
        <input
          type="text"
          id="detalleMarcoLocalCR"
          maxlength="200"
          placeholder="Indicar acuerdo, resolución, norma u organismo aplicable"
        >
        <small>
          Ejemplos: Colegio de Contadores Públicos,
          CONASSIF, SUGEF, SUGEVAL, SUPEN, SUGESE
          o Contabilidad Nacional.
        </small>
      </div>

      <p id="descripcionMarcoCR" aria-live="polite">
        Completa el cuestionario para conocer los marcos disponibles.
      </p>

      <div class="revision-lista">
        <div>
          <span class="revision-punto pendiente"></span>
          <span>Validación documental y normativa</span>
          <strong id="estadoValidacionMarcoCR">Pendiente</strong>
        </div>
      </div>

      <div style="margin-top:18px;">
        <button
          type="button"
          class="btn-principal"
          id="btnGuardarMarcoContableCR"
        >
          Guardar configuración
        </button>
      </div>

      <p
        id="mensajeMarcoContableCR"
        role="status"
        aria-live="polite"
      ></p>

      <small>
        Resultado orientativo. La clasificación definitiva requiere
        comprobar la naturaleza jurídica de la entidad, su actividad,
        las disposiciones del Colegio de Contadores Públicos de Costa Rica,
        los organismos supervisores y la normativa vigente aplicable.
      </small>

    </div>
  `;
}


// ==========================================================
// 8. MATRIZ DE ELEGIBILIDAD CONTABLE - COSTA RICA
// ==========================================================

(function () {
  "use strict";

  const CLAVE_ALMACEN = "edgar_configuracion_contable_v1";

  const MARCOS_CR = {
    MARCO_AMPLIO: {
      codigo: "CR_NIIF_COMPLETAS",
      nombre: "Marco Amplio / NIIF Completas"
    },
    MARCO_PYME: {
      codigo: "CR_NIIF_PYMES",
      nombre: "Marco para PYMES / NIIF para las PYMES"
    },
    MARCO_PUBLICO: {
      codigo: "CR_SECTOR_PUBLICO",
      nombre: "Marco del Sector Público / Normativa Aplicable"
    },
    MARCO_REGULADO: {
      codigo: "CR_MARCO_REGULADO",
      nombre: "Marco de Entidad Regulada / Normativa Especial"
    }
  };

  const CAMPOS_OBLIGATORIOS = [
    "crEntidadPublica",
    "crInteresPublico",
    "crSectorPublico",
    "crEmpleados",
    "crActivosCRC",
    "crVinculoMatriz",
    "crVinculoGrupo",
    "crAsociadaExterna",
    "crImportaciones",
    "crExportaciones",
    "crInversiones",
    "crEstadosConsolidados",
    "crPagosAcciones",
    "crBeneficiosDefinidos",
    "crCooperativa",
    "crSector",
    "crIngresosCRC",
    "crEmpresaNueva"
  ];

  let resultadoActual = null;

  // ----------------------------------------------------------
  // 8.1. CONTEXTO DE EMPRESA
  // ----------------------------------------------------------

  function obtenerContextoCostaRica() {
    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    return {
      pais: "CR",
      empresa: selectorEmpresa
        ? selectorEmpresa.value
        : "demo"
    };
  }

  function obtenerClaveCostaRica(empresa) {
    return "CR_" + empresa;
  }

  // ----------------------------------------------------------
  // 8.2. ALMACENAMIENTO
  // ----------------------------------------------------------

  function leerConfiguracionesCostaRica() {
    try {
      const datos = localStorage.getItem(CLAVE_ALMACEN);
      return datos ? JSON.parse(datos) : {};
    } catch (error) {
      console.error(
        "EDGAR Costa Rica: error leyendo configuraciones.",
        error
      );
      return {};
    }
  }

  function guardarConfiguracionesCostaRica(datos) {
    try {
      localStorage.setItem(
        CLAVE_ALMACEN,
        JSON.stringify(datos)
      );
      return true;
    } catch (error) {
      console.error(
        "EDGAR Costa Rica: error guardando configuraciones.",
        error
      );
      return false;
    }
  }

  // ----------------------------------------------------------
  // 8.3. CAPTURA DE RESPUESTAS
  // ----------------------------------------------------------

  function obtenerRespuestasCostaRica() {
    const respuestas = {};

    CAMPOS_OBLIGATORIOS.forEach(function (id) {
      const campo = document.getElementById(id);

      respuestas[id] = campo
        ? campo.value.trim()
        : "";
    });

    const voluntario =
      document.getElementById(
        "crSolicitaMarcoAmplioVoluntario"
      );

    respuestas.crSolicitaMarcoAmplioVoluntario =
      voluntario ? voluntario.checked : false;

    const detalle =
      document.getElementById("detalleMarcoLocalCR");

    respuestas.detalleMarcoLocalCR =
      detalle ? detalle.value.trim() : "";

    return respuestas;
  }

  // ----------------------------------------------------------
  // 8.4. VALIDACIÓN DE RESPUESTAS
  // ----------------------------------------------------------

  function validarRespuestasCostaRica(respuestas) {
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
  // 8.5. EVALUACIÓN DE LA MATRIZ
  // ----------------------------------------------------------

  function evaluarMatrizCostaRica() {
    const respuestas = obtenerRespuestasCostaRica();

    const validacion =
      validarRespuestasCostaRica(respuestas);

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
      Number(respuestas.crEmpleados);

    const activos =
      Number(respuestas.crActivosCRC);

    const ingresos =
      Number(respuestas.crIngresosCRC);

    const dimensionEntidad = {
      empleados: empleados,
      activosCRC: activos,
      ingresosCRC: ingresos
    };

    const vinculosExternos =
      si("crVinculoMatriz") ||
      si("crVinculoGrupo") ||
      si("crAsociadaExterna") ||
      si("crImportaciones") ||
      si("crExportaciones");

    const entidadPublica =
      si("crSectorPublico");

    const entidadInteresPublico =
      si("crInteresPublico");

    const sectorFinanciero =
      respuestas.crSector === "financiero";

    const cumpleMarcoAmplio =
      si("crEntidadPublica") ||
      entidadInteresPublico ||
      (
        vinculosExternos &&
        (empleados > 200 || activos > 0)
      );

    const sinRestriccionesSimplificado =
      !si("crInversiones") &&
      !si("crEstadosConsolidados") &&
      !si("crPagosAcciones") &&
      !si("crBeneficiosDefinidos") &&
      !si("crCooperativa");

    const entidadNueva =
      si("crEmpresaNueva");

    let grupo = "MARCO_PYME";
    let explicacion = "";

    const observaciones = [];

    if (entidadPublica) {
      grupo = "MARCO_PUBLICO";

      explicacion =
        "La entidad declara pertenecer al sector público. " +
        "Debe verificarse el marco contable gubernamental " +
        "y las disposiciones emitidas por las autoridades competentes.";

    } else if (sectorFinanciero) {
      grupo = "MARCO_REGULADO";

      explicacion =
        "La actividad declarada corresponde al sector financiero. " +
        "Es necesario verificar las disposiciones del regulador " +
        "y los requerimientos contables específicos aplicables.";

    } else if (cumpleMarcoAmplio) {
      grupo = "MARCO_AMPLIO";

      explicacion =
        "Las respuestas indican características que pueden requerir " +
        "un marco contable amplio, como NIIF completas, " +
        "sujeto a las disposiciones profesionales y regulatorias aplicables.";

    } else {
      grupo = "MARCO_PYME";

      explicacion =
        "Con las respuestas registradas, la entidad se orienta " +
        "preliminarmente hacia el marco de NIIF para las PYMES, " +
        "sujeto a la evaluación de los requisitos de elegibilidad.";
    }

    if (!sinRestriccionesSimplificado) {
      observaciones.push(
        "Existen operaciones o estructuras especiales, como inversiones, " +
        "consolidación, pagos basados en acciones o beneficios definidos, " +
        "que requieren una revisión contable específica."
      );
    }

    if (vinculosExternos) {
      observaciones.push(
        "La entidad declara vínculos empresariales o comerciales externos. " +
        "Conviene revisar sus efectos sobre la información financiera."
      );
    }

    if (entidadNueva) {
      observaciones.push(
        "La condición de empresa nueva debe verificarse documentalmente."
      );
    }

    if (entidadInteresPublico) {
      observaciones.push(
        "Debe verificarse si la entidad está sujeta a requisitos " +
        "específicos por su condición de interés público."
      );
    }

    if (si("crCooperativa")) {
      observaciones.push(
        "La condición de cooperativa requiere revisar " +
        "las disposiciones especiales que puedan resultar aplicables."
      );
    }

    const disponibles = [
      MARCOS_CR[grupo].codigo
    ];

    if (
      grupo === "MARCO_PYME"
    ) {
      disponibles.push(
        MARCOS_CR.MARCO_AMPLIO.codigo
      );
    }

    if (
      grupo !== "MARCO_AMPLIO" &&
      grupo !== "MARCO_PUBLICO" &&
      grupo !== "MARCO_REGULADO" &&
      respuestas.crSolicitaMarcoAmplioVoluntario
    ) {
      disponibles.push(
        MARCOS_CR.MARCO_AMPLIO.codigo
      );
    }

    return {
      completo: true,
      grupo: grupo,
      nombreGrupo: MARCOS_CR[grupo].nombre,
      explicacion: explicacion,
      disponibles: disponibles,
      observaciones: observaciones,
      dimensionEntidad: dimensionEntidad,
      vinculosExternos: vinculosExternos
    };
  }

  // ----------------------------------------------------------
  // 8.6. ACTUALIZAR RESULTADO EN PANTALLA
  // ----------------------------------------------------------

  function mostrarResultadoCostaRica(resultado) {
    const contenedor =
      document.getElementById("resultadoElegibilidadCR");

    const selector =
      document.getElementById("selectorMarcoContableCR");

    const descripcion =
      document.getElementById("descripcionMarcoCR");

    const opcionVoluntaria =
      document.getElementById(
        "opcionMarcoAmplioVoluntarioCR"
      );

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

    html +=
      "<p>" + resultado.explicacion + "</p>";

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
        const marco = Object.values(MARCOS_CR).find(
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
        resultado.grupo !== "MARCO_PYME";
    }

    if (descripcion) {
      descripcion.textContent =
        "Selecciona el marco contable que corresponda. " +
        "La selección requiere validación documental y legal.";
    }
  }

  // ----------------------------------------------------------
  // 8.7. EVALUAR CUESTIONARIO
  // ----------------------------------------------------------

  function evaluarCostaRica() {
    resultadoActual = evaluarMatrizCostaRica();
    mostrarResultadoCostaRica(resultadoActual);
    return resultadoActual;
  }

  // ----------------------------------------------------------
  // 8.8. GUARDAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function guardarSeleccionCostaRica() {
    const mensaje =
      document.getElementById("mensajeMarcoContableCR");

    const resultado = evaluarCostaRica();

    if (!resultado.completo) {
      if (mensaje) {
        mensaje.textContent =
          "Completa las preguntas obligatorias antes de guardar.";
      }
      return;
    }

    const selector =
      document.getElementById("selectorMarcoContableCR");

    const marco = selector ? selector.value : "";

    if (!marco || !resultado.disponibles.includes(marco)) {
      if (mensaje) {
        mensaje.textContent =
          "Selecciona un marco contable disponible.";
      }
      return;
    }

    const contexto = obtenerContextoCostaRica();
    const configuraciones = leerConfiguracionesCostaRica();

    const clave =
      obtenerClaveCostaRica(contexto.empresa);

    const marcoEncontrado =
      Object.values(MARCOS_CR).find(function (item) {
        return item.codigo === marco;
      });

    const detalle =
      document.getElementById("detalleMarcoLocalCR");

    const configuracion = {
      empresa: contexto.empresa,
      pais: "CR",
      marcoContable: marco,
      nombreMarco: marcoEncontrado
        ? marcoEncontrado.nombre
        : "",
      cuestionarioCostaRica: obtenerRespuestasCostaRica(),
      resultadoElegibilidad: resultado,
      detalleMarcoLocal: detalle
        ? detalle.value.trim()
        : "",
      validacionLegal: false,
      estado: "pendiente_validacion",
      actualizadoEn: new Date().toISOString()
    };

    configuraciones[clave] = configuracion;

    if (!guardarConfiguracionesCostaRica(configuraciones)) {
      if (mensaje) {
        mensaje.textContent =
          "No fue posible guardar la configuración en este navegador.";
      }
      return;
    }

    const estado =
      document.getElementById("estadoValidacionMarcoCR");

    if (estado) {
      estado.textContent = "Pendiente";
    }

    if (mensaje) {
      mensaje.textContent =
        "Cuestionario y configuración de Costa Rica guardados correctamente. " +
        "La clasificación sigue pendiente de validación documental y legal.";
    }

    console.log(
      "EDGAR Costa Rica: configuración preliminar guardada.",
      configuracion
    );
  }

  // ----------------------------------------------------------
  // 8.9. RECUPERAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function cargarRespuestasCostaRica(configuracion) {
    const respuestas =
      configuracion && configuracion.cuestionarioCostaRica
        ? configuracion.cuestionarioCostaRica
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

  function cargarConfiguracionCostaRica() {
    const contexto = obtenerContextoCostaRica();
    const configuraciones = leerConfiguracionesCostaRica();

    const clave =
      obtenerClaveCostaRica(contexto.empresa);

    const configuracion = configuraciones[clave];

    const mensaje =
      document.getElementById("mensajeMarcoContableCR");

    if (mensaje) {
      mensaje.textContent = "";
    }

    if (configuracion) {
      cargarRespuestasCostaRica(configuracion);
    }

    const resultado = evaluarCostaRica();

    if (
      configuracion &&
      configuracion.marcoContable &&
      resultado.disponibles.includes(configuracion.marcoContable)
    ) {
      const selector =
        document.getElementById("selectorMarcoContableCR");

      if (selector) {
        selector.value = configuracion.marcoContable;
      }
    }
  }

  // ----------------------------------------------------------
  // 8.10. EVENTOS DEL CUESTIONARIO
  // ----------------------------------------------------------

  function conectarEventosCostaRica() {
    document
      .querySelectorAll("#cuestionarioCostaRica [data-cr]")
      .forEach(function (campo) {
        campo.addEventListener("change", evaluarCostaRica);
        campo.addEventListener("input", evaluarCostaRica);
      });

    const boton =
      document.getElementById("btnGuardarMarcoContableCR");

    if (boton) {
      boton.addEventListener(
        "click",
        guardarSeleccionCostaRica
      );
    }

    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    if (selectorEmpresa) {
      selectorEmpresa.addEventListener(
        "change",
        cargarConfiguracionCostaRica
      );
    }
  }

  // ----------------------------------------------------------
  // 8.11. MONTAR CUESTIONARIO EN EL CONTENEDOR
  // ----------------------------------------------------------

  function montar(contenedor) {
    const destino =
      typeof contenedor === "string"
        ? document.getElementById(contenedor)
        : contenedor;

    if (!destino) {
      console.error(
        "EDGAR Costa Rica: no se encontró el contenedor."
      );
      return false;
    }

    if (!document.getElementById("cuestionarioCostaRica")) {
      if (typeof crearCuestionarioCostaRica !== "function") {
        console.error(
          "EDGAR Costa Rica: no se encontró el constructor HTML."
        );
        return false;
      }

      destino.insertAdjacentHTML(
        "beforeend",
        crearCuestionarioCostaRica()
      );
    }

    const cuestionario =
      document.getElementById("cuestionarioCostaRica");

    if (cuestionario) {
      cuestionario.hidden = false;
    }

    conectarEventosCostaRica();
    cargarConfiguracionCostaRica();

    return true;
  }

  // ----------------------------------------------------------
  // 8.12. MOSTRAR Y OCULTAR
  // ----------------------------------------------------------

  function mostrar() {
    const cuestionario =
      document.getElementById("cuestionarioCostaRica");

    if (cuestionario) {
      cuestionario.hidden = false;
      cargarConfiguracionCostaRica();
    }
  }

  function ocultar() {
    const cuestionario =
      document.getElementById("cuestionarioCostaRica");

    if (cuestionario) {
      cuestionario.hidden = true;
    }
  }

  // ----------------------------------------------------------
  // 8.13. API PÚBLICA DEL MÓDULO
  // ----------------------------------------------------------

  window.EdgarContadorCostaRica = Object.freeze({
    montar: montar,
    mostrar: mostrar,
    ocultar: ocultar,
    evaluar: evaluarCostaRica,
    guardar: guardarSeleccionCostaRica,
    cargar: cargarConfiguracionCostaRica,
    obtenerRespuestas: obtenerRespuestasCostaRica,
    obtenerMarcos: function () {
      return Object.values(MARCOS_CR);
    }
  });

})();






