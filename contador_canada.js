
"use strict";

// ==========================================================
// EDGAR CONTADOR - CANADÁ
// VERSION 1.0.0
// MONEDA: CAD
// ==========================================================


// ----------------------------------------------------------
// 1. CONSTRUCCIÓN DEL CUESTIONARIO - CANADÁ
// ----------------------------------------------------------

function crearCuestionarioCanada() {
  return `
    <div id="cuestionarioCanada" hidden>

      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
          <h3>Cuestionario de elegibilidad - Canadá</h3>
        </div>
        <span class="estado-modulo">Evaluación preliminar</span>
      </div>

      <p>
        Responde con la información de la entidad y sus estados
        financieros en dólares canadienses (CAD). Esta evaluación
        considera los marcos contables reconocidos en Canadá y
        requiere validación normativa y documental.
      </p>

      <h4>A. Naturaleza y responsabilidad de la entidad</h4>

      <div class="filtro-campo">
        <label for="caTipoEntidad">Tipo de entidad</label>
        <select id="caTipoEntidad" data-ca>
          <option value="">Seleccionar tipo</option>
          <option value="privada">Empresa privada</option>
          <option value="publica">Empresa con responsabilidad pública</option>
          <option value="sin_animo">Organización sin ánimo de lucro</option>
          <option value="sector_publico">Entidad del sector público</option>
          <option value="pension">Plan de pensiones</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caMercadoPublico">
          ¿La entidad tiene instrumentos de deuda o patrimonio
          negociados en un mercado público?
        </label>
        <select id="caMercadoPublico" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caProcesoEmision">
          ¿Está en proceso de emitir instrumentos que serán
          negociados en un mercado público?
        </label>
        <select id="caProcesoEmision" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caFiduciaria">
          ¿Mantiene activos en calidad fiduciaria para un amplio
          grupo de terceros como actividad principal?
        </label>
        <select id="caFiduciaria" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Por ejemplo, determinadas entidades financieras,
          aseguradoras y fondos de inversión.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="caRegulada">
          ¿Está sometida a supervisión financiera o regulatoria especial?
        </label>
        <select id="caRegulada" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <h4>B. Estructura y vínculos institucionales</h4>

      <div class="filtro-campo">
        <label for="caControlGobierno">
          ¿La entidad está controlada por el gobierno federal,
          provincial, territorial o municipal?
        </label>
        <select id="caControlGobierno" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caGrupoEmpresarial">
          ¿Pertenece a un grupo empresarial nacional o internacional?
        </label>
        <select id="caGrupoEmpresarial" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caMatrizIFRS">
          ¿Su matriz o entidad controladora presenta estados
          financieros bajo IFRS?
        </label>
        <select id="caMatrizIFRS" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caConsolidacion">
          ¿Debe preparar o integrar estados financieros consolidados?
        </label>
        <select id="caConsolidacion" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caListadoExterior">
          ¿Sus instrumentos financieros cotizan o están registrados
          en mercados de Estados Unidos u otros países?
        </label>
        <select id="caListadoExterior" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caUSSEC">
          ¿La entidad está registrada como emisor ante la SEC
          de Estados Unidos?
        </label>
        <select id="caUSSEC" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Puede existir una opción regulatoria específica para
          determinados emisores. Requiere comprobación.
        </small>
      </div>

      <h4>C. Dimensión y actividad económica</h4>

      <div class="filtro-campo">
        <label for="caEmpleados">
          Promedio de empleados del período anterior
        </label>
        <input
          type="number"
          id="caEmpleados"
          data-ca
          min="0"
          step="1"
          placeholder="Ejemplo: 25"
        >
      </div>

      <div class="filtro-campo">
        <label for="caActivosCAD">
          Activos totales (CAD)
        </label>
        <input
          type="number"
          id="caActivosCAD"
          data-ca
          min="0"
          step="0.01"
          placeholder="Ejemplo: 500000"
        >
      </div>

      <div class="filtro-campo">
        <label for="caIngresosCAD">
          Ingresos anuales (CAD)
        </label>
        <input
          type="number"
          id="caIngresosCAD"
          data-ca
          min="0"
          step="0.01"
          placeholder="Ejemplo: 750000"
        >
      </div>

      <div class="filtro-campo">
        <label for="caSector">
          Sector económico principal
        </label>
        <select id="caSector" data-ca>
          <option value="">Seleccionar sector</option>
          <option value="comercio">Comercio</option>
          <option value="servicios">Servicios</option>
          <option value="manufactura">Manufactura</option>
          <option value="financiero">Financiero</option>
          <option value="construccion">Construcción</option>
          <option value="agricultura">Agricultura</option>
          <option value="gobierno">Gobierno</option>
          <option value="otros">Otros</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caActividadRegulada">
          ¿Desarrolla actividades con tarifas reguladas o
          autorización sectorial especial?
        </label>
        <select id="caActividadRegulada" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caEmpresaNueva">
          ¿Es una entidad nueva con menos de tres años de operación?
        </label>
        <select id="caEmpresaNueva" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <h4>D. Operaciones y necesidades de información</h4>

      <div class="filtro-campo">
        <label for="caInversiones">
          ¿Posee inversiones en subsidiarias, asociadas o negocios conjuntos?
        </label>
        <select id="caInversiones" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caFinanciacion">
          ¿Tiene obligaciones de reporte financiero ante bancos,
          inversionistas o entidades gubernamentales?
        </label>
        <select id="caFinanciacion" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="caDonaciones">
          ¿Recibe donaciones, subvenciones o aportes institucionales
          como parte de sus actividades?
        </label>
        <select id="caDonaciones" data-ca>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div id="resultadoElegibilidadCA"
           class="revision-lista"
           aria-live="polite"
           style="margin-top:18px;">
        <p>
          Completa las preguntas para obtener una clasificación preliminar.
        </p>
      </div>

      <div class="filtro-campo" style="margin-top:18px;">
        <label for="selectorMarcoContableCA">
          MARCO CONTABLE PROPUESTO
        </label>
        <select id="selectorMarcoContableCA">
          <option value="">Completa primero el cuestionario</option>
        </select>
      </div>

      <div id="opcionIFRSVoluntarioCA" hidden>
        <label>
          <input type="checkbox" id="caSolicitaIFRS">
          La entidad desea evaluar voluntariamente la aplicación de
          IFRS, sujeto a los requisitos correspondientes.
        </label>
      </div>

      <div class="filtro-campo" id="contenedorMarcoEspecialCA" hidden>
        <label for="detalleMarcoEspecialCA">
          IDENTIFICACIÓN DE MARCO O REQUISITO ESPECIAL
        </label>
        <input
          type="text"
          id="detalleMarcoEspecialCA"
          maxlength="200"
          placeholder="Indicar norma, autorización o disposición aplicable"
        >
      </div>

      <p id="descripcionMarcoCA" aria-live="polite">
        Completa el cuestionario para conocer los marcos disponibles.
      </p>

      <div class="revision-lista">
        <div>
          <span class="revision-punto pendiente"></span>
          <span>Validación documental y legal</span>
          <strong id="estadoValidacionMarcoCA">Pendiente</strong>
        </div>
      </div>

      <div style="margin-top:18px;">
        <button
          type="button"
          class="btn-principal"
          id="btnGuardarMarcoContableCA">
          Guardar configuración
        </button>
      </div>

      <p id="mensajeMarcoContableCA"
         role="status"
         aria-live="polite"></p>

      <small>
        Resultado orientativo. La clasificación definitiva requiere
        verificar la legislación federal, provincial o territorial,
        los requisitos del sector y la normativa contable vigente
        en Canadá.
      </small>

    </div>
  `;
}


// ==========================================================
// 2. MATRIZ DE ELEGIBILIDAD CONTABLE - CANADÁ
// ==========================================================

(function () {
  "use strict";

  const CLAVE_ALMACEN =
    "edgar_configuracion_contable_v1";

  const MARCOS_CA = {

    IFRS: {
      codigo: "CA_IFRS",
      nombre: "IFRS - Normas Internacionales de Información Financiera"
    },

    ASPE: {
      codigo: "CA_ASPE",
      nombre: "ASPE - Normas para Empresas Privadas"
    },

    ASNPO: {
      codigo: "CA_ASNPO",
      nombre: "ASNPO - Normas para Organizaciones sin Ánimo de Lucro"
    },

    PSAS: {
      codigo: "CA_PSAS",
      nombre: "PSAS - Normas Contables del Sector Público"
    },

    ASPP: {
      codigo: "CA_ASPP",
      nombre: "ASPP - Normas Contables para Planes de Pensiones"
    }

  };


  // ----------------------------------------------------------
  // 2.1. CAMPOS OBLIGATORIOS
  // ----------------------------------------------------------

  const CAMPOS_OBLIGATORIOS = [

    "caTipoEntidad",
    "caMercadoPublico",
    "caProcesoEmision",
    "caFiduciaria",
    "caRegulada",
    "caControlGobierno",
    "caGrupoEmpresarial",
    "caMatrizIFRS",
    "caConsolidacion",
    "caListadoExterior",
    "caUSSEC",
    "caEmpleados",
    "caActivosCAD",
    "caIngresosCAD",
    "caSector",
    "caActividadRegulada",
    "caEmpresaNueva",
    "caInversiones",
    "caFinanciacion",
    "caDonaciones"

  ];

  let resultadoActual = null;


  // ----------------------------------------------------------
  // 2.2. CONTEXTO DE EMPRESA
  // ----------------------------------------------------------

  function obtenerContextoCanada() {

    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    return {
      pais: "CA",
      empresa: selectorEmpresa
        ? selectorEmpresa.value
        : "demo"
    };

  }


  function obtenerClaveCanada(empresa) {
    return "CA_" + empresa;
  }


  // ----------------------------------------------------------
  // 2.3. ALMACENAMIENTO
  // ----------------------------------------------------------

  function leerConfiguracionesCanada() {

    try {

      const datos = localStorage.getItem(CLAVE_ALMACEN);

      return datos ? JSON.parse(datos) : {};

    } catch (error) {

      console.error(
        "EDGAR Canadá: error leyendo configuraciones.",
        error
      );

      return {};

    }

  }


  function guardarConfiguracionesCanada(datos) {

    try {

      localStorage.setItem(
        CLAVE_ALMACEN,
        JSON.stringify(datos)
      );

      return true;

    } catch (error) {

      console.error(
        "EDGAR Canadá: error guardando configuraciones.",
        error
      );

      return false;

    }

  }


  // ----------------------------------------------------------
  // 2.4. CAPTURA DE RESPUESTAS
  // ----------------------------------------------------------

  function obtenerRespuestasCanada() {

    const respuestas = {};

    CAMPOS_OBLIGATORIOS.forEach(function (id) {

      const campo = document.getElementById(id);

      respuestas[id] = campo
        ? campo.value.trim()
        : "";

    });

    const voluntario =
      document.getElementById("caSolicitaIFRS");

    respuestas.caSolicitaIFRS =
      voluntario ? voluntario.checked : false;

    const detalle =
      document.getElementById("detalleMarcoEspecialCA");

    respuestas.detalleMarcoEspecialCA =
      detalle ? detalle.value.trim() : "";

    return respuestas;

  }


  // ----------------------------------------------------------
  // 2.5. VALIDACIÓN
  // ----------------------------------------------------------

  function validarRespuestasCanada(respuestas) {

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
  // 2.6. EVALUACIÓN DE LA MATRIZ
  // ----------------------------------------------------------

  function evaluarMatrizCanada() {

    const respuestas = obtenerRespuestasCanada();

    const validacion =
      validarRespuestasCanada(respuestas);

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

    let grupo = "";
    let explicacion = "";

    const disponibles = [];
    const observaciones = [];

    const tipo = respuestas.caTipoEntidad;

    const entidadPublicamenteResponsable =
      tipo === "publica" ||
      si("caMercadoPublico") ||
      si("caProcesoEmision") ||
      si("caFiduciaria");

    // Sector público
    if (
      tipo === "sector_publico" ||
      si("caControlGobierno")
    ) {

      grupo = "PSAS";

      explicacion =
        "La entidad presenta características del sector público. " +
        "Se propone evaluar las Public Sector Accounting Standards " +
        "(PSAS), verificando su clasificación y las disposiciones " +
        "del organismo público correspondiente.";

      observaciones.push(
        "Verifica si la entidad está comprendida dentro del alcance " +
        "del marco de contabilidad del sector público canadiense."
      );

    }

    // Planes de pensiones
    else if (tipo === "pension") {

      grupo = "ASPP";

      explicacion =
        "La entidad corresponde a un plan de pensiones. " +
        "Se propone evaluar las normas contables canadienses " +
        "específicas para planes de pensiones.";

      observaciones.push(
        "Verifica la naturaleza del plan y las disposiciones " +
        "regulatorias aplicables."
      );

    }

    // Entidades sin ánimo de lucro
    else if (tipo === "sin_animo") {

      grupo = "ASNPO";

      explicacion =
        "La entidad se identifica como organización sin ánimo de lucro. " +
        "Se propone evaluar las normas ASNPO (Part III del " +
        "CPA Canada Handbook), siempre que corresponda al sector privado.";

      observaciones.push(
        "Las organizaciones sin ánimo de lucro controladas por " +
        "gobiernos pueden estar sujetas a PSAS."
      );

      disponibles.push(MARCOS_CA.IFRS.codigo);

      if (respuestas.caSolicitaIFRS) {

        observaciones.push(
          "La adopción voluntaria de IFRS requiere verificar " +
          "la elegibilidad y las condiciones de aplicación."
        );

      }

    }

    // Entidades con obligación de rendir cuentas públicamente
    else if (entidadPublicamenteResponsable) {

      grupo = "IFRS";

      explicacion =
        "Las respuestas indican características de una entidad " +
        "con obligación de rendir cuentas públicamente. " +
        "El marco general aplicable en Canadá es IFRS.";

      observaciones.push(
        "Verifica la definición de Publicly Accountable Enterprise " +
        "y los requisitos del regulador de valores correspondiente."
      );

      if (si("caUSSEC")) {

        observaciones.push(
          "La condición de emisor registrado ante la SEC puede " +
          "implicar opciones regulatorias especiales para utilizar " +
          "US GAAP. Debe verificarse la elegibilidad."
        );

      }

      if (si("caActividadRegulada")) {

        observaciones.push(
          "La actividad regulada puede requerir revisar disposiciones " +
          "especiales y posibles excepciones regulatorias."
        );

      }

    }

    // Empresas privadas
    else {

      grupo = "ASPE";

      explicacion =
        "La entidad se identifica preliminarmente como empresa privada. " +
        "Se propone ASPE (Accounting Standards for Private Enterprises), " +
        "Part II del CPA Canada Handbook.";

      disponibles.push(MARCOS_CA.IFRS.codigo);

      if (respuestas.caSolicitaIFRS) {

        observaciones.push(
          "La entidad desea evaluar la aplicación voluntaria de IFRS. " +
          "Debe verificarse la elegibilidad, la continuidad y los " +
          "requisitos de presentación."
        );

      }

    }


    // Marco principal
    disponibles.unshift(MARCOS_CA[grupo].codigo);

    // Evitar opciones duplicadas
    const marcosDisponibles = [...new Set(disponibles)];

    // Indicadores complementarios
    if (si("caGrupoEmpresarial")) {

      observaciones.push(
        "La pertenencia a un grupo empresarial puede exigir " +
        "políticas contables uniformes y revisión de consolidación."
      );

    }

    if (si("caMatrizIFRS")) {

      observaciones.push(
        "La matriz utiliza IFRS. Verifica los requisitos de " +
        "información corporativa y las necesidades de reporte."
      );

    }

    if (si("caConsolidacion")) {

      observaciones.push(
        "La entidad debe revisar las normas de consolidación " +
        "y los vínculos de control correspondientes."
      );

    }

    if (si("caListadoExterior")) {

      observaciones.push(
        "La cotización o registro internacional puede generar " +
        "requisitos adicionales de información financiera."
      );

    }

    if (si("caRegulada")) {

      observaciones.push(
        "Revisa las disposiciones del regulador sectorial."
      );

    }

    if (si("caActividadRegulada")) {

      observaciones.push(
        "Las actividades sujetas a tarifas reguladas requieren " +
        "evaluación normativa específica."
      );

    }

    if (si("caInversiones")) {

      observaciones.push(
        "Verifica los requisitos de reconocimiento, medición " +
        "y presentación de inversiones."
      );

    }

    if (si("caFinanciacion")) {

      observaciones.push(
        "Verifica los compromisos de información financiera " +
        "establecidos por bancos e inversionistas."
      );

    }

    if (si("caDonaciones")) {

      observaciones.push(
        "Revisa el tratamiento contable de donaciones, aportes " +
        "y subvenciones según el tipo de entidad."
      );

    }

    if (si("caEmpresaNueva")) {

      observaciones.push(
        "La condición de empresa nueva requiere verificar " +
        "la fecha de constitución y las obligaciones de reporte."
      );

    }

    return {

      completo: true,
      grupo: grupo,
      nombreGrupo: MARCOS_CA[grupo].nombre,
      explicacion: explicacion,
      disponibles: marcosDisponibles,
      observaciones: observaciones,
      moneda: "CAD",
      pais: "CA"

    };

  }


  // ----------------------------------------------------------
  // 2.7. ACTUALIZAR RESULTADO EN PANTALLA
  // ----------------------------------------------------------

  function mostrarResultadoCanada(resultado) {

    const contenedor =
      document.getElementById("resultadoElegibilidadCA");

    const selector =
      document.getElementById("selectorMarcoContableCA");

    const descripcion =
      document.getElementById("descripcionMarcoCA");

    const opcionIFRS =
      document.getElementById("opcionIFRSVoluntarioCA");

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

        const marco = Object.values(MARCOS_CA).find(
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

      if (resultado.disponibles.includes(seleccionAnterior)) {

        selector.value = seleccionAnterior;

      } else if (resultado.disponibles.length === 1) {

        selector.value = resultado.disponibles[0];

      }

    }

    if (opcionIFRS) {

      opcionIFRS.hidden =
        resultado.grupo !== "ASPE" &&
        resultado.grupo !== "ASNPO";

    }

    const contenedorEspecial =
      document.getElementById("contenedorMarcoEspecialCA");

    if (contenedorEspecial) {

      contenedorEspecial.hidden =
        resultado.grupo !== "IFRS";

    }

    if (descripcion) {

      descripcion.textContent =
        "Selecciona el marco contable que corresponda. " +
        "La selección requiere validación documental y legal.";

    }

  }


  // ----------------------------------------------------------
  // 2.8. EVALUAR CUESTIONARIO
  // ----------------------------------------------------------

  function evaluarCanada() {

    resultadoActual = evaluarMatrizCanada();

    mostrarResultadoCanada(resultadoActual);

    return resultadoActual;

  }


  // ----------------------------------------------------------
  // 2.9. GUARDAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function guardarSeleccionCanada() {

    const mensaje =
      document.getElementById("mensajeMarcoContableCA");

    const resultado = evaluarCanada();

    if (!resultado.completo) {

      if (mensaje) {

        mensaje.textContent =
          "Completa las preguntas obligatorias antes de guardar.";

      }

      return;

    }

    const selector =
      document.getElementById("selectorMarcoContableCA");

    const marco = selector ? selector.value : "";

    if (!marco || !resultado.disponibles.includes(marco)) {

      if (mensaje) {

        mensaje.textContent =
          "Selecciona un marco contable disponible.";

      }

      return;

    }

    const contexto = obtenerContextoCanada();

    const configuraciones = leerConfiguracionesCanada();

    const clave = obtenerClaveCanada(contexto.empresa);

    const marcoEncontrado =
      Object.values(MARCOS_CA).find(function (item) {

        return item.codigo === marco;

      });

    const detalle =
      document.getElementById("detalleMarcoEspecialCA");

    const configuracion = {

      empresa: contexto.empresa,

      pais: "CA",

      moneda: "CAD",

      marcoContable: marco,

      nombreMarco: marcoEncontrado
        ? marcoEncontrado.nombre
        : "",

      cuestionarioCanada: obtenerRespuestasCanada(),

      resultadoElegibilidad: resultado,

      detalleMarcoEspecial: detalle
        ? detalle.value.trim()
        : "",

      validacionLegal: false,

      estado: "pendiente_validacion",

      actualizadoEn: new Date().toISOString()

    };

    configuraciones[clave] = configuracion;

    if (!guardarConfiguracionesCanada(configuraciones)) {

      if (mensaje) {

        mensaje.textContent =
          "No fue posible guardar la configuración en este navegador.";

      }

      return;

    }

    const estado =
      document.getElementById("estadoValidacionMarcoCA");

    if (estado) {

      estado.textContent = "Pendiente";

    }

    if (mensaje) {

      mensaje.textContent =
        "Cuestionario y configuración de Canadá guardados correctamente. " +
        "La clasificación sigue pendiente de validación documental y legal.";

    }

    console.log(
      "EDGAR Canadá: configuración preliminar guardada.",
      configuracion
    );

  }


  // ----------------------------------------------------------
  // 2.10. RECUPERAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function cargarRespuestasCanada(configuracion) {

    const respuestas =
      configuracion && configuracion.cuestionarioCanada
        ? configuracion.cuestionarioCanada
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


  function cargarConfiguracionCanada() {

    const contexto = obtenerContextoCanada();

    const configuraciones = leerConfiguracionesCanada();

    const clave = obtenerClaveCanada(contexto.empresa);

    const configuracion = configuraciones[clave];

    const mensaje =
      document.getElementById("mensajeMarcoContableCA");

    if (mensaje) {

      mensaje.textContent = "";

    }

    if (configuracion) {

      cargarRespuestasCanada(configuracion);

    }

    const resultado = evaluarCanada();

    if (
      configuracion &&
      configuracion.marcoContable &&
      resultado.disponibles.includes(configuracion.marcoContable)
    ) {

      const selector =
        document.getElementById("selectorMarcoContableCA");

      if (selector) {

        selector.value = configuracion.marcoContable;

      }

    }

    const detalle =
      document.getElementById("detalleMarcoEspecialCA");

    if (detalle && configuracion) {

      detalle.value =
        configuracion.detalleMarcoEspecial || "";

    }

  }


  // ----------------------------------------------------------
  // 2.11. EVENTOS DEL CUESTIONARIO
  // ----------------------------------------------------------

  function conectarEventosCanada() {

    document
      .querySelectorAll("#cuestionarioCanada [data-ca]")
      .forEach(function (campo) {

        campo.addEventListener("change", evaluarCanada);

        campo.addEventListener("input", evaluarCanada);

      });

    const voluntario =
      document.getElementById("caSolicitaIFRS");

    if (voluntario) {

      voluntario.addEventListener("change", evaluarCanada);

    }

    const boton =
      document.getElementById("btnGuardarMarcoContableCA");

    if (boton) {

      boton.addEventListener(
        "click",
        guardarSeleccionCanada
      );

    }

    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    if (selectorEmpresa) {

      selectorEmpresa.addEventListener(
        "change",
        cargarConfiguracionCanada
      );

    }

  }


  // ----------------------------------------------------------
  // 2.12. MONTAR CUESTIONARIO
  // ----------------------------------------------------------

  function montar(contenedor) {

    const destino =
      typeof contenedor === "string"
        ? document.getElementById(contenedor)
        : contenedor;

    if (!destino) {

      console.error(
        "EDGAR Canadá: no se encontró el contenedor."
      );

      return false;

    }

    if (!document.getElementById("cuestionarioCanada")) {

      destino.insertAdjacentHTML(
        "beforeend",
        crearCuestionarioCanada()
      );

    }

    const cuestionario =
      document.getElementById("cuestionarioCanada");

    if (cuestionario) {

      cuestionario.hidden = false;

    }

    conectarEventosCanada();

    cargarConfiguracionCanada();

    return true;

  }


  // ----------------------------------------------------------
  // 2.13. MOSTRAR Y OCULTAR
  // ----------------------------------------------------------

  function mostrar() {

    const cuestionario =
      document.getElementById("cuestionarioCanada");

    if (cuestionario) {

      cuestionario.hidden = false;

      cargarConfiguracionCanada();

    }

  }


  function ocultar() {

    const cuestionario =
      document.getElementById("cuestionarioCanada");

    if (cuestionario) {

      cuestionario.hidden = true;

    }

  }


  // ----------------------------------------------------------
  // 2.14. API PÚBLICA DEL MÓDULO
  // ----------------------------------------------------------

  window.EdgarContadorCanada = Object.freeze({

    montar: montar,

    mostrar: mostrar,

    ocultar: ocultar,

    evaluar: evaluarCanada,

    guardar: guardarSeleccionCanada,

    cargar: cargarConfiguracionCanada,

    obtenerRespuestas: obtenerRespuestasCanada,

    obtenerMarcos: function () {

      return Object.values(MARCOS_CA);

    }

  });

})();
