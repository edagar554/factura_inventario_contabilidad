
  // ----------------------------------------------------------
  // 6. CONSTRUCCIÓN DEL CUESTIONARIO MEXICANO
  // ----------------------------------------------------------

  function crearCuestionarioMexico() {
    return `
      <div id="cuestionarioMexico" hidden>

        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
            <h3>Cuestionario de elegibilidad - México</h3>
          </div>
          <span class="estado-modulo">Evaluación preliminar</span>
        </div>

        <p>
          Responde con información de la entidad y sus actividades.
          El resultado ofrecerá una orientación preliminar sobre el
          marco de información financiera aplicable en México.
        </p>

        <h4>A. Naturaleza de la entidad</h4>

        <div class="filtro-campo">
          <label for="mxTipoEntidad">
            Tipo de entidad
          </label>
          <select id="mxTipoEntidad" data-mx>
            <option value="">Seleccionar tipo</option>
            <option value="persona_fisica">Persona física con actividad empresarial</option>
            <option value="persona_moral">Persona moral</option>
            <option value="entidad_publica">Entidad del sector público</option>
            <option value="otra">Otra figura jurídica</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="mxActividad">
            Actividad económica principal
          </label>
          <select id="mxActividad" data-mx>
            <option value="">Seleccionar actividad</option>
            <option value="comercio">Comercio</option>
            <option value="servicios">Servicios</option>
            <option value="manufactura">Manufactura</option>
            <option value="construccion">Construcción</option>
            <option value="financiera">Servicios financieros</option>
            <option value="aseguradora">Seguros y fianzas</option>
            <option value="gubernamental">Administración pública</option>
            <option value="otra">Otra actividad</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="mxInteresPublico">
            ¿La entidad tiene obligación pública de rendir cuentas
            conforme al marco normativo aplicable?
          </label>
          <select id="mxInteresPublico" data-mx>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <h4>B. Regulación y supervisión</h4>

        <div class="filtro-campo">
          <label for="mxRegulada">
            ¿La entidad está sujeta a supervisión de una autoridad
            reguladora mexicana?
          </label>
          <select id="mxRegulada" data-mx>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="mxAutoridad">
            Autoridad o institución supervisora
          </label>
          <select id="mxAutoridad" data-mx>
            <option value="">Seleccionar autoridad</option>
            <option value="CNBV">CNBV</option>
            <option value="CNSF">CNSF</option>
            <option value="CONSAR">CONSAR</option>
            <option value="BANXICO">Banco de México</option>
            <option value="otra">Otra autoridad</option>
            <option value="ninguna">Ninguna</option>
            <option value="desconoce">Desconoce</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="mxEmisora">
            ¿La entidad emite valores inscritos en el mercado
            público de valores?
          </label>
          <select id="mxEmisora" data-mx>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <h4>C. Vínculos empresariales internacionales</h4>

        <div class="filtro-campo">
          <label for="mxControlExtranjero">
            ¿La entidad es subsidiaria de una empresa extranjera?
          </label>
          <select id="mxControlExtranjero" data-mx>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="mxConsolidacion">
            ¿La entidad forma parte de un grupo empresarial que
            prepara estados financieros consolidados?
          </label>
          <select id="mxConsolidacion" data-mx>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="mxNormativaExtranjera">
            ¿La matriz o el grupo empresarial exige reportes
            financieros bajo NIIF (IFRS)?
          </label>
          <select id="mxNormativaExtranjera" data-mx>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <h4>D. Condiciones especiales de información financiera</h4>

        <div class="filtro-campo">
          <label for="mxSectorPublico">
            ¿La entidad pertenece al sector público mexicano?
          </label>
          <select id="mxSectorPublico" data-mx>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="mxCriteriosEspeciales">
            ¿Está obligada a utilizar criterios contables
            especiales emitidos por una autoridad supervisora?
          </label>
          <select id="mxCriteriosEspeciales" data-mx>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="mxAuditoria">
            ¿Está obligada a presentar estados financieros
            auditados por disposición legal o regulatoria?
          </label>
          <select id="mxAuditoria" data-mx>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <div id="resultadoElegibilidadMX"
             class="revision-lista"
             aria-live="polite"
             style="margin-top:18px;">
          <p>
            Completa las preguntas para obtener una orientación
            sobre el marco financiero aplicable.
          </p>
        </div>

        <div class="filtro-campo" style="margin-top:18px;">
          <label for="selectorMarcoContableMX">
            MARCO DE INFORMACIÓN FINANCIERA PROPUESTO
          </label>
          <select id="selectorMarcoContableMX">
            <option value="">Completa primero el cuestionario</option>
          </select>
        </div>

        <div class="filtro-campo" id="contenedorMarcoLocalMX" hidden>
          <label for="detalleMarcoLocalMX">
            IDENTIFICACIÓN DE LA DISPOSICIÓN ESPECIAL
          </label>
          <input
            type="text"
            id="detalleMarcoLocalMX"
            maxlength="200"
            placeholder="Indicar autoridad, norma o disposición aplicable"
          >
        </div>

        <p id="descripcionMarcoMX" aria-live="polite">
          Completa el cuestionario para conocer las opciones disponibles.
        </p>

        <div class="revision-lista">
          <div>
            <span class="revision-punto pendiente"></span>
            <span>Validación documental y normativa</span>
            <strong id="estadoValidacionMarcoMX">Pendiente</strong>
          </div>
        </div>

        <div style="margin-top:18px;">
          <button
            type="button"
            class="btn-principal"
            id="btnGuardarMarcoMexico"
          >
            Guardar configuración
          </button>
        </div>

        <p id="mensajeMarcoMexico"
           role="status"
           aria-live="polite"></p>

        <small>
          Resultado orientativo. La determinación definitiva requiere
          revisar la legislación mexicana, las disposiciones sectoriales
          y las Normas de Información Financiera vigentes.
        </small>

      </div>
    `;
  }

/* =========================================================
   MATRIZ DE ELEGIBILIDAD CONTABLE - MÉXICO
   ========================================================= */

const MATRIZ_MEXICO = {

  marcos: {
    MX_NIF_CINIF: {
      nombre: "NIF mexicanas - CINIF",
      descripcion:
        "Marco general de Normas de Información Financiera mexicanas para entidades privadas, según su ámbito de aplicación."
    },

    MX_REGULATORIO: {
      nombre: "Criterios contables sectoriales",
      descripcion:
        "Criterios emitidos por la autoridad reguladora correspondiente, que pueden complementar o prevalecer según la normativa aplicable."
    },

    MX_GUBERNAMENTAL: {
      nombre: "Contabilidad gubernamental - LGCG / CONAC",
      descripcion:
        "Marco de contabilidad gubernamental aplicable a las entidades públicas conforme a su naturaleza y legislación."
    },

    MX_IFRS: {
      nombre: "NIIF (IFRS)",
      descripcion:
        "Normas Internacionales de Información Financiera cuando exista una obligación normativa, regulatoria o una base válida para su aplicación."
    },

    MX_REVISION: {
      nombre: "Revisión normativa especializada",
      descripcion:
        "Se requiere analizar la legislación, regulación y características particulares de la entidad antes de determinar el marco aplicable."
    }
  },

  camposObligatorios: [
    "mxTipoEntidad",
    "mxActividad",
    "mxInteresPublico",
    "mxRegulada",
    "mxAutoridad",
    "mxEmisora",
    "mxControlExtranjero",
    "mxConsolidacion",
    "mxNormativaExtranjera",
    "mxSectorPublico",
    "mxCriteriosEspeciales",
    "mxAuditoria"
  ],

  evaluar: function (respuestas) {

    const resultado = {
      marco: "MX_REVISION",
      nivel: "revision",
      titulo: "Revisión normativa necesaria",
      motivos: [],
      advertencia:
        "Esta evaluación es orientativa y no constituye un dictamen contable o legal."
    };

    // 1. Entidades del sector público
    if (
      respuestas.mxSectorPublico === "si" ||
      respuestas.mxTipoEntidad === "entidad_publica" ||
      respuestas.mxActividad === "gubernamental"
    ) {
      resultado.marco = "MX_GUBERNAMENTAL";
      resultado.nivel = "especial";
      resultado.titulo = "Contabilidad gubernamental";

      resultado.motivos.push(
        "La entidad presenta características del sector público."
      );

      resultado.motivos.push(
        "Se debe revisar la Ley General de Contabilidad Gubernamental y las disposiciones del CONAC que correspondan."
      );

      return resultado;
    }

    // 2. Entidades financieras o aseguradoras
    if (
      respuestas.mxActividad === "financiera" ||
      respuestas.mxActividad === "aseguradora" ||
      respuestas.mxRegulada === "si" ||
      respuestas.mxCriteriosEspeciales === "si"
    ) {
      resultado.marco = "MX_REGULATORIO";
      resultado.nivel = "especial";
      resultado.titulo = "Revisión de criterios regulatorios";

      resultado.motivos.push(
        "La actividad o condición regulatoria puede implicar criterios contables sectoriales específicos."
      );

      if (respuestas.mxAutoridad !== "ninguna") {
        resultado.motivos.push(
          "Debe verificarse la normativa emitida por la autoridad reguladora correspondiente."
        );
      }

      return resultado;
    }

    // 3. Emisoras o entidades con interés público
    if (
      respuestas.mxEmisora === "si" ||
      respuestas.mxInteresPublico === "si"
    ) {
      resultado.marco = "MX_REVISION";
      resultado.nivel = "revision";
      resultado.titulo = "Revisión por interés público";

      resultado.motivos.push(
        "La condición de emisora o de entidad de interés público exige verificar las disposiciones aplicables."
      );

      resultado.motivos.push(
        "No se debe asumir automáticamente que corresponde aplicar NIIF; es necesario revisar las reglas del mercado y del regulador."
      );

      return resultado;
    }

    // 4. Operaciones con grupos empresariales extranjeros
    if (
      respuestas.mxControlExtranjero === "si" ||
      respuestas.mxConsolidacion === "si" ||
      respuestas.mxNormativaExtranjera === "si"
    ) {
      resultado.marco = "MX_REVISION";
      resultado.nivel = "revision";
      resultado.titulo = "Revisión de obligaciones del grupo empresarial";

      resultado.motivos.push(
        "La relación con una entidad extranjera o la participación en estados financieros consolidados puede generar requisitos adicionales de información."
      );

      resultado.motivos.push(
        "Debe verificarse si existe obligación de preparar información bajo NIIF u otro marco, sin asumir que sustituye automáticamente las NIF mexicanas."
      );

      return resultado;
    }

    // 5. Información desconocida o incompleta
    if (
      respuestas.mxRegulada === "desconoce" ||
      respuestas.mxInteresPublico === "desconoce" ||
      respuestas.mxEmisora === "desconoce" ||
      respuestas.mxNormativaExtranjera === "desconoce" ||
      respuestas.mxCriteriosEspeciales === "desconoce" ||
      respuestas.mxAutoridad === "desconoce"
    ) {
      resultado.marco = "MX_REVISION";
      resultado.nivel = "revision";
      resultado.titulo = "Información pendiente de verificar";

      resultado.motivos.push(
        "Existen respuestas que requieren confirmación antes de orientar la selección del marco contable."
      );

      return resultado;
    }

    // 6. Entidad privada ordinaria
    resultado.marco = "MX_NIF_CINIF";
    resultado.nivel = "general";
    resultado.titulo = "NIF mexicanas - CINIF";

    resultado.motivos.push(
      "Con las respuestas proporcionadas, no se identifican condiciones especiales que indiquen otro marco como primera referencia."
    );

    resultado.motivos.push(
      "Las NIF mexicanas emitidas por el CINIF constituyen la referencia general que debe revisarse para la entidad."
    );

    return resultado;
  }

};

/* =========================================================
   CAPTURA Y VALIDACIÓN DEL CUESTIONARIO - MÉXICO
   ========================================================= */

function obtenerRespuestasMexico(contenedor) {

  const respuestas = {};

  MATRIZ_MEXICO.camposObligatorios.forEach(function (id) {

    const campo = contenedor.querySelector("#" + id);

    respuestas[id] = campo
      ? campo.value.trim()
      : "";

  });

  return respuestas;
}


function validarCuestionarioMexico(respuestas) {

  const faltantes = [];

  MATRIZ_MEXICO.camposObligatorios.forEach(function (id) {

    if (!respuestas[id]) {
      faltantes.push(id);
    }

  });

  return {
    valido: faltantes.length === 0,
    faltantes: faltantes
  };

}


function evaluarCuestionarioMexico(contenedor) {

  const respuestas = obtenerRespuestasMexico(contenedor);

  const validacion = validarCuestionarioMexico(respuestas);

  const resultado = contenedor.querySelector(
    "#resultadoElegibilidadMX"
  );

  if (!validacion.valido) {

    if (resultado) {
      resultado.textContent =
        "Por favor, completa todos los campos obligatorios.";
    }

    return null;
  }

  const evaluacion = MATRIZ_MEXICO.evaluar(respuestas);

  return {
    respuestas: respuestas,
    evaluacion: evaluacion
  };

}


/* =========================================================
   PRESENTACIÓN DEL RESULTADO - MÉXICO
   ========================================================= */


function presentarResultadoMexico(contenedor, datos) {

  const resultado = contenedor.querySelector(
    "#resultadoElegibilidadMX"
  );

  const selector = contenedor.querySelector(
    "#selectorMarcoContableMX"
  );

  const detalle = contenedor.querySelector(
    "#detalleMarcoLocalMX"
  );

  const descripcion = contenedor.querySelector(
    "#descripcionMarcoMX"
  );

  const contenedorDetalle = contenedor.querySelector(
    "#contenedorMarcoLocalMX"
  );

  if (!resultado || !selector || !detalle) {
    return;
  }

  const evaluacion = datos.evaluacion;

  const marco = MATRIZ_MEXICO.marcos[evaluacion.marco];

  if (!marco) {
    return;
  }

  // CARGAR LAS OPCIONES DE LOS MARCOS CONTABLES
  selector.innerHTML = "";

  Object.keys(MATRIZ_MEXICO.marcos).forEach(function (clave) {

    const opcion = document.createElement("option");

    opcion.value = clave;
    opcion.textContent = MATRIZ_MEXICO.marcos[clave].nombre;

    selector.appendChild(opcion);

  });

  selector.value = evaluacion.marco;

  // MOSTRAR DESCRIPCIÓN DEL MARCO
  if (descripcion) {
    descripcion.textContent = marco.descripcion;
  }

  // EL CAMPO DE DETALLE QUEDA PARA CAPTURA MANUAL
  detalle.value = "";

  if (contenedorDetalle) {
    contenedorDetalle.hidden =
      evaluacion.marco !== "MX_REGULATORIO" &&
      evaluacion.marco !== "MX_REVISION";
  }

  // PRESENTAR RESULTADO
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

  const advertencia = document.createElement("p");
  advertencia.textContent = evaluacion.advertencia;

  resultado.appendChild(titulo);
  resultado.appendChild(textoDescripcion);
  resultado.appendChild(lista);
  resultado.appendChild(advertencia);

  resultado.dataset.marco = evaluacion.marco;
  resultado.dataset.nivel = evaluacion.nivel;

}

/* =========================================================
   ALMACENAMIENTO Y RECUPERACIÓN - MÉXICO
   ========================================================= */

const CLAVE_ALMACEN_MX = "edgar_configuracion_contable_v1";


function obtenerClaveEmpresaMexico() {

  const empresa = document.getElementById("selectorEmpresa");

  if (!empresa || !empresa.value.trim()) {
    return null;
  }

  return "MX_" + empresa.value.trim();

}


function leerAlmacenMexico() {

  try {

    return JSON.parse(
      localStorage.getItem(CLAVE_ALMACEN_MX) || "{}"
    );

  } catch (error) {

    console.error(
      "Error al leer la configuración mexicana:",
      error
    );

    return {};

  }

}


function guardarConfiguracionMexico(datos) {

  const claveEmpresa = obtenerClaveEmpresaMexico();

  if (!claveEmpresa || !datos) {
    return false;
  }

  const almacenamiento = leerAlmacenMexico();

  almacenamiento[claveEmpresa] = {

    pais: "MX",

    cuestionarioMexico: datos.respuestas,

    marcoContable: datos.evaluacion.marco,

    nivelElegibilidad: datos.evaluacion.nivel,

    tituloElegibilidad: datos.evaluacion.titulo,

    fechaActualizacion: new Date().toISOString()

  };

  try {

    localStorage.setItem(
      CLAVE_ALMACEN_MX,
      JSON.stringify(almacenamiento)
    );

    return true;

  } catch (error) {

    console.error(
      "Error al guardar la configuración mexicana:",
      error
    );

    return false;

  }

}


function cargarConfiguracionMexico(contenedor) {

  const claveEmpresa = obtenerClaveEmpresaMexico();

  if (!claveEmpresa || !contenedor) {
    return null;
  }

  const almacenamiento = leerAlmacenMexico();

  const configuracion = almacenamiento[claveEmpresa];

  if (!configuracion || !configuracion.cuestionarioMexico) {
    return null;
  }

  MATRIZ_MEXICO.camposObligatorios.forEach(function (id) {

    const campo = contenedor.querySelector("#" + id);

    if (campo) {
      campo.value =
        configuracion.cuestionarioMexico[id] || "";
    }

  });

  const evaluacion = MATRIZ_MEXICO.evaluar(
    configuracion.cuestionarioMexico
  );

  const datos = {
    respuestas: configuracion.cuestionarioMexico,
    evaluacion: evaluacion
  };

  presentarResultadoMexico(contenedor, datos);

  return datos;

}

/* =========================================================
   EVENTOS, MONTAJE Y API - MÉXICO
   ========================================================= */

function conectarEventosMexico(contenedor) {

  const botonGuardar = contenedor.querySelector(
    "#btnGuardarMarcoMexico"
  );

  const selectorMarco = contenedor.querySelector(
    "#selectorMarcoContableMX"
  );

  const mensaje = contenedor.querySelector(
    "#mensajeMarcoMexico"
  );

  // EVITAR DUPLICAR EVENTOS
  if (botonGuardar && !botonGuardar.dataset.eventoConectado) {

    botonGuardar.addEventListener("click", function () {

      const datos = evaluarCuestionarioMexico(contenedor);

      if (!datos) {
        return;
      }

      presentarResultadoMexico(contenedor, datos);

      const guardado = guardarConfiguracionMexico(datos);

      if (mensaje) {

        mensaje.textContent = guardado
          ? "Configuración contable de México guardada correctamente."
          : "No fue posible guardar la configuración. Verifica la empresa seleccionada.";

      }

    });

    botonGuardar.dataset.eventoConectado = "true";

  }

  // ACTUALIZAR DESCRIPCIÓN DEL MARCO SELECCIONADO
  if (selectorMarco && !selectorMarco.dataset.eventoConectado) {

    selectorMarco.addEventListener("change", function () {

      const marco = MATRIZ_MEXICO.marcos[selectorMarco.value];

      const detalle = contenedor.querySelector(
        "#detalleMarcoLocalMX"
      );

      if (detalle && marco) {
        detalle.textContent = marco.descripcion;
      }

    });

    selectorMarco.dataset.eventoConectado = "true";

  }

}


// =========================================================
// MONTAJE DEL CUESTIONARIO
// =========================================================

function montarMexico(contenedor) {

  if (!contenedor) {
    return;
  }

  if (!contenedor.querySelector("#cuestionarioMexico")) {

    contenedor.insertAdjacentHTML(
      "beforeend",
      crearCuestionarioMexico()
    );

  }

  mostrarMexico(contenedor);

  conectarEventosMexico(contenedor);

  cargarConfiguracionMexico(contenedor);

}


// =========================================================
// MOSTRAR Y OCULTAR
// =========================================================

function mostrarMexico(contenedor) {

  if (!contenedor) {
    return;
  }

  const cuestionario = contenedor.querySelector(
    "#cuestionarioMexico"
  );

  if (cuestionario) {
    cuestionario.hidden = false;
  }

}


function ocultarMexico(contenedor) {

  if (!contenedor) {
    return;
  }

  const cuestionario = contenedor.querySelector(
    "#cuestionarioMexico"
  );

  if (cuestionario) {
    cuestionario.hidden = true;
  }

}


// =========================================================
// API PÚBLICA DEL MÓDULO MÉXICO
// =========================================================

window.EdgarContadorMexico = Object.freeze({

  montar: montarMexico,

  mostrar: function () {
    mostrarMexico(
      document.getElementById("contenedorCuestionarioMX")
    );
  },

  ocultar: function () {
    ocultarMexico(
      document.getElementById("contenedorCuestionarioMX")
    );
  },

  evaluar: function () {
    return evaluarCuestionarioMexico(
      document.getElementById("contenedorCuestionarioMX")
    );
  },

  guardar: function () {

    const contenedor = document.getElementById(
      "contenedorCuestionarioMX"
    );

    const datos = evaluarCuestionarioMexico(contenedor);

    if (!datos) {
      return false;
    }

    presentarResultadoMexico(contenedor, datos);

    return guardarConfiguracionMexico(datos);

  },

  cargar: function () {
    return cargarConfiguracionMexico(
      document.getElementById("contenedorCuestionarioMX")
    );
  },

  obtenerRespuestas: function () {
    return obtenerRespuestasMexico(
      document.getElementById("contenedorCuestionarioMX")
    );
  },

  obtenerMarcos: function () {
    return MATRIZ_MEXICO.marcos;
  }

});



window.EdgarContadorMexico = Object.freeze({
  montar: function (contenedor) {
    montarMexico(contenedor);
    return true;
  },
  mostrar: function () {
    const cuestionario = document.getElementById("cuestionarioMexico");
    if (cuestionario) cuestionario.hidden = false;
  },
  ocultar: function () {
    const cuestionario = document.getElementById("cuestionarioMexico");
    if (cuestionario) cuestionario.hidden = true;
  },
  cargar: function () {
    const contenedor = document.getElementById("contenedorCuestionarioMX");
    if (contenedor && typeof cargarConfiguracionMexico === "function") {
      cargarConfiguracionMexico(contenedor);
    }
  }
});
