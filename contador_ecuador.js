// ----------------------------------------------------------
// 9. CONSTRUCCIÓN DEL CUESTIONARIO - ECUADOR
// ----------------------------------------------------------

function crearCuestionarioEcuador() {
  return `
    <div id="cuestionarioEcuador" hidden>

      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
          <h3>Cuestionario de elegibilidad - Ecuador</h3>
        </div>
        <span class="estado-modulo">Evaluación preliminar</span>
      </div>

      <p>
        Responde con la información de la entidad y sus estados financieros en
        dólares estadounidenses (USD). Esta guía está pensada para ser clara en
        cualquier nivel de experiencia y ofrece una orientación preliminar sujeta a
        revisión normativa y documental en Ecuador.
      </p>

      <h4>A. Condiciones de alcance mayor / reporte público</h4>

      <div class="filtro-campo">
        <label for="ecEntidadPublica">
          ¿La entidad hace oferta pública de sus valores o instrumentos en mercados regulados de Ecuador o del exterior?
        </label>
        <select id="ecEntidadPublica" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Identifica compañías o entidades sujetas a régimen de mercado de valores y mayor exigencia de reporte.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="ecInteresPublico">
          ¿La entidad tiene interés público o supervisión regulatoria especial (por ejemplo, bancos, cooperativas de ahorro y crédito de mayor segmento, seguros o entidades financieras)?
        </label>
        <select id="ecInteresPublico" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <p><strong>Dimensión de la entidad</strong></p>

      <div class="filtro-campo">
        <label for="ecEmpleados">
          Promedio de empleados del período anterior
        </label>
        <input
          type="number"
          id="ecEmpleados"
          data-ec
          min="0"
          step="1"
          placeholder="Ejemplo: 35"
        >
        <small>
          Registra el promedio de trabajadores del último período contable evaluado.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="ecActivosUSD">
          Activos totales (USD)
        </label>
        <input
          type="number"
          id="ecActivosUSD"
          data-ec
          min="0"
          step="0.01"
          placeholder="Ejemplo: 2500000"
        >
        <small>
          Indica el total del activo en dólares estadounidenses (USD) conforme a los estados financieros.
        </small>
      </div>

      <p><strong>Vínculos y operaciones internacionales / de grupo</strong></p>

      <div class="filtro-campo">
        <label for="ecVinculoMatriz">
          ¿Es subsidiaria, controlada, matriz o sucursal vinculada a una entidad que aplica NIIF Completas?
        </label>
        <select id="ecVinculoMatriz" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="ecVinculoGrupo">
          ¿Forma parte de un grupo económico o empresarial en Ecuador o en el exterior con políticas contables corporativas unificadas?
        </label>
        <select id="ecVinculoGrupo" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="ecAsociadaExterna">
          ¿Tiene relación de control, control conjunto o influencia significativa con entidades sujetas a NIIF Completas?
        </label>
        <select id="ecAsociadaExterna" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="ecImportaciones">
          ¿Las importaciones o compras al exterior representan más del 50 % del total de compras?
        </label>
        <select id="ecImportaciones" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="ecExportaciones">
          ¿Las exportaciones o ventas al exterior representan más del 50 % del total de ingresos/ventas?
        </label>
        <select id="ecExportaciones" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <h4>B. Condiciones de escala reducida / marco simplificado</h4>

      <div class="filtro-campo">
        <label for="ecInversiones">
          ¿La entidad posee inversiones en subsidiarias, negocios conjuntos o asociadas?
        </label>
        <select id="ecInversiones" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="ecEstadosConsolidados">
          ¿Debe preparar o integrar estados financieros consolidados?
        </label>
        <select id="ecEstadosConsolidados" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="ecPagosAcciones">
          ¿Realiza operaciones de pagos basados en acciones o instrumentos de participación?
        </label>
        <select id="ecPagosAcciones" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="ecBeneficiosDefinidos">
          ¿Mantiene planes de beneficios a empleados de beneficios definidos?
        </label>
        <select id="ecBeneficiosDefinidos" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="ecCooperativa">
          ¿Es una cooperativa, asociación, fundación o entidad sin fines de lucro con régimen específico?
        </label>
        <select id="ecCooperativa" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="ecSector">
          Sector económico principal
        </label>
        <select id="ecSector" data-ec>
          <option value="">Seleccionar sector</option>
          <option value="manufactura">Manufactura / Industria</option>
          <option value="servicios">Servicios</option>
          <option value="comercio">Comercio</option>
          <option value="otros">Otros sectores</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="ecIngresosUSD">
          Ingresos / ventas anuales ordinarias (USD)
        </label>
        <input
          type="number"
          id="ecIngresosUSD"
          data-ec
          min="0"
          step="0.01"
          placeholder="Ejemplo: 850000"
        >
        <small>
          Ingresa los ingresos anuales en USD para evaluar el tamaño operativo de la entidad.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="ecEmpresaNueva">
          ¿Es una entidad nueva con menos de tres años de operación?
        </label>
        <select id="ecEmpresaNueva" data-ec>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Activa una nota de revisión inicial; no define por sí sola el marco final.
        </small>
      </div>

      <div id="resultadoElegibilidadEC"
           class="revision-lista"
           aria-live="polite"
           style="margin-top:18px;">
        <p>
          Completa las preguntas para obtener una clasificación preliminar.
        </p>
      </div>

      <div class="filtro-campo" style="margin-top:18px;">
        <label for="selectorMarcoContableEC">
          MARCO CONTABLE PROPUESTO
        </label>
        <select id="selectorMarcoContableEC">
          <option value="">Completa primero el cuestionario</option>
        </select>
      </div>

      <div id="opcionMarcoAmplioVoluntarioEC" hidden>
        <label>
          <input type="checkbox" id="ecSolicitaMarcoAmplioVoluntario">
          La entidad desea evaluar la adopción voluntaria de NIIF Completas /
          marco amplio, asumiendo sus requisitos y continuidad.
        </label>
      </div>

      <div class="filtro-campo" id="contenedorMarcoLocalEC" hidden>
        <label for="detalleMarcoLocalEC">
          IDENTIFICACIÓN DE RESOLUCIÓN / ORGANISMO DE CONTROL (SUPERCIAS / SEPS / SRI)
        </label>
        <input
          type="text"
          id="detalleMarcoLocalEC"
          maxlength="150"
          placeholder="Indicar resolución, organismo de control o régimen aplicable"
        >
      </div>

      <p id="descripcionMarcoEC" aria-live="polite">
        Completa el cuestionario para conocer los marcos disponibles.
      </p>

      <div class="revision-lista">
        <div>
          <span class="revision-punto pendiente"></span>
          <span>Validación documental y legal</span>
          <strong id="estadoValidacionMarcoEC">Pendiente</strong>
        </div>
      </div>

      <div style="margin-top:18px;">
        <button
          type="button"
          class="btn-principal"
          id="btnGuardarMarcoContableEC"
        >
          Guardar configuración
        </button>
      </div>

      <p id="mensajeMarcoContableEC" role="status" aria-live="polite"></p>

      <small>
        Resultado orientativo. La clasificación definitiva requiere comprobar
        documentos, estatutos, resoluciones vigentes y requerimientos del organismo de control en Ecuador.
      </small>

    </div>
  `;
}

// ==========================================================
// 10. MATRIZ DE ELEGIBILIDAD CONTABLE - ECUADOR
// ==========================================================

(function () {
  "use strict";

  const CLAVE_ALMACEN = "edgar_configuracion_contable_v1";

  const MARCOS_EC = {
    MARCO_AMPLIO: {
      codigo: "EC_NIIF_COMPLETAS",
      nombre: "NIIF Completas / Marco Amplio"
    },
    MARCO_PYME: {
      codigo: "EC_NIIF_PYMES",
      nombre: "NIIF para las PYMES / Marco Intermedio"
    },
    MARCO_SIMPLIFICADO: {
      codigo: "EC_REGIMEN_SIMPLIFICADO",
      nombre: "Régimen Simplificado / Micro y Pequeña Entidad"
    }
  };

  const CAMPOS_OBLIGATORIOS = [
    "ecEntidadPublica",
    "ecInteresPublico",
    "ecEmpleados",
    "ecActivosUSD",
    "ecVinculoMatriz",
    "ecVinculoGrupo",
    "ecAsociadaExterna",
    "ecImportaciones",
    "ecExportaciones",
    "ecInversiones",
    "ecEstadosConsolidados",
    "ecPagosAcciones",
    "ecBeneficiosDefinidos",
    "ecCooperativa",
    "ecSector",
    "ecIngresosUSD",
    "ecEmpresaNueva"
  ];

  let resultadoActual = null;

  // ----------------------------------------------------------
  // 10.1. CONTEXTO DE EMPRESA
  // ----------------------------------------------------------

  function obtenerContextoEcuador() {
    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    return {
      pais: "EC",
      empresa: selectorEmpresa
        ? selectorEmpresa.value
        : "demo"
    };
  }

  function obtenerClaveEcuador(empresa) {
    return "EC_" + empresa;
  }

  // ----------------------------------------------------------
  // 10.2. ALMACENAMIENTO
  // ----------------------------------------------------------

  function leerConfiguracionesEcuador() {
    try {
      const datos = localStorage.getItem(CLAVE_ALMACEN);
      return datos ? JSON.parse(datos) : {};
    } catch (error) {
      console.error(
        "EDGAR Ecuador: error leyendo configuraciones.",
        error
      );
      return {};
    }
  }

  function guardarConfiguracionesEcuador(datos) {
    try {
      localStorage.setItem(
        CLAVE_ALMACEN,
        JSON.stringify(datos)
      );
      return true;
    } catch (error) {
      console.error(
        "EDGAR Ecuador: error guardando configuraciones.",
        error
      );
      return false;
    }
  }

  // ----------------------------------------------------------
  // 10.3. CAPTURA DE RESPUESTAS
  // ----------------------------------------------------------

  function obtenerRespuestasEcuador() {
    const respuestas = {};

    CAMPOS_OBLIGATORIOS.forEach(function (id) {
      const campo = document.getElementById(id);

      respuestas[id] = campo
        ? campo.value.trim()
        : "";
    });

    const voluntario =
      document.getElementById("ecSolicitaMarcoAmplioVoluntario");

    respuestas.ecSolicitaMarcoAmplioVoluntario =
      voluntario ? voluntario.checked : false;

    const detalle =
      document.getElementById("detalleMarcoLocalEC");

    respuestas.detalleMarcoLocalEC =
      detalle ? detalle.value.trim() : "";

    return respuestas;
  }

  // ----------------------------------------------------------
  // 10.4. VALIDACIÓN DE RESPUESTAS
  // ----------------------------------------------------------

  function validarRespuestasEcuador(respuestas) {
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
  // 10.5. REFERENCIA DE ESCALA SIMPLIFICADA POR SECTOR (USD)
  // ----------------------------------------------------------

  function obtenerLimiteSimplificadoUSD(sector) {
    const limites = {
      manufactura: 300000,
      servicios: 300000,
      comercio: 300000,
      otros: 300000
    };

    return limites[sector] || null;
  }

  // ----------------------------------------------------------
  // 10.6. EVALUACIÓN DE LA MATRIZ
  // ----------------------------------------------------------

  function evaluarMatrizEcuador() {
    const respuestas = obtenerRespuestasEcuador();

    const validacion =
      validarRespuestasEcuador(respuestas);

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
      Number(respuestas.ecEmpleados);

    const activos =
      Number(respuestas.ecActivosUSD);

    const ingresos =
      Number(respuestas.ecIngresosUSD);

    const dimensionEntidad =
      empleados > 100 || activos > 4000000;

    const vinculosExternos =
      si("ecVinculoMatriz") ||
      si("ecVinculoGrupo") ||
      si("ecAsociadaExterna") ||
      si("ecImportaciones") ||
      si("ecExportaciones");

    const cumpleMarcoAmplio =
      si("ecEntidadPublica") ||
      si("ecInteresPublico") ||
      (
        dimensionEntidad &&
        vinculosExternos
      );

    const limiteSimplificado =
      obtenerLimiteSimplificadoUSD(respuestas.ecSector);

    const sinRestriccionesSimplificado =
      !si("ecInversiones") &&
      !si("ecEstadosConsolidados") &&
      !si("ecPagosAcciones") &&
      !si("ecBeneficiosDefinidos") &&
      !si("ecCooperativa");

    const cumpleIngresosSimplificado =
      limiteSimplificado !== null &&
      ingresos <= limiteSimplificado;

    const entidadNueva =
      si("ecEmpresaNueva");

    let grupo = "MARCO_PYME";
    let explicacion = "";
    const observaciones = [];

    if (cumpleMarcoAmplio) {
      grupo = "MARCO_AMPLIO";

      explicacion =
        "Las respuestas apuntan a NIIF Completas / marco amplio. " +
        "Conviene verificar exigencias regulatorias, de supervisión y políticas de grupo.";

    } else if (entidadNueva) {
      grupo = "MARCO_SIMPLIFICADO";

      explicacion =
        "La entidad indica menos de tres años de operación. " +
        "Se sugiere una base simplificada inicial, sujeta a revisión de su estructura y requisitos legales.";

      observaciones.push(
        "Verifica la fecha de constitución, exigencias de entidades financieras o socios " +
        "y las resoluciones vigentes aplicables en Ecuador."
      );

    } else if (
      sinRestriccionesSimplificado &&
      cumpleIngresosSimplificado
    ) {
      grupo = "MARCO_SIMPLIFICADO";

      explicacion =
        "Las respuestas son compatibles preliminarmente con un régimen simplificado " +
        "según el nivel de ingresos y la simplicidad operativa de la entidad.";

    } else {
      grupo = "MARCO_PYME";

      explicacion =
        "Con las respuestas registradas, la entidad se orienta preliminarmente " +
        "hacia NIIF para las PYMES / marco intermedio.";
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
        "o requieren actualización según parámetros vigentes en Ecuador."
      );
    }

    if (respuestas.ecEmpresaNueva === "si") {
      observaciones.push(
        "La condición de entidad nueva debe revisarse documentalmente."
      );
    }

    const disponibles = [MARCOS_EC[grupo].codigo];

    if (grupo === "MARCO_SIMPLIFICADO") {
      disponibles.push(MARCOS_EC.MARCO_PYME.codigo);
    }

    if (
      grupo !== "MARCO_AMPLIO" &&
      respuestas.ecSolicitaMarcoAmplioVoluntario
    ) {
      disponibles.push(MARCOS_EC.MARCO_AMPLIO.codigo);
    }

    return {
      completo: true,
      grupo: grupo,
      nombreGrupo: MARCOS_EC[grupo].nombre,
      explicacion: explicacion,
      disponibles: disponibles,
      observaciones: observaciones,
      dimensionEntidad: dimensionEntidad,
      vinculosExternos: vinculosExternos,
      limiteSimplificadoUSD: limiteSimplificado
    };
  }

  // ----------------------------------------------------------
  // 10.7. ACTUALIZAR RESULTADO EN PANTALLA
  // ----------------------------------------------------------

  function mostrarResultadoEcuador(resultado) {
    const contenedor =
      document.getElementById("resultadoElegibilidadEC");

    const selector =
      document.getElementById("selectorMarcoContableEC");

    const descripcion =
      document.getElementById("descripcionMarcoEC");

    const opcionVoluntaria =
      document.getElementById("opcionMarcoAmplioVoluntarioEC");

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
        const marco = Object.values(MARCOS_EC).find(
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
  // 10.8. EVALUAR CUESTIONARIO
  // ----------------------------------------------------------

  function evaluarEcuador() {
    resultadoActual = evaluarMatrizEcuador();
    mostrarResultadoEcuador(resultadoActual);
    return resultadoActual;
  }

  // ----------------------------------------------------------
  // 10.9. GUARDAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function guardarSeleccionEcuador() {
    const mensaje =
      document.getElementById("mensajeMarcoContableEC");

    const resultado = evaluarEcuador();

    if (!resultado.completo) {
      if (mensaje) {
        mensaje.textContent =
          "Completa las preguntas obligatorias antes de guardar.";
      }
      return;
    }

    const selector =
      document.getElementById("selectorMarcoContableEC");

    const marco = selector ? selector.value : "";

    if (!marco || !resultado.disponibles.includes(marco)) {
      if (mensaje) {
        mensaje.textContent =
          "Selecciona un marco contable disponible.";
      }
      return;
    }

    const contexto = obtenerContextoEcuador();
    const configuraciones = leerConfiguracionesEcuador();

    const clave = obtenerClaveEcuador(contexto.empresa);

    const marcoEncontrado =
      Object.values(MARCOS_EC).find(function (item) {
        return item.codigo === marco;
      });

    const detalle =
      document.getElementById("detalleMarcoLocalEC");

    const configuracion = {
      empresa: contexto.empresa,
      pais: "EC",
      marcoContable: marco,
      nombreMarco: marcoEncontrado
        ? marcoEncontrado.nombre
        : "",
      cuestionarioEcuador: obtenerRespuestasEcuador(),
      resultadoElegibilidad: resultado,
      detalleMarcoLocal: detalle
        ? detalle.value.trim()
        : "",
      validacionLegal: false,
      estado: "pendiente_validacion",
      actualizadoEn: new Date().toISOString()
    };

    configuraciones[clave] = configuracion;

    if (!guardarConfiguracionesEcuador(configuraciones)) {
      if (mensaje) {
        mensaje.textContent =
          "No fue posible guardar la configuración en este navegador.";
      }
      return;
    }

    const estado =
      document.getElementById("estadoValidacionMarcoEC");

    if (estado) {
      estado.textContent = "Pendiente";
    }

    if (mensaje) {
      mensaje.textContent =
        "Cuestionario y configuración de Ecuador guardados correctamente. " +
        "La clasificación sigue pendiente de validación documental y legal.";
    }

    console.log(
      "EDGAR Ecuador: configuración preliminar guardada.",
      configuracion
    );
  }

  // ----------------------------------------------------------
  // 10.10. RECUPERAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function cargarRespuestasEcuador(configuracion) {
    const respuestas =
      configuracion && configuracion.cuestionarioEcuador
        ? configuracion.cuestionarioEcuador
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

  function cargarConfiguracionEcuador() {
    const contexto = obtenerContextoEcuador();
    const configuraciones = leerConfiguracionesEcuador();

    const clave = obtenerClaveEcuador(contexto.empresa);
    const configuracion = configuraciones[clave];

    const mensaje =
      document.getElementById("mensajeMarcoContableEC");

    if (mensaje) mensaje.textContent = "";

    if (configuracion) {
      cargarRespuestasEcuador(configuracion);
    }

    const resultado = evaluarEcuador();

    if (
      configuracion &&
      configuracion.marcoContable &&
      resultado.disponibles.includes(configuracion.marcoContable)
    ) {
      const selector =
        document.getElementById("selectorMarcoContableEC");

      if (selector) {
        selector.value = configuracion.marcoContable;
      }
    }
  }

  // ----------------------------------------------------------
  // 10.11. EVENTOS DEL CUESTIONARIO
  // ----------------------------------------------------------

  function conectarEventosEcuador() {
    document
      .querySelectorAll("#cuestionarioEcuador [data-ec]")
      .forEach(function (campo) {
        campo.addEventListener("change", evaluarEcuador);
        campo.addEventListener("input", evaluarEcuador);
      });

    const boton =
      document.getElementById("btnGuardarMarcoContableEC");

    if (boton) {
      boton.addEventListener(
        "click",
        guardarSeleccionEcuador
      );
    }

    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    if (selectorEmpresa) {
      selectorEmpresa.addEventListener(
        "change",
        cargarConfiguracionEcuador
      );
    }
  }

  // ----------------------------------------------------------
  // 10.12. MONTAR CUESTIONARIO EN EL CONTENEDOR
  // ----------------------------------------------------------

  function montar(contenedor) {
    const destino =
      typeof contenedor === "string"
        ? document.getElementById(contenedor)
        : contenedor;

    if (!destino) {
      console.error(
        "EDGAR Ecuador: no se encontró el contenedor."
      );
      return false;
    }

    if (!document.getElementById("cuestionarioEcuador")) {
      destino.insertAdjacentHTML(
        "beforeend",
        crearCuestionarioEcuador()
      );
    }

    const cuestionario =
      document.getElementById("cuestionarioEcuador");

    if (cuestionario) {
      cuestionario.hidden = false;
    }

    conectarEventosEcuador();
    cargarConfiguracionEcuador();

    return true;
  }

  // ----------------------------------------------------------
  // 10.13. MOSTRAR Y OCULTAR
  // ----------------------------------------------------------

  function mostrar() {
    const cuestionario =
      document.getElementById("cuestionarioEcuador");

    if (cuestionario) {
      cuestionario.hidden = false;
      cargarConfiguracionEcuador();
    }
  }

  function ocultar() {
    const cuestionario =
      document.getElementById("cuestionarioEcuador");

    if (cuestionario) {
      cuestionario.hidden = true;
    }
  }

  // ----------------------------------------------------------
  // 10.14. API PÚBLICA DEL MÓDULO
  // ----------------------------------------------------------

  window.EdgarContadorEcuador = Object.freeze({
    montar: montar,
    mostrar: mostrar,
    ocultar: ocultar,
    evaluar: evaluarEcuador,
    guardar: guardarSeleccionEcuador,
    cargar: cargarConfiguracionEcuador,
    obtenerRespuestas: obtenerRespuestasEcuador,
    obtenerMarcos: function () {
      return Object.values(MARCOS_EC);
    }
  });

})();