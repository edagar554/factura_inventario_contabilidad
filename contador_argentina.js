// ----------------------------------------------------------
// 7. CONSTRUCCIÓN DEL CUESTIONARIO - ARGENTINA
// ----------------------------------------------------------

function crearCuestionarioArgentina() {
  return `
    <div id="cuestionarioArgentina" hidden>

      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
          <h3>Cuestionario de elegibilidad - Argentina</h3>
        </div>
        <span class="estado-modulo">Evaluación preliminar</span>
      </div>

      <p>
        Responde con la información de la entidad y sus estados contables en
        pesos argentinos (ARS). Esta guía está pensada para ser clara en
        cualquier nivel de experiencia y ofrece una orientación preliminar sujeta a
        revisión normativa y documental en Argentina.
      </p>

      <h4>A. Condiciones de alcance mayor / reporte público</h4>

      <div class="filtro-campo">
        <label for="arEntidadPublica">
          ¿La entidad hace oferta pública de sus acciones o títulos de deuda en mercados regulados de Argentina o del exterior?
        </label>
        <select id="arEntidadPublica" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Identifica sociedades o entidades sujetas a régimen de oferta pública y mayor exigencia de información.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="arInteresPublico">
          ¿La entidad tiene interés público o supervisión regulatoria especial (por ejemplo, entidades financieras, seguros, capitalización o ahorro)?
        </label>
        <select id="arInteresPublico" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <p><strong>Dimensión de la entidad</strong></p>

      <div class="filtro-campo">
        <label for="arEmpleados">
          Promedio de empleados del período anterior
        </label>
        <input
          type="number"
          id="arEmpleados"
          data-ar
          min="0"
          step="1"
          placeholder="Ejemplo: 40"
        >
        <small>
          Registra el promedio de trabajadores del último período contable evaluado.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="arActivosARS">
          Activos totales (ARS)
        </label>
        <input
          type="number"
          id="arActivosARS"
          data-ar
          min="0"
          step="0.01"
          placeholder="Ejemplo: 150000000"
        >
        <small>
          Indica el total del activo en pesos argentinos (ARS) conforme a los estados contables.
        </small>
      </div>

      <p><strong>Vínculos y operaciones internacionales / de grupo</strong></p>

      <div class="filtro-campo">
        <label for="arVinculoMatriz">
          ¿Es subsidiaria, controlada, matriz o sucursal vinculada a una entidad que aplica NIIF plenas o normas de reporte completo?
        </label>
        <select id="arVinculoMatriz" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="arVinculoGrupo">
          ¿Forma parte de un grupo económico en Argentina o en el exterior con políticas contables corporativas unificadas?
        </label>
        <select id="arVinculoGrupo" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="arAsociadaExterna">
          ¿Tiene relación de control, control conjunto o influencia significativa con entidades sujetas a reporte completo?
        </label>
        <select id="arAsociadaExterna" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="arImportaciones">
          ¿Las importaciones o compras en el exterior representan más del 50 % del total de compras?
        </label>
        <select id="arImportaciones" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="arExportaciones">
          ¿Las exportaciones o ventas al exterior representan más del 50 % del total de ingresos/ventas?
        </label>
        <select id="arExportaciones" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <h4>B. Condiciones de escala reducida / marco simplificado</h4>

      <div class="filtro-campo">
        <label for="arInversiones">
          ¿La entidad posee inversiones en sociedades controladas, negocios conjuntos o asociadas?
        </label>
        <select id="arInversiones" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="arEstadosConsolidados">
          ¿Debe preparar o integrar estados contables consolidados?
        </label>
        <select id="arEstadosConsolidados" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="arPagosAcciones">
          ¿Realiza operaciones de pagos basados en acciones o instrumentos de participación?
        </label>
        <select id="arPagosAcciones" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="arBeneficiosDefinidos">
          ¿Mantiene planes de beneficios a los empleados de beneficios definidos?
        </label>
        <select id="arBeneficiosDefinidos" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="arCooperativa">
          ¿Es una cooperativa, mutual o entidad sin fines de lucro con régimen especial?
        </label>
        <select id="arCooperativa" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="arSector">
          Sector económico principal
        </label>
        <select id="arSector" data-ar>
          <option value="">Seleccionar sector</option>
          <option value="manufactura">Industria / Manufactura</option>
          <option value="servicios">Servicios</option>
          <option value="comercio">Comercio</option>
          <option value="otros">Otros sectores</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="arIngresosARS">
          Ingresos / ventas anuales ordinarias (ARS)
        </label>
        <input
          type="number"
          id="arIngresosARS"
          data-ar
          min="0"
          step="0.01"
          placeholder="Ejemplo: 50000000"
        >
        <small>
          Ingresa los ingresos anuales en ARS para evaluar el tamaño operativo de la entidad.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="arEmpresaNueva">
          ¿Es una entidad nueva con menos de tres años de operación?
        </label>
        <select id="arEmpresaNueva" data-ar>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Activa una nota de revisión inicial; no define por sí sola el marco final.
        </small>
      </div>

      <div id="resultadoElegibilidadAR"
           class="revision-lista"
           aria-live="polite"
           style="margin-top:18px;">
        <p>
          Completa las preguntas para obtener una clasificación preliminar.
        </p>
      </div>

      <div class="filtro-campo" style="margin-top:18px;">
        <label for="selectorMarcoContableAR">
          MARCO CONTABLE PROPUESTO
        </label>
        <select id="selectorMarcoContableAR">
          <option value="">Completa primero el cuestionario</option>
        </select>
      </div>

      <div id="opcionMarcoAmplioVoluntarioAR" hidden>
        <label>
          <input type="checkbox" id="arSolicitaMarcoAmplioVoluntario">
          La entidad desea evaluar la adopción voluntaria del marco amplio /
          NIIF plenas o normas de mayor alcance, asumiendo sus requisitos y continuidad.
        </label>
      </div>

      <div class="filtro-campo" id="contenedorMarcoLocalAR" hidden>
        <label for="detalleMarcoLocalAR">
          IDENTIFICACIÓN DE RESOLUCIÓN / ORGANISMO DE CONTROL (FACPCE / IGJ / DPPJ / CNV)
        </label>
        <input
          type="text"
          id="detalleMarcoLocalAR"
          maxlength="150"
          placeholder="Indicar resolución técnica, jurisdicción provincial o régimen aplicable"
        >
      </div>

      <p id="descripcionMarcoAR" aria-live="polite">
        Completa el cuestionario para conocer los marcos disponibles.
      </p>

      <div class="revision-lista">
        <div>
          <span class="revision-punto pendiente"></span>
          <span>Validación documental y legal</span>
          <strong id="estadoValidacionMarcoAR">Pendiente</strong>
        </div>
      </div>

      <div style="margin-top:18px;">
        <button
          type="button"
          class="btn-principal"
          id="btnGuardarMarcoContableAR"
        >
          Guardar configuración
        </button>
      </div>

      <p id="mensajeMarcoContableAR" role="status" aria-live="polite"></p>

      <small>
        Resultado orientativo. La clasificación definitiva requiere comprobar
        documentos, estatutos, resoluciones vigentes y requerimientos del organismo de control en Argentina.
      </small>

    </div>
  `;
}

// ==========================================================
// 8. MATRIZ DE ELEGIBILIDAD CONTABLE - ARGENTINA
// ==========================================================

(function () {
  "use strict";

  const CLAVE_ALMACEN = "edgar_configuracion_contable_v1";

  const MARCOS_AR = {
    MARCO_AMPLIO: {
      codigo: "AR_NIIF_PLENAS_AMPLIO",
      nombre: "Marco Amplio / NIIF Plenas y Alcance Mayor"
    },
    MARCO_PYME: {
      codigo: "AR_RT_PYMES_INTERMEDIO",
      nombre: "Marco Entidades Medianas / Normas PYMES y General Local"
    },
    MARCO_SIMPLIFICADO: {
      codigo: "AR_SIMPLIFICADO_PEQUENO_ENTE",
      nombre: "Marco Simplificado / Pequeño Ente"
    }
  };

  const CAMPOS_OBLIGATORIOS = [
    "arEntidadPublica",
    "arInteresPublico",
    "arEmpleados",
    "arActivosARS",
    "arVinculoMatriz",
    "arVinculoGrupo",
    "arAsociadaExterna",
    "arImportaciones",
    "arExportaciones",
    "arInversiones",
    "arEstadosConsolidados",
    "arPagosAcciones",
    "arBeneficiosDefinidos",
    "arCooperativa",
    "arSector",
    "arIngresosARS",
    "arEmpresaNueva"
  ];

  let resultadoActual = null;

  // ----------------------------------------------------------
  // 8.1. CONTEXTO DE EMPRESA
  // ----------------------------------------------------------

  function obtenerContextoArgentina() {
    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    return {
      pais: "AR",
      empresa: selectorEmpresa
        ? selectorEmpresa.value
        : "demo"
    };
  }

  function obtenerClaveArgentina(empresa) {
    return "AR_" + empresa;
  }

  // ----------------------------------------------------------
  // 8.2. ALMACENAMIENTO
  // ----------------------------------------------------------

  function leerConfiguracionesArgentina() {
    try {
      const datos = localStorage.getItem(CLAVE_ALMACEN);
      return datos ? JSON.parse(datos) : {};
    } catch (error) {
      console.error(
        "EDGAR Argentina: error leyendo configuraciones.",
        error
      );
      return {};
    }
  }

  function guardarConfiguracionesArgentina(datos) {
    try {
      localStorage.setItem(
        CLAVE_ALMACEN,
        JSON.stringify(datos)
      );
      return true;
    } catch (error) {
      console.error(
        "EDGAR Argentina: error guardando configuraciones.",
        error
      );
      return false;
    }
  }

  // ----------------------------------------------------------
  // 8.3. CAPTURA DE RESPUESTAS
  // ----------------------------------------------------------

  function obtenerRespuestasArgentina() {
    const respuestas = {};

    CAMPOS_OBLIGATORIOS.forEach(function (id) {
      const campo = document.getElementById(id);

      respuestas[id] = campo
        ? campo.value.trim()
        : "";
    });

    const voluntario =
      document.getElementById("arSolicitaMarcoAmplioVoluntario");

    respuestas.arSolicitaMarcoAmplioVoluntario =
      voluntario ? voluntario.checked : false;

    const detalle =
      document.getElementById("detalleMarcoLocalAR");

    respuestas.detalleMarcoLocalAR =
      detalle ? detalle.value.trim() : "";

    return respuestas;
  }

  // ----------------------------------------------------------
  // 8.4. VALIDACIÓN DE RESPUESTAS
  // ----------------------------------------------------------

  function validarRespuestasArgentina(respuestas) {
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
  // 8.5. REFERENCIA DE ESCALA SIMPLIFICADA POR SECTOR (ARS)
  // ----------------------------------------------------------

  function obtenerLimiteSimplificadoARS(sector) {
    const limites = {
      manufactura: 80000000,
      servicios: 80000000,
      comercio: 100000000,
      otros: 80000000
    };

    return limites[sector] || null;
  }

  // ----------------------------------------------------------
  // 8.6. EVALUACIÓN DE LA MATRIZ
  // ----------------------------------------------------------

  function evaluarMatrizArgentina() {
    const respuestas = obtenerRespuestasArgentina();

    const validacion =
      validarRespuestasArgentina(respuestas);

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
      Number(respuestas.arEmpleados);

    const activos =
      Number(respuestas.arActivosARS);

    const ingresos =
      Number(respuestas.arIngresosARS);

    const dimensionEntidad =
      empleados > 200 || activos > 500000000;

    const vinculosExternos =
      si("arVinculoMatriz") ||
      si("arVinculoGrupo") ||
      si("arAsociadaExterna") ||
      si("arImportaciones") ||
      si("arExportaciones");

    const cumpleMarcoAmplio =
      si("arEntidadPublica") ||
      si("arInteresPublico") ||
      (
        dimensionEntidad &&
        vinculosExternos
      );

    const limiteSimplificado =
      obtenerLimiteSimplificadoARS(respuestas.arSector);

    const sinRestriccionesSimplificado =
      !si("arInversiones") &&
      !si("arEstadosConsolidados") &&
      !si("arPagosAcciones") &&
      !si("arBeneficiosDefinidos") &&
      !si("arCooperativa");

    const cumpleIngresosSimplificado =
      limiteSimplificado !== null &&
      ingresos <= limiteSimplificado;

    const entidadNueva =
      si("arEmpresaNueva");

    let grupo = "MARCO_PYME";
    let explicacion = "";
    const observaciones = [];

    if (cumpleMarcoAmplio) {
      grupo = "MARCO_AMPLIO";

      explicacion =
        "Las respuestas apuntan a un marco contable amplio (NIIF plenas o alcance mayor). " +
        "Conviene verificar exigencias regulatorias, de mercado y políticas de grupo.";

    } else if (entidadNueva) {
      grupo = "MARCO_SIMPLIFICADO";

      explicacion =
        "La entidad indica menos de tres años de operación. " +
        "Se sugiere una base simplificada inicial, sujeta a revisión de su estructura y requisitos legales.";

      observaciones.push(
        "Verifica la fecha de constitución, exigencias de entidades financieras o socios " +
        "y las normas vigentes aplicables en Argentina."
      );

    } else if (
      sinRestriccionesSimplificado &&
      cumpleIngresosSimplificado
    ) {
      grupo = "MARCO_SIMPLIFICADO";

      explicacion =
        "Las respuestas son compatibles preliminarmente con un marco simplificado " +
        "según el volumen de ingresos y la simplicidad operativa de la entidad.";

    } else {
      grupo = "MARCO_PYME";

      explicacion =
        "Con las respuestas registradas, la entidad se orienta preliminarmente " +
        "hacia un marco intermedio o para entidades medianas / régimen general local.";
    }

    if (!sinRestriccionesSimplificado) {
      observaciones.push(
        "Existen operaciones o estructuras (como consolidación, participaciones o planes especiales) " +
        "que limitan un enfoque puramente simplificado."
      );
    }

    if (!cumpleIngresosSimplificado) {
      observaciones.push(
        "Los ingresos registrados superan la referencia simplificada " +
        "o requieren actualización según parámetros vigentes en Argentina."
      );
    }

    if (respuestas.arEmpresaNueva === "si") {
      observaciones.push(
        "La condición de entidad nueva debe revisarse documentalmente."
      );
    }

    const disponibles = [MARCOS_AR[grupo].codigo];

    if (grupo === "MARCO_SIMPLIFICADO") {
      disponibles.push(MARCOS_AR.MARCO_PYME.codigo);
    }

    if (
      grupo !== "MARCO_AMPLIO" &&
      respuestas.arSolicitaMarcoAmplioVoluntario
    ) {
      disponibles.push(MARCOS_AR.MARCO_AMPLIO.codigo);
    }

    return {
      completo: true,
      grupo: grupo,
      nombreGrupo: MARCOS_AR[grupo].nombre,
      explicacion: explicacion,
      disponibles: disponibles,
      observaciones: observaciones,
      dimensionEntidad: dimensionEntidad,
      vinculosExternos: vinculosExternos,
      limiteSimplificadoARS: limiteSimplificado
    };
  }

  // ----------------------------------------------------------
  // 8.7. ACTUALIZAR RESULTADO EN PANTALLA
  // ----------------------------------------------------------

  function mostrarResultadoArgentina(resultado) {
    const contenedor =
      document.getElementById("resultadoElegibilidadAR");

    const selector =
      document.getElementById("selectorMarcoContableAR");

    const descripcion =
      document.getElementById("descripcionMarcoAR");

    const opcionVoluntaria =
      document.getElementById("opcionMarcoAmplioVoluntarioAR");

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
        const marco = Object.values(MARCOS_AR).find(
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
  // 8.8. EVALUAR CUESTIONARIO
  // ----------------------------------------------------------

  function evaluarArgentina() {
    resultadoActual = evaluarMatrizArgentina();
    mostrarResultadoArgentina(resultadoActual);
    return resultadoActual;
  }

  // ----------------------------------------------------------
  // 8.9. GUARDAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function guardarSeleccionArgentina() {
    const mensaje =
      document.getElementById("mensajeMarcoContableAR");

    const resultado = evaluarArgentina();

    if (!resultado.completo) {
      if (mensaje) {
        mensaje.textContent =
          "Completa las preguntas obligatorias antes de guardar.";
      }
      return;
    }

    const selector =
      document.getElementById("selectorMarcoContableAR");

    const marco = selector ? selector.value : "";

    if (!marco || !resultado.disponibles.includes(marco)) {
      if (mensaje) {
        mensaje.textContent =
          "Selecciona un marco contable disponible.";
      }
      return;
    }

    const contexto = obtenerContextoArgentina();
    const configuraciones = leerConfiguracionesArgentina();

    const clave = obtenerClaveArgentina(contexto.empresa);

    const marcoEncontrado =
      Object.values(MARCOS_AR).find(function (item) {
        return item.codigo === marco;
      });

    const detalle =
      document.getElementById("detalleMarcoLocalAR");

    const configuracion = {
      empresa: contexto.empresa,
      pais: "AR",
      marcoContable: marco,
      nombreMarco: marcoEncontrado
        ? marcoEncontrado.nombre
        : "",
      cuestionarioArgentina: obtenerRespuestasArgentina(),
      resultadoElegibilidad: resultado,
      detalleMarcoLocal: detalle
        ? detalle.value.trim()
        : "",
      validacionLegal: false,
      estado: "pendiente_validacion",
      actualizadoEn: new Date().toISOString()
    };

    configuraciones[clave] = configuracion;

    if (!guardarConfiguracionesArgentina(configuraciones)) {
      if (mensaje) {
        mensaje.textContent =
          "No fue posible guardar la configuración en este navegador.";
      }
      return;
    }

    const estado =
      document.getElementById("estadoValidacionMarcoAR");

    if (estado) {
      estado.textContent = "Pendiente";
    }

    if (mensaje) {
      mensaje.textContent =
        "Cuestionario y configuración de Argentina guardados correctamente. " +
        "La clasificación sigue pendiente de validación documental y legal.";
    }

    console.log(
      "EDGAR Argentina: configuración preliminar guardada.",
      configuracion
    );
  }

  // ----------------------------------------------------------
  // 8.10. RECUPERAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function cargarRespuestasArgentina(configuracion) {
    const respuestas =
      configuracion && configuracion.cuestionarioArgentina
        ? configuracion.cuestionarioArgentina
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

  function cargarConfiguracionArgentina() {
    const contexto = obtenerContextoArgentina();
    const configuraciones = leerConfiguracionesArgentina();

    const clave = obtenerClaveArgentina(contexto.empresa);
    const configuracion = configuraciones[clave];

    const mensaje =
      document.getElementById("mensajeMarcoContableAR");

    if (mensaje) mensaje.textContent = "";

    if (configuracion) {
      cargarRespuestasArgentina(configuracion);
    }

    const resultado = evaluarArgentina();

    if (
      configuracion &&
      configuracion.marcoContable &&
      resultado.disponibles.includes(configuracion.marcoContable)
    ) {
      const selector =
        document.getElementById("selectorMarcoContableAR");

      if (selector) {
        selector.value = configuracion.marcoContable;
      }
    }
  }

  // ----------------------------------------------------------
  // 8.11. EVENTOS DEL CUESTIONARIO
  // ----------------------------------------------------------

  function conectarEventosArgentina() {
    document
      .querySelectorAll("#cuestionarioArgentina [data-ar]")
      .forEach(function (campo) {
        campo.addEventListener("change", evaluarArgentina);
        campo.addEventListener("input", evaluarArgentina);
      });

    const boton =
      document.getElementById("btnGuardarMarcoContableAR");

    if (boton) {
      boton.addEventListener(
        "click",
        guardarSeleccionArgentina
      );
    }

    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    if (selectorEmpresa) {
      selectorEmpresa.addEventListener(
        "change",
        cargarConfiguracionArgentina
      );
    }
  }

  // ----------------------------------------------------------
  // 8.12. MONTAR CUESTIONARIO EN EL CONTENEDOR
  // ----------------------------------------------------------

  function montar(contenedor) {
    const destino =
      typeof contenedor === "string"
        ? document.getElementById(contenedor)
        : contenedor;

    if (!destino) {
      console.error(
        "EDGAR Argentina: no se encontró el contenedor."
      );
      return false;
    }

    if (!document.getElementById("cuestionarioArgentina")) {
      destino.insertAdjacentHTML(
        "beforeend",
        crearCuestionarioArgentina()
      );
    }

    const cuestionario =
      document.getElementById("cuestionarioArgentina");

    if (cuestionario) {
      cuestionario.hidden = false;
    }

    conectarEventosArgentina();
    cargarConfiguracionArgentina();

    return true;
  }

  // ----------------------------------------------------------
  // 8.13. MOSTRAR Y OCULTAR
  // ----------------------------------------------------------

  function mostrar() {
    const cuestionario =
      document.getElementById("cuestionarioArgentina");

    if (cuestionario) {
      cuestionario.hidden = false;
      cargarConfiguracionArgentina();
    }
  }

  function ocultar() {
    const cuestionario =
      document.getElementById("cuestionarioArgentina");

    if (cuestionario) {
      cuestionario.hidden = true;
    }
  }

  // ----------------------------------------------------------
  // 8.14. API PÚBLICA DEL MÓDULO
  // ----------------------------------------------------------

  window.EdgarContadorArgentina = Object.freeze({
    montar: montar,
    mostrar: mostrar,
    ocultar: ocultar,
    evaluar: evaluarArgentina,
    guardar: guardarSeleccionArgentina,
    cargar: cargarConfiguracionArgentina,
    obtenerRespuestas: obtenerRespuestasArgentina,
    obtenerMarcos: function () {
      return Object.values(MARCOS_AR);
    }
  });

})();