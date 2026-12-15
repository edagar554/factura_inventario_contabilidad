
/* =========================================================
   EDGAR SAAS
   CONTADOR PANAMÁ
   CUESTIONARIO Y MATRIZ DE ELEGIBILIDAD CONTABLE
   ========================================================= */


// ----------------------------------------------------------
// 1. CONSTRUCCIÓN DEL CUESTIONARIO PANAMEÑO
// ----------------------------------------------------------

function crearCuestionarioPanama() {
  return `
    <div id="cuestionarioPanama" hidden>

      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
          <h3>Cuestionario de elegibilidad - Panamá</h3>
        </div>
        <span class="estado-modulo">Evaluación preliminar</span>
      </div>

      <p>
        Responde con información de la entidad y sus actividades.
        El resultado ofrecerá una orientación preliminar sobre el
        marco de información financiera aplicable en Panamá.
      </p>

      <h4>A. Naturaleza de la entidad</h4>

      <div class="filtro-campo">
        <label for="paTipoEntidad">
          Tipo de entidad
        </label>
        <select id="paTipoEntidad" data-pa>
          <option value="">Seleccionar tipo</option>
          <option value="persona_natural">Persona natural con actividad empresarial</option>
          <option value="persona_juridica">Persona jurídica</option>
          <option value="entidad_publica">Entidad del sector público</option>
          <option value="otra">Otra figura jurídica</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="paActividad">
          Actividad económica principal
        </label>
        <select id="paActividad" data-pa>
          <option value="">Seleccionar actividad</option>
          <option value="comercio">Comercio</option>
          <option value="servicios">Servicios</option>
          <option value="manufactura">Manufactura</option>
          <option value="construccion">Construcción</option>
          <option value="financiera">Servicios financieros</option>
          <option value="aseguradora">Seguros y reaseguros</option>
          <option value="gubernamental">Administración pública</option>
          <option value="logistica">Logística y transporte</option>
          <option value="otra">Otra actividad</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="paInteresPublico">
          ¿La entidad tiene obligación pública de rendir cuentas
          conforme al marco normativo aplicable?
        </label>
        <select id="paInteresPublico" data-pa>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
          <option value="desconoce">No lo sabe</option>
        </select>
      </div>

      <h4>B. Regulación y supervisión</h4>

      <div class="filtro-campo">
        <label for="paRegulada">
          ¿La entidad está sujeta a supervisión de una autoridad
          reguladora panameña?
        </label>
        <select id="paRegulada" data-pa>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
          <option value="desconoce">No lo sabe</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="paAutoridad">
          Autoridad o institución supervisora
        </label>
        <select id="paAutoridad" data-pa>
          <option value="">Seleccionar autoridad</option>
          <option value="SBP">Superintendencia de Bancos de Panamá</option>
          <option value="SMV">Superintendencia del Mercado de Valores</option>
          <option value="SSRP">Superintendencia de Seguros y Reaseguros</option>
          <option value="otra">Otra autoridad</option>
          <option value="ninguna">Ninguna</option>
          <option value="desconoce">Desconoce</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="paEmisora">
          ¿La entidad emite valores inscritos en el mercado
          público de valores?
        </label>
        <select id="paEmisora" data-pa>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
          <option value="desconoce">No lo sabe</option>
        </select>
      </div>

      <h4>C. Vínculos empresariales internacionales</h4>

      <div class="filtro-campo">
        <label for="paControlExtranjero">
          ¿La entidad es subsidiaria de una empresa extranjera?
        </label>
        <select id="paControlExtranjero" data-pa>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="paConsolidacion">
          ¿La entidad forma parte de un grupo empresarial que
          prepara estados financieros consolidados?
        </label>
        <select id="paConsolidacion" data-pa>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="paNormativaExtranjera">
          ¿La matriz o el grupo empresarial exige reportes
          financieros bajo NIIF (IFRS)?
        </label>
        <select id="paNormativaExtranjera" data-pa>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
          <option value="desconoce">No lo sabe</option>
        </select>
      </div>

      <h4>D. Condiciones especiales de información financiera</h4>

      <div class="filtro-campo">
        <label for="paSectorPublico">
          ¿La entidad pertenece al sector público panameño?
        </label>
        <select id="paSectorPublico" data-pa>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="paCriteriosEspeciales">
          ¿Está obligada a utilizar criterios contables
          especiales emitidos por una autoridad supervisora?
        </label>
        <select id="paCriteriosEspeciales" data-pa>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
          <option value="desconoce">No lo sabe</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="paAuditoria">
          ¿Está obligada a presentar estados financieros
          auditados por disposición legal o regulatoria?
        </label>
        <select id="paAuditoria" data-pa>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
          <option value="desconoce">No lo sabe</option>
        </select>
      </div>

      <div
        id="resultadoElegibilidadPA"
        class="revision-lista"
        aria-live="polite"
        style="margin-top:18px;"
      >
        <p>
          Completa las preguntas para obtener una orientación
          sobre el marco financiero aplicable.
        </p>
      </div>

      <div class="filtro-campo" style="margin-top:18px;">
        <label for="selectorMarcoContablePA">
          MARCO DE INFORMACIÓN FINANCIERA PROPUESTO
        </label>
        <select id="selectorMarcoContablePA">
          <option value="">Completa primero el cuestionario</option>
        </select>
      </div>

      <div class="filtro-campo" id="contenedorMarcoLocalPA" hidden>
        <label for="detalleMarcoLocalPA">
          IDENTIFICACIÓN DE LA DISPOSICIÓN ESPECIAL
        </label>
        <input
          type="text"
          id="detalleMarcoLocalPA"
          maxlength="200"
          placeholder="Indicar autoridad, norma o disposición aplicable"
        >
      </div>

      <p id="descripcionMarcoPA" aria-live="polite">
        Completa el cuestionario para conocer las opciones disponibles.
      </p>

      <div class="revision-lista">
        <div>
          <span class="revision-punto pendiente"></span>
          <span>Validación documental y normativa</span>
          <strong id="estadoValidacionMarcoPA">Pendiente</strong>
        </div>
      </div>

      <div style="margin-top:18px;">
        <button
          type="button"
          class="btn-principal"
          id="btnGuardarMarcoPanama"
        >
          Guardar configuración
        </button>
      </div>

      <p
        id="mensajeMarcoPanama"
        role="status"
        aria-live="polite"
      ></p>

      <small>
        Resultado orientativo. La determinación definitiva requiere
        revisar la legislación panameña, las disposiciones sectoriales,
        los requerimientos regulatorios y las normas contables vigentes.
      </small>

    </div>
  `;
}


// =========================================================
// 2. MATRIZ DE ELEGIBILIDAD CONTABLE - PANAMÁ
// =========================================================

(function () {

  "use strict";

  const CLAVE_ALMACEN_PA =
    "edgar_configuracion_contable_v1";


  const MATRIZ_PANAMA = {

    marcos: {

      PA_NIIF_COMPLETAS: {
        nombre: "NIIF completas - IFRS",
        descripcion:
          "Normas Internacionales de Información Financiera completas. " +
          "Su aplicación debe corresponder al ámbito normativo, " +
          "regulatorio o contractual aplicable a la entidad."
      },

      PA_NIIF_PYMES: {
        nombre: "NIIF para las PYMES",
        descripcion:
          "Marco de información financiera para entidades que cumplen " +
          "los requisitos de aplicación de la NIIF para las PYMES " +
          "y las disposiciones correspondientes en Panamá."
      },

      PA_REGULATORIO: {
        nombre: "Criterios contables sectoriales",
        descripcion:
          "Criterios contables emitidos o requeridos por la autoridad " +
          "supervisora correspondiente, según la actividad y naturaleza " +
          "de la entidad."
      },

      PA_SECTOR_PUBLICO: {
        nombre: "Marco contable del sector público",
        descripcion:
          "Marco gubernamental y disposiciones contables aplicables " +
          "a la entidad pública, cuya determinación requiere verificar " +
          "su naturaleza y las normas emitidas por las autoridades competentes."
      },

      PA_REVISION: {
        nombre: "Revisión normativa especializada",
        descripcion:
          "Se requiere analizar la legislación, regulación, obligaciones " +
          "de información y características particulares de la entidad."
      }

    },


    camposObligatorios: [

      "paTipoEntidad",
      "paActividad",
      "paInteresPublico",
      "paRegulada",
      "paAutoridad",
      "paEmisora",
      "paControlExtranjero",
      "paConsolidacion",
      "paNormativaExtranjera",
      "paSectorPublico",
      "paCriteriosEspeciales",
      "paAuditoria"

    ],


    evaluar: function (respuestas) {

      const resultado = {

        marco: "PA_REVISION",

        nivel: "revision",

        titulo: "Revisión normativa necesaria",

        motivos: [],

        observaciones: [],

        disponibles: [],

        advertencia:
          "Esta evaluación es orientativa y no constituye " +
          "un dictamen contable o legal."

      };


      // ------------------------------------------------------
      // 2.1. ENTIDADES DEL SECTOR PÚBLICO
      // ------------------------------------------------------

      if (
        respuestas.paSectorPublico === "si" ||
        respuestas.paTipoEntidad === "entidad_publica" ||
        respuestas.paActividad === "gubernamental"
      ) {

        resultado.marco = "PA_SECTOR_PUBLICO";

        resultado.nivel = "especial";

        resultado.titulo =
          "Entidad del sector público";

        resultado.motivos.push(
          "La entidad presenta características del sector público panameño."
        );

        resultado.motivos.push(
          "Debe verificarse el marco gubernamental y las disposiciones " +
          "contables aplicables a su naturaleza institucional."
        );

        resultado.observaciones.push(
          "No debe asumirse automáticamente la aplicación de NICSP. " +
          "Es necesario confirmar las disposiciones específicas correspondientes."
        );

        resultado.disponibles = [
          "PA_SECTOR_PUBLICO",
          "PA_REVISION"
        ];

        return resultado;

      }


      // ------------------------------------------------------
      // 2.2. ENTIDADES REGULADAS
      // ------------------------------------------------------

      if (
        respuestas.paActividad === "financiera" ||
        respuestas.paActividad === "aseguradora" ||
        respuestas.paRegulada === "si" ||
        respuestas.paCriteriosEspeciales === "si"
      ) {

        resultado.marco = "PA_REGULATORIO";

        resultado.nivel = "especial";

        resultado.titulo =
          "Revisión de criterios regulatorios";

        resultado.motivos.push(
          "La actividad o condición regulatoria puede implicar " +
          "criterios contables sectoriales específicos."
        );

        resultado.motivos.push(
          "Debe verificarse la normativa de la autoridad supervisora " +
          "correspondiente."
        );

        if (
          respuestas.paAutoridad &&
          respuestas.paAutoridad !== "ninguna" &&
          respuestas.paAutoridad !== "desconoce"
        ) {

          resultado.motivos.push(
            "Autoridad supervisora declarada: " +
            respuestas.paAutoridad + "."
          );

        }

        resultado.observaciones.push(
          "La aplicación de NIIF completas u otros criterios debe " +
          "determinarse conforme a las disposiciones del regulador."
        );

        resultado.disponibles = [
          "PA_REGULATORIO",
          "PA_REVISION"
        ];

        return resultado;

      }


      // ------------------------------------------------------
      // 2.3. EMISORAS Y ENTIDADES DE INTERÉS PÚBLICO
      // ------------------------------------------------------

      if (
        respuestas.paEmisora === "si" ||
        respuestas.paInteresPublico === "si"
      ) {

        resultado.marco = "PA_REVISION";

        resultado.nivel = "revision";

        resultado.titulo =
          "Revisión por interés público o participación en el mercado";

        resultado.motivos.push(
          "La condición de emisora o de entidad de interés público " +
          "requiere verificar las disposiciones normativas aplicables."
        );

        resultado.motivos.push(
          "Debe revisarse si existen obligaciones específicas " +
          "de información financiera ante las autoridades correspondientes."
        );

        resultado.disponibles = [
          "PA_REVISION",
          "PA_NIIF_COMPLETAS"
        ];

        return resultado;

      }


      // ------------------------------------------------------
      // 2.4. INFORMACIÓN REGULATORIA DESCONOCIDA
      // ------------------------------------------------------

      if (
        respuestas.paRegulada === "desconoce" ||
        respuestas.paInteresPublico === "desconoce" ||
        respuestas.paEmisora === "desconoce" ||
        respuestas.paCriteriosEspeciales === "desconoce" ||
        respuestas.paAutoridad === "desconoce" ||
        respuestas.paNormativaExtranjera === "desconoce"
      ) {

        resultado.marco = "PA_REVISION";

        resultado.nivel = "revision";

        resultado.titulo =
          "Información normativa pendiente de verificar";

        resultado.motivos.push(
          "Existen respuestas que requieren confirmación antes " +
          "de orientar la selección del marco contable."
        );

        resultado.disponibles = [
          "PA_REVISION"
        ];

        return resultado;

      }


      // ------------------------------------------------------
      // 2.5. GRUPOS EMPRESARIALES INTERNACIONALES
      // ------------------------------------------------------

      if (
        respuestas.paControlExtranjero === "si" ||
        respuestas.paConsolidacion === "si" ||
        respuestas.paNormativaExtranjera === "si"
      ) {

        resultado.marco = "PA_REVISION";

        resultado.nivel = "revision";

        resultado.titulo =
          "Revisión de obligaciones del grupo empresarial";

        resultado.motivos.push(
          "La relación con una matriz extranjera o la participación " +
          "en estados financieros consolidados puede generar " +
          "requerimientos adicionales de información."
        );

        resultado.motivos.push(
          "Debe verificarse si existe obligación de preparar " +
          "información financiera bajo NIIF u otro marco."
        );

        resultado.observaciones.push(
          "Los requerimientos del grupo no sustituyen automáticamente " +
          "las obligaciones contables locales de la entidad."
        );

        resultado.disponibles = [
          "PA_REVISION",
          "PA_NIIF_COMPLETAS",
          "PA_NIIF_PYMES"
        ];

        return resultado;

      }


      // ------------------------------------------------------
      // 2.6. AUDITORÍA OBLIGATORIA
      // ------------------------------------------------------

      if (respuestas.paAuditoria === "si") {

        resultado.observaciones.push(
          "La entidad declara obligación de presentar estados " +
          "financieros auditados. Debe verificarse la disposición " +
          "legal o regulatoria que establece dicha obligación."
        );

      }


      if (respuestas.paAuditoria === "desconoce") {

        resultado.observaciones.push(
          "Debe confirmarse si la entidad está obligada " +
          "a presentar estados financieros auditados."
        );

      }


      // ------------------------------------------------------
      // 2.7. ENTIDAD PRIVADA SIN CONDICIONES ESPECIALES
      // ------------------------------------------------------

      resultado.marco = "PA_NIIF_PYMES";

      resultado.nivel = "general";

      resultado.titulo =
        "Orientación preliminar hacia NIIF para las PYMES";

      resultado.motivos.push(
        "Con las respuestas proporcionadas, no se identifican " +
        "condiciones especiales que indiquen inicialmente " +
        "un marco sectorial o gubernamental."
      );

      resultado.motivos.push(
        "La NIIF para las PYMES puede ser una referencia inicial, " +
        "siempre que la entidad cumpla los requisitos de aplicación " +
        "y las disposiciones vigentes en Panamá."
      );

      resultado.disponibles = [
        "PA_NIIF_PYMES",
        "PA_NIIF_COMPLETAS",
        "PA_REVISION"
      ];

      return resultado;

    }

  };


  // =========================================================
  // 3. CAPTURA Y VALIDACIÓN DEL CUESTIONARIO - PANAMÁ
  // =========================================================

  function obtenerRespuestasPanama(contenedor) {

    const respuestas = {};

    MATRIZ_PANAMA.camposObligatorios.forEach(function (id) {

      const campo = contenedor.querySelector("#" + id);

      respuestas[id] = campo
        ? campo.value.trim()
        : "";

    });

    return respuestas;

  }


  function validarCuestionarioPanama(respuestas) {

    const faltantes = [];

    MATRIZ_PANAMA.camposObligatorios.forEach(function (id) {

      if (!respuestas[id]) {
        faltantes.push(id);
      }

    });

    return {

      valido: faltantes.length === 0,

      faltantes: faltantes

    };

  }


  // =========================================================
  // 4. EVALUACIÓN DEL CUESTIONARIO - PANAMÁ
  // =========================================================

  function evaluarCuestionarioPanama(contenedor) {

    if (!contenedor) {
      return null;
    }

    const respuestas =
      obtenerRespuestasPanama(contenedor);

    const validacion =
      validarCuestionarioPanama(respuestas);

    const resultado =
      contenedor.querySelector("#resultadoElegibilidadPA");

    if (!validacion.valido) {

      if (resultado) {

        resultado.textContent =
          "Por favor, completa todos los campos obligatorios.";

      }

      return null;

    }

    const evaluacion =
      MATRIZ_PANAMA.evaluar(respuestas);

    return {

      respuestas: respuestas,

      evaluacion: evaluacion

    };

  }


  // =========================================================
  // 5. PRESENTACIÓN DEL RESULTADO - PANAMÁ
  // =========================================================

  function presentarResultadoPanama(contenedor, datos) {

    if (!contenedor || !datos) {
      return;
    }

    const resultado = contenedor.querySelector(
      "#resultadoElegibilidadPA"
    );

    const selector = contenedor.querySelector(
      "#selectorMarcoContablePA"
    );

    const detalle = contenedor.querySelector(
      "#detalleMarcoLocalPA"
    );

    const descripcion = contenedor.querySelector(
      "#descripcionMarcoPA"
    );

    const contenedorDetalle = contenedor.querySelector(
      "#contenedorMarcoLocalPA"
    );

    if (!resultado || !selector) {
      return;
    }

    const evaluacion = datos.evaluacion;

    const marco =
      MATRIZ_PANAMA.marcos[evaluacion.marco];

    if (!marco) {
      return;
    }


    // ------------------------------------------------------
    // 5.1. CARGAR ÚNICAMENTE LOS MARCOS DISPONIBLES
    // ------------------------------------------------------

    const seleccionAnterior = selector.value;

    selector.innerHTML = "";

    const opcionInicial = document.createElement("option");

    opcionInicial.value = "";

    opcionInicial.textContent =
      "Seleccionar marco contable";

    selector.appendChild(opcionInicial);


    evaluacion.disponibles.forEach(function (clave) {

      const marcoDisponible =
        MATRIZ_PANAMA.marcos[clave];

      if (!marcoDisponible) {
        return;
      }

      const opcion = document.createElement("option");

      opcion.value = clave;

      opcion.textContent =
        marcoDisponible.nombre;

      selector.appendChild(opcion);

    });


    if (
      evaluacion.disponibles.includes(seleccionAnterior)
    ) {

      selector.value = seleccionAnterior;

    } else {

      selector.value = evaluacion.marco;

    }


    // ------------------------------------------------------
    // 5.2. DESCRIPCIÓN DEL MARCO
    // ------------------------------------------------------

    if (descripcion) {

      const marcoSeleccionado =
        MATRIZ_PANAMA.marcos[selector.value];

      descripcion.textContent =
        marcoSeleccionado
          ? marcoSeleccionado.descripcion
          : marco.descripcion;

    }


    // ------------------------------------------------------
    // 5.3. DETALLE DE NORMATIVA ESPECIAL
    // ------------------------------------------------------

    if (contenedorDetalle) {

      contenedorDetalle.hidden =
        !evaluacion.disponibles.some(function (clave) {

          return (
            clave === "PA_REGULATORIO" ||
            clave === "PA_SECTOR_PUBLICO" ||
            clave === "PA_REVISION"
          );

        });

    }


    // ------------------------------------------------------
    // 5.4. PRESENTAR RESULTADO
    // ------------------------------------------------------

    resultado.innerHTML = "";

    const titulo = document.createElement("h3");

    titulo.textContent = evaluacion.titulo;

    const textoDescripcion = document.createElement("p");

    textoDescripcion.textContent = marco.descripcion;

    const lista = document.createElement("ul");

    evaluacion.motivos.forEach(function (motivo) {

      const elemento = document.createElement("li");

      elemento.textContent = motivo;

      lista.appendChild(elemento);

    });


    if (evaluacion.observaciones.length) {

      const tituloObservaciones =
        document.createElement("h4");

      tituloObservaciones.textContent =
        "Observaciones";

      const listaObservaciones =
        document.createElement("ul");

      evaluacion.observaciones.forEach(function (observacion) {

        const elemento = document.createElement("li");

        elemento.textContent = observacion;

        listaObservaciones.appendChild(elemento);

      });

      resultado.appendChild(tituloObservaciones);

      resultado.appendChild(listaObservaciones);

    }


    const advertencia = document.createElement("p");

    advertencia.textContent =
      evaluacion.advertencia;

    resultado.appendChild(titulo);

    resultado.appendChild(textoDescripcion);

    resultado.appendChild(lista);

    resultado.appendChild(advertencia);

    resultado.dataset.marco = evaluacion.marco;

    resultado.dataset.nivel = evaluacion.nivel;

  }


  // =========================================================
  // 6. ALMACENAMIENTO Y RECUPERACIÓN - PANAMÁ
  // =========================================================

  function obtenerClaveEmpresaPanama() {

    const empresa =
      document.getElementById("selectorEmpresa");

    if (!empresa || !empresa.value.trim()) {
      return null;
    }

    return "PA_" + empresa.value.trim();

  }


  function leerAlmacenPanama() {

    try {

      return JSON.parse(
        localStorage.getItem(CLAVE_ALMACEN_PA) || "{}"
      );

    } catch (error) {

      console.error(
        "EDGAR Panamá: error al leer la configuración.",
        error
      );

      return {};

    }

  }


  function guardarConfiguracionPanama(datos) {

    const claveEmpresa =
      obtenerClaveEmpresaPanama();

    if (!claveEmpresa || !datos) {
      return false;
    }

    const almacenamiento =
      leerAlmacenPanama();

    const selectorMarco =
      document.getElementById("selectorMarcoContablePA");

    const marcoSeleccionado =
      selectorMarco ? selectorMarco.value : "";

    if (
      !datos.evaluacion.disponibles.includes(marcoSeleccionado)
    ) {
      return false;
    }

    const detalle =
      document.getElementById("detalleMarcoLocalPA");

    almacenamiento[claveEmpresa] = {

      pais: "PA",

      cuestionarioPanama: datos.respuestas,

      marcoContable: marcoSeleccionado,

      nombreMarco:
        MATRIZ_PANAMA.marcos[marcoSeleccionado].nombre,

      nivelElegibilidad:
        datos.evaluacion.nivel,

      tituloElegibilidad:
        datos.evaluacion.titulo,

      detalleMarcoLocal: detalle
        ? detalle.value.trim()
        : "",

      validacionLegal: false,

      estado: "pendiente_validacion",

      fechaActualizacion: new Date().toISOString()

    };


    try {

      localStorage.setItem(
        CLAVE_ALMACEN_PA,
        JSON.stringify(almacenamiento)
      );

      return true;

    } catch (error) {

      console.error(
        "EDGAR Panamá: error al guardar la configuración.",
        error
      );

      return false;

    }

  }


  function cargarConfiguracionPanama(contenedor) {

    const claveEmpresa =
      obtenerClaveEmpresaPanama();

    if (!claveEmpresa || !contenedor) {
      return null;
    }

    const almacenamiento =
      leerAlmacenPanama();

    const configuracion =
      almacenamiento[claveEmpresa];

    const mensaje = contenedor.querySelector(
      "#mensajeMarcoPanama"
    );

    if (mensaje) {
      mensaje.textContent = "";
    }

    if (!configuracion || !configuracion.cuestionarioPanama) {

      const estado = contenedor.querySelector(
        "#estadoValidacionMarcoPA"
      );

      if (estado) {
        estado.textContent = "Pendiente";
      }

      return null;

    }


    // RECUPERAR RESPUESTAS

    MATRIZ_PANAMA.camposObligatorios.forEach(function (id) {

      const campo =
        contenedor.querySelector("#" + id);

      if (campo) {

        campo.value =
          configuracion.cuestionarioPanama[id] || "";

      }

    });


    const detalle = contenedor.querySelector(
      "#detalleMarcoLocalPA"
    );

    if (detalle) {

      detalle.value =
        configuracion.detalleMarcoLocal || "";

    }


    const evaluacion =
      MATRIZ_PANAMA.evaluar(
        configuracion.cuestionarioPanama
      );

    const datos = {

      respuestas: configuracion.cuestionarioPanama,

      evaluacion: evaluacion

    };


    presentarResultadoPanama(contenedor, datos);


    // RESTAURAR MARCO GUARDADO SI SIGUE DISPONIBLE

    const selector = contenedor.querySelector(
      "#selectorMarcoContablePA"
    );

    if (
      selector &&
      evaluacion.disponibles.includes(
        configuracion.marcoContable
      )
    ) {

      selector.value =
        configuracion.marcoContable;

    }


    if (selector) {

      const evento =
        new Event("change", { bubbles: true });

      selector.dispatchEvent(evento);

    }


    const estado = contenedor.querySelector(
      "#estadoValidacionMarcoPA"
    );

    if (estado) {
      estado.textContent = "Pendiente";
    }

    return datos;

  }


  // =========================================================
  // 7. EVENTOS DEL CUESTIONARIO - PANAMÁ
  // =========================================================

  function conectarEventosPanama(contenedor) {

    if (!contenedor) {
      return;
    }

    const botonGuardar = contenedor.querySelector(
      "#btnGuardarMarcoPanama"
    );

    const selectorMarco = contenedor.querySelector(
      "#selectorMarcoContablePA"
    );

    const mensaje = contenedor.querySelector(
      "#mensajeMarcoPanama"
    );


    // ------------------------------------------------------
    // 7.1. EVALUACIÓN AUTOMÁTICA
    // ------------------------------------------------------

    contenedor
      .querySelectorAll("#cuestionarioPanama [data-pa]")
      .forEach(function (campo) {

        if (campo.dataset.eventoConectado === "true") {
          return;
        }

        campo.addEventListener("change", function () {

          const datos =
            evaluarCuestionarioPanama(contenedor);

          if (datos) {
            presentarResultadoPanama(contenedor, datos);
          }

        });

        campo.addEventListener("input", function () {

          const datos =
            evaluarCuestionarioPanama(contenedor);

          if (datos) {
            presentarResultadoPanama(contenedor, datos);
          }

        });

        campo.dataset.eventoConectado = "true";

      });


    // ------------------------------------------------------
    // 7.2. GUARDAR CONFIGURACIÓN
    // ------------------------------------------------------

    if (
      botonGuardar &&
      botonGuardar.dataset.eventoConectado !== "true"
    ) {

      botonGuardar.addEventListener("click", function () {

        const datos =
          evaluarCuestionarioPanama(contenedor);

        if (!datos) {

          if (mensaje) {

            mensaje.textContent =
              "Completa todos los campos obligatorios antes de guardar.";

          }

          return;

        }


        presentarResultadoPanama(contenedor, datos);


        const selector =
          contenedor.querySelector("#selectorMarcoContablePA");

        if (!selector || !selector.value) {

          if (mensaje) {

            mensaje.textContent =
              "Selecciona un marco contable disponible.";

          }

          return;

        }


        const guardado =
          guardarConfiguracionPanama(datos);


        if (guardado) {

          const estado = contenedor.querySelector(
            "#estadoValidacionMarcoPA"
          );

          if (estado) {
            estado.textContent = "Pendiente";
          }

          if (mensaje) {

            mensaje.textContent =
              "Configuración contable de Panamá guardada correctamente. " +
              "La clasificación permanece pendiente de validación documental y normativa.";

          }

          console.log(
            "EDGAR Panamá: configuración guardada.",
            datos
          );

        } else {

          if (mensaje) {

            mensaje.textContent =
              "No fue posible guardar la configuración. Verifica la empresa seleccionada y el marco contable.";

          }

        }

      });

      botonGuardar.dataset.eventoConectado = "true";

    }


    // ------------------------------------------------------
    // 7.3. CAMBIO DE MARCO CONTABLE
    // ------------------------------------------------------

    if (
      selectorMarco &&
      selectorMarco.dataset.eventoConectado !== "true"
    ) {

      selectorMarco.addEventListener("change", function () {

        const marco =
          MATRIZ_PANAMA.marcos[selectorMarco.value];

        const descripcion = contenedor.querySelector(
          "#descripcionMarcoPA"
        );

        if (descripcion && marco) {

          descripcion.textContent =
            marco.descripcion;

        }

      });

      selectorMarco.dataset.eventoConectado = "true";

    }

  }


  // =========================================================
  // 8. MONTAJE DEL CUESTIONARIO
  // =========================================================

  let contenedorActivoPA = null;


  function montarPanama(contenedor) {

    const destino =
      typeof contenedor === "string"
        ? document.getElementById(contenedor)
        : contenedor;

    if (!destino) {

      console.error(
        "EDGAR Panamá: no se encontró el contenedor."
      );

      return false;

    }

    contenedorActivoPA = destino;


    if (!destino.querySelector("#cuestionarioPanama")) {

      destino.insertAdjacentHTML(
        "beforeend",
        crearCuestionarioPanama()
      );

    }


    const cuestionario =
      destino.querySelector("#cuestionarioPanama");

    if (cuestionario) {
      cuestionario.hidden = false;
    }


    conectarEventosPanama(destino);

    cargarConfiguracionPanama(destino);

    return true;

  }


  // =========================================================
  // 9. MOSTRAR Y OCULTAR
  // =========================================================

  function mostrarPanama() {

    const contenedor =
      contenedorActivoPA ||
      document.getElementById("contenedorCuestionarioPA");

    if (!contenedor) {
      return;
    }

    const cuestionario =
      contenedor.querySelector("#cuestionarioPanama");

    if (cuestionario) {

      cuestionario.hidden = false;

      cargarConfiguracionPanama(contenedor);

    }

  }


  function ocultarPanama() {

    const contenedor =
      contenedorActivoPA ||
      document.getElementById("contenedorCuestionarioPA");

    if (!contenedor) {
      return;
    }

    const cuestionario =
      contenedor.querySelector("#cuestionarioPanama");

    if (cuestionario) {
      cuestionario.hidden = true;
    }

  }


  // =========================================================
  // 10. API PÚBLICA DEL MÓDULO PANAMÁ
  // =========================================================

  window.EdgarContadorPanama = Object.freeze({

    montar: montarPanama,

    mostrar: mostrarPanama,

    ocultar: ocultarPanama,

    evaluar: function () {

      const contenedor =
        contenedorActivoPA ||
        document.getElementById("contenedorCuestionarioPA");

      return evaluarCuestionarioPanama(contenedor);

    },

    guardar: function () {

      const contenedor =
        contenedorActivoPA ||
        document.getElementById("contenedorCuestionarioPA");

      const datos =
        evaluarCuestionarioPanama(contenedor);

      if (!datos) {
        return false;
      }

      presentarResultadoPanama(contenedor, datos);

      return guardarConfiguracionPanama(datos);

    },

    cargar: function () {

      const contenedor =
        contenedorActivoPA ||
        document.getElementById("contenedorCuestionarioPA");

      return cargarConfiguracionPanama(contenedor);

    },

    obtenerRespuestas: function () {

      const contenedor =
        contenedorActivoPA ||
        document.getElementById("contenedorCuestionarioPA");

      return contenedor
        ? obtenerRespuestasPanama(contenedor)
        : {};

    },

    obtenerMarcos: function () {

      return MATRIZ_PANAMA.marcos;

    }

  });


  console.log(
    "EDGAR Panamá: módulo contable cargado correctamente."
  );


})();
