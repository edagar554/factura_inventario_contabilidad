 // ----------------------------------------------------------
  // 6B. CONSTRUCCIÓN DEL CUESTIONARIO DE CHILE
  // ----------------------------------------------------------

  function crearCuestionarioChile() {
    return `
      <div id="cuestionarioChile" hidden>

        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
            <h3>Cuestionario de elegibilidad - Chile</h3>
          </div>
          <span class="estado-modulo">Evaluación preliminar</span>
        </div>

        <p>
          Responde según la situación jurídica, regulatoria y contable
          de la entidad en Chile. El resultado es una orientación
          preliminar y no sustituye la revisión profesional.
        </p>

        <h4>A. Obligación pública de rendir cuentas</h4>

        <div class="filtro-campo">
          <label for="clValoresPublicos">
            ¿Sus instrumentos de deuda o patrimonio cotizan en un mercado público
            o está en proceso de emitirlos para negociación pública?
          </label>
          <select id="clValoresPublicos" data-cl>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="clActivosFiduciarios">
            ¿Una de sus actividades principales es mantener o administrar
            activos en calidad fiduciaria para un grupo amplio de terceros?
          </label>
          <select id="clActivosFiduciarios" data-cl>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
          <small>
            Por ejemplo, determinadas entidades financieras, fondos o
            entidades que administran recursos de terceros.
          </small>
        </div>

        <h4>B. Supervisión y regulación sectorial</h4>

        <div class="filtro-campo">
          <label for="clRegulada">
            ¿La entidad está sometida a supervisión de un organismo regulador?
          </label>
          <select id="clRegulada" data-cl>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="clRegulador">
            Organismo regulador, si corresponde
          </label>
          <select id="clRegulador" data-cl>
            <option value="">Seleccionar organismo</option>
            <option value="CMF">Comisión para el Mercado Financiero (CMF)</option>
            <option value="UAF">Unidad de Análisis Financiero (UAF)</option>
            <option value="BCCH">Banco Central de Chile</option>
            <option value="SUPERINTENDENCIA">Otra superintendencia u organismo</option>
            <option value="NINGUNO">No está sometida a supervisión especial</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="clSector">
            Actividad principal de la entidad
          </label>
          <select id="clSector" data-cl>
            <option value="">Seleccionar actividad</option>
            <option value="comercial">Comercio</option>
            <option value="servicios">Servicios</option>
            <option value="industrial">Industria o manufactura</option>
            <option value="financiero">Banca o servicios financieros</option>
            <option value="seguros">Seguros</option>
            <option value="fondos">Fondos o administración de inversiones</option>
            <option value="cooperativa">Cooperativa</option>
            <option value="otro">Otra actividad</option>
          </select>
        </div>

        <h4>C. Relaciones empresariales y exigencias de información</h4>

        <div class="filtro-campo">
          <label for="clGrupoNIIF">
            ¿La entidad pertenece a un grupo empresarial cuya matriz exige
            estados financieros bajo NIIF completas?
          </label>
          <select id="clGrupoNIIF" data-cl>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="clExigenciaLegal">
            ¿Una disposición legal, regulatoria o contractual exige
            expresamente un marco contable determinado?
          </label>
          <select id="clExigenciaLegal" data-cl>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="clEstadosGenerales">
            ¿La entidad prepara estados financieros de propósito general
            para usuarios externos?
          </label>
          <select id="clEstadosGenerales" data-cl>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="clMarcoActual">
            ¿Qué marco contable utiliza actualmente?
          </label>
          <select id="clMarcoActual" data-cl>
            <option value="">Seleccionar respuesta</option>
            <option value="NIIF_COMPLETAS">NIIF completas</option>
            <option value="NIIF_PYMES">NIIF para las PYMES (EPYM)</option>
            <option value="SECTORIAL">Normativa sectorial</option>
            <option value="LOCAL">Otro marco o normativa local</option>
            <option value="NINGUNO">No tiene un marco definido</option>
          </select>
        </div>

        <div id="resultadoElegibilidadCL"
             class="revision-lista"
             aria-live="polite"
             style="margin-top:18px;">
          <p>
            Completa las preguntas para obtener una clasificación preliminar.
          </p>
        </div>

        <div class="filtro-campo" style="margin-top:18px;">
          <label for="selectorMarcoChile">
            MARCO CONTABLE PROPUESTO
          </label>
          <select id="selectorMarcoChile" disabled>
            <option value="">Completa primero el cuestionario</option>
          </select>
        </div>

        <div class="filtro-campo" id="contenedorDetalleChile" hidden>
          <label for="detalleMarcoChile">
            DETALLE DE LA NORMA O INSTRUCCIÓN SECTORIAL
          </label>
          <input
            type="text"
            id="detalleMarcoChile"
            maxlength="200"
            placeholder="Indicar organismo, norma o instrucción aplicable"
          >
        </div>

        <p id="descripcionMarcoChile" aria-live="polite">
          Completa el cuestionario para conocer los marcos disponibles.
        </p>

        <div class="revision-lista">
          <div>
            <span class="revision-punto pendiente"></span>
            <span>Validación documental y legal</span>
            <strong id="estadoValidacionChile">Pendiente</strong>
          </div>
        </div>

        <div style="margin-top:18px;">
          <button
            type="button"
            class="btn-principal"
            id="btnGuardarMarcoChile"
          >
            Guardar configuración
          </button>
        </div>

        <p id="mensajeMarcoChile" role="status" aria-live="polite"></p>

        <small>
          La clasificación definitiva debe comprobarse con la regulación
          vigente, las instrucciones del organismo supervisor y la
          documentación de la entidad.
        </small>

      </div>
    `;
  }

  // ----------------------------------------------------------
  // 6C. MARCOS CONTABLES PARA CHILE
  // ----------------------------------------------------------

  const MARCOS_CHILE = [
    {
      codigo: "CL_NIIF_COMPLETAS",
      nombre: "Chile - NIIF completas",
      descripcion:
        "Normas Internacionales de Información Financiera completas, sujetas a las disposiciones locales y regulatorias aplicables."
    },
    {
      codigo: "CL_NIIF_PYMES",
      nombre: "Chile - NIIF para las PYMES (EPYM)",
      descripcion:
        "Norma NIIF para las PYMES para entidades sin obligación pública de rendir cuentas, previa comprobación de su aplicación en el contexto chileno."
    },
    {
      codigo: "CL_SECTORIAL",
      nombre: "Chile - Normativa sectorial especial",
      descripcion:
        "Marco sujeto a instrucciones específicas del organismo regulador correspondiente. Requiere identificar y verificar la normativa aplicable."
    }
  ];

  function obtenerRespuestasChile() {
    const ids = [
      "clValoresPublicos",
      "clActivosFiduciarios",
      "clRegulada",
      "clRegulador",
      "clSector",
      "clGrupoNIIF",
      "clExigenciaLegal",
      "clEstadosGenerales",
      "clMarcoActual"
    ];

    const respuestas = {};

    ids.forEach(function (id) {
      respuestas[id] = valorCampo(id);
    });

    return respuestas;
  }

  // ----------------------------------------------------------
  // 6D. EVALUACIÓN PRELIMINAR DE CHILE
  // ----------------------------------------------------------

  function evaluarMatrizChile() {
    const resultado = {
      completo: false,
      marcoSugerido: null,
      disponibles: [],
      requiereRevision: true,
      observaciones: []
    };

    const obligatorios = [
      "clValoresPublicos",
      "clActivosFiduciarios",
      "clRegulada",
      "clSector",
      "clGrupoNIIF",
      "clExigenciaLegal",
      "clEstadosGenerales",
      "clMarcoActual"
    ];

    const formularioCompleto = obligatorios.every(function (id) {
  const campo = document.getElementById(id);

  return campo && campo.value.trim() !== "";
});

if (!formularioCompleto) {
  resultado.observaciones.push(
    "Completa todas las preguntas obligatorias para evaluar la situación contable."
  );

  return resultado;
}

const regulada = valorCampo("clRegulada") === "si";
const regulador = valorCampo("clRegulador");
const sector = valorCampo("clSector");

if (regulada && !regulador) {
  resultado.observaciones.push(
    "Identifica el organismo regulador de la entidad."
  );

  return resultado;
}

resultado.completo = true;

const obligacionPublica =
  valorCampo("clValoresPublicos") === "si" ||
  valorCampo("clActivosFiduciarios") === "si";

const exigenciaLegal =
  valorCampo("clExigenciaLegal") === "si";

const grupoExigeNIIF =
  valorCampo("clGrupoNIIF") === "si";

const sectorEspecial = [
  "financiero",
  "seguros",
  "fondos",
  "cooperativa"
].includes(sector);

// Si existe regulación sectorial o exigencia legal,
// no se presume un marco genérico sin revisar la norma.

if (
  regulada ||
  sectorEspecial ||
  exigenciaLegal
) {
  resultado.marcoSugerido = "CL_SECTORIAL";
  resultado.disponibles = ["CL_SECTORIAL"];

  resultado.observaciones.push(
    "La entidad presenta una condición regulatoria, sectorial o legal que requiere identificar la norma contable específica."
  );

      if (regulador === "CMF") {
        resultado.observaciones.push(
          "Debe comprobarse el Compendio de Normas Contables y las instrucciones específicas de la CMF para el tipo de entidad."
        );
      }

      if (exigenciaLegal) {
        resultado.observaciones.push(
          "Debe verificarse el documento legal, regulatorio o contractual que establece el marco exigido."
        );
      }

      resultado.observaciones.push(
        "No se asigna automáticamente NIIF completas ni NIIF para las PYMES mientras no se revise la disposición especial."
      );

      return resultado;
    }

    if (obligacionPublica) {
      resultado.marcoSugerido = "CL_NIIF_COMPLETAS";
      resultado.disponibles = ["CL_NIIF_COMPLETAS"];

      resultado.observaciones.push(
        "Las respuestas indican una posible obligación pública de rendir cuentas. NIIF completas es la orientación preliminar, sujeta a confirmar las disposiciones chilenas aplicables."
      );

      return resultado;
    }

    if (grupoExigeNIIF) {
      resultado.marcoSugerido = "CL_NIIF_COMPLETAS";
      resultado.disponibles = [
        "CL_NIIF_COMPLETAS",
        "CL_NIIF_PYMES"
      ];

      resultado.observaciones.push(
        "La matriz o el grupo empresarial solicita NIIF completas. Debe comprobarse si esa exigencia es contractual, regulatoria o de consolidación y cómo afecta los estados financieros individuales."
      );

      return resultado;
    }

    if (valorCampo("clEstadosGenerales") === "si") {
      resultado.marcoSugerido = "CL_NIIF_PYMES";
      resultado.disponibles = ["CL_NIIF_PYMES"];

      resultado.observaciones.push(
        "Las respuestas son compatibles preliminarmente con una entidad sin obligación pública de rendir cuentas que prepara estados financieros de propósito general."
      );

      resultado.observaciones.push(
        "Debe verificarse que la entidad pueda aplicar NIIF para las PYMES conforme a las disposiciones chilenas que le correspondan."
      );

      return resultado;
    }

    resultado.marcoSugerido = null;
    resultado.disponibles = [];

    resultado.observaciones.push(
      "La entidad no declara preparar estados financieros de propósito general. Se requiere revisión profesional para identificar el marco de información y las obligaciones legales aplicables."
    );

    return resultado;
  }

  // ----------------------------------------------------------
  // 6E. PRESENTACIÓN Y ACTUALIZACIÓN DE CHILE
  // ----------------------------------------------------------

  function actualizarDescripcionChile() {
    const selector = document.getElementById("selectorMarcoChile");
    const descripcion = document.getElementById("descripcionMarcoChile");
    const detalle = document.getElementById("contenedorDetalleChile");

    if (!selector || !descripcion) return;

    const marco = MARCOS_CHILE.find(function (item) {
      return item.codigo === selector.value;
    });

    descripcion.textContent = marco
      ? marco.descripcion
      : "Selecciona un marco disponible según la evaluación preliminar.";

    if (detalle) {
      detalle.hidden = selector.value !== "CL_SECTORIAL";
    }
  }

  function mostrarResultadoChile(resultado) {
    const contenedor = document.getElementById(
      "resultadoElegibilidadCL"
    );

    const selector = document.getElementById("selectorMarcoChile");

    if (!contenedor || !selector) return;

    selector.innerHTML = "";

    const primeraOpcion = document.createElement("option");
    primeraOpcion.value = "";
    primeraOpcion.textContent = resultado.completo
      ? "Seleccionar marco contable"
      : "Completa primero el cuestionario";

    selector.appendChild(primeraOpcion);

    resultado.disponibles.forEach(function (codigo) {
      const marco = MARCOS_CHILE.find(function (item) {
        return item.codigo === codigo;
      });

      if (marco) {
        const opcion = document.createElement("option");
        opcion.value = marco.codigo;
        opcion.textContent = marco.nombre;
        selector.appendChild(opcion);
      }
    });

    selector.disabled = !resultado.completo ||
      resultado.disponibles.length === 0;

    if (
      resultado.marcoSugerido &&
      resultado.disponibles.includes(resultado.marcoSugerido)
    ) {
      selector.value = resultado.marcoSugerido;
    }

    contenedor.innerHTML = `
      <div>
        <strong>Clasificación preliminar: ${
          resultado.marcoSugerido
            ? (
                MARCOS_CHILE.find(function (item) {
                  return item.codigo === resultado.marcoSugerido;
                }) || {}
              ).nombre || "Pendiente"
            : "Pendiente de revisión"
        }</strong>

        <ul>
          ${resultado.observaciones.map(function (item) {
            return `<li>${item}</li>`;
          }).join("")}
        </ul>

        <p><strong>Estado:</strong> Pendiente de validación documental y legal.</p>
      </div>
    `;

    actualizarDescripcionChile();
  }

  function evaluarChile() {
    if (paisActual !== "CL") return;

    const resultado = evaluarMatrizChile();

    mostrarResultadoChile(resultado);

    const estado = document.getElementById("estadoValidacionChile");

    if (estado) {
      estado.textContent = "Pendiente";
    }
  }

  // ----------------------------------------------------------
  // 6F. GUARDAR CONFIGURACIÓN DE CHILE
  // ----------------------------------------------------------

  function guardarSeleccionChile() {
    const mensaje = document.getElementById("mensajeMarcoChile");
    const resultado = evaluarMatrizChile();

    if (!resultado.completo) {
      mensaje.textContent =
        "Completa las preguntas obligatorias antes de guardar.";

      mostrarResultadoChile(resultado);
      return;
    }

    const marco = document.getElementById("selectorMarcoChile").value;

    if (!marco || !resultado.disponibles.includes(marco)) {
      mensaje.textContent =
        "Selecciona un marco contable disponible según el cuestionario.";

      return;
    }

    const detalle = document.getElementById("detalleMarcoChile").value.trim();

    if (marco === "CL_SECTORIAL" && !detalle) {
      mensaje.textContent =
        "Identifica el organismo, norma o instrucción sectorial aplicable.";

      return;
    }

    const contexto = obtenerContexto();
    const configuraciones = leerConfiguraciones();
    const clave = obtenerClaveEmpresa("CL", contexto.empresa);

    const marcoEncontrado = MARCOS_CHILE.find(function (item) {
      return item.codigo === marco;
    });

    const configuracion = {
      empresa: contexto.empresa,
      pais: "CL",
      marcoContable: marco,
      nombreMarco: marcoEncontrado ? marcoEncontrado.nombre : "",
      detalleMarcoLocal: detalle,
      cuestionarioChile: obtenerRespuestasChile(),
      resultadoElegibilidad: resultado,
      validacionLegal: false,
      estado: "pendiente_validacion",
      actualizadoEn: new Date().toISOString()
    };

    configuraciones[clave] = configuracion;

    if (!guardarConfiguraciones(configuraciones)) {
      mensaje.textContent =
        "No fue posible guardar la configuración en este navegador.";

      return;
    }

    document.getElementById("estadoValidacionChile").textContent =
      "Pendiente";

    mensaje.textContent =
      "Cuestionario y configuración de Chile guardados correctamente. " +
      "La clasificación sigue pendiente de validación documental y legal.";

    console.log(
      "EDGAR Chile: configuración preliminar guardada.",
      configuracion
    );
  }

  function cargarRespuestasChile(configuracion) {
    const respuestas =
      configuracion && configuracion.cuestionarioChile
        ? configuracion.cuestionarioChile
        : {};

    Object.keys(respuestas).forEach(function (id) {
      const campo = document.getElementById(id);

      if (campo) {
        campo.value = respuestas[id];
      }
    });
  }

  
// ----------------------------------------------------------
// 6G. INTERFAZ PÚBLICA DEL MÓDULO CHILE
// ----------------------------------------------------------

let contenedorModuloChile = null;

// ----------------------------------------------------------
// MONTAR CUESTIONARIO
// ----------------------------------------------------------

function montarCuestionarioChile(contenedor) {

  if (typeof contenedor === "string") {
    contenedor = document.getElementById(contenedor);
  }

  if (!contenedor) {
    console.error("EDGAR Chile: no se encontró el contenedor.");
    return false;
  }

  contenedorModuloChile = contenedor;

  // Evitar crear el cuestionario dos veces.
  if (!document.getElementById("cuestionarioChile")) {
    contenedor.insertAdjacentHTML(
      "beforeend",
      crearCuestionarioChile()
    );
  }

  const cuestionario = document.getElementById("cuestionarioChile");

  if (!cuestionario) return false;

  cuestionario.hidden = false;

  // Eventos de las preguntas.
  cuestionario.querySelectorAll("[data-cl]").forEach(function (campo) {

    campo.addEventListener("change", function () {
      evaluarMatrizYMostrarChile();
    });

  });

  // Evento del marco contable.
  const selectorMarco = document.getElementById("selectorMarcoChile");

  if (selectorMarco) {
    selectorMarco.addEventListener(
      "change",
      actualizarDescripcionChile
    );
  }

  // Evento para guardar.
  const botonGuardar = document.getElementById("btnGuardarMarcoChile");

  if (botonGuardar) {
    botonGuardar.addEventListener(
      "click",
      guardarSeleccionChile
    );
  }

  cargarConfiguracionChile();

  return true;
}

// ----------------------------------------------------------
// EVALUAR Y MOSTRAR RESULTADO
// ----------------------------------------------------------

function evaluarMatrizYMostrarChile() {

  const resultado = evaluarMatrizChile();

  mostrarResultadoChile(resultado);

  const estado = document.getElementById("estadoValidacionChile");

  if (estado) {
    estado.textContent = "Pendiente";
  }

  return resultado;
}

// ----------------------------------------------------------
// CARGAR CONFIGURACIÓN DE LA EMPRESA
// ----------------------------------------------------------

function cargarConfiguracionChile() {

  const contexto = window.EdgarContadorInternacional.obtenerContexto();

  const configuraciones = window.EdgarContadorInternacional.leerConfiguraciones();

  const clave = window.EdgarContadorInternacional.obtenerClaveEmpresa("CL", contexto.empresa);

  const configuracion = configuraciones[clave] || null;

  // Recuperar respuestas guardadas.
  cargarRespuestasChile(configuracion);

  // Actualizar evaluación.
  const resultado = evaluarMatrizYMostrarChile();

  // Recuperar el marco guardado si continúa disponible.
  const selector = document.getElementById("selectorMarcoChile");

  const detalle = document.getElementById("detalleMarcoChile");

  const mensaje = document.getElementById("mensajeMarcoChile");

  if (configuracion && selector) {

    if (
      configuracion.marcoContable &&
      resultado.disponibles.includes(configuracion.marcoContable)
    ) {
      selector.value = configuracion.marcoContable;
    }

    if (detalle) {
      detalle.value = configuracion.detalleMarcoLocal || "";
    }

    actualizarDescripcionChile();

    const estado = document.getElementById("estadoValidacionChile");

    if (estado) {
      estado.textContent = configuracion.validacionLegal
        ? "Validado"
        : "Pendiente";
    }

  }

  if (mensaje) {
    mensaje.textContent = "";
  }

  return configuracion;
}

// ----------------------------------------------------------
// MOSTRAR Y OCULTAR CUESTIONARIO
// ----------------------------------------------------------

function mostrarCuestionarioChile() {

  const cuestionario = document.getElementById("cuestionarioChile");

  if (cuestionario) {
    cuestionario.hidden = false;
  }
}

function ocultarCuestionarioChile() {

  const cuestionario = document.getElementById("cuestionarioChile");

  if (cuestionario) {
    cuestionario.hidden = true;
  }
}

// ----------------------------------------------------------
// API PÚBLICA PARA EL COORDINADOR INTERNACIONAL
// ----------------------------------------------------------

window.EdgarContadorChile = Object.freeze({

  montar: montarCuestionarioChile,

  mostrar: mostrarCuestionarioChile,

  ocultar: ocultarCuestionarioChile,

  cargar: cargarConfiguracionChile,

  evaluar: evaluarMatrizYMostrarChile,

  guardar: guardarSeleccionChile,

  obtenerRespuestas: obtenerRespuestasChile,

  obtenerMarcos: function () {
    return MARCOS_CHILE.slice();
  }

});

console.info("EDGAR Chile: módulo independiente disponible.");
