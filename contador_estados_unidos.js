// ----------------------------------------------------------
// 6. CONSTRUCCIÓN DEL CUESTIONARIO - ESTADOS UNIDOS
// ----------------------------------------------------------

function crearCuestionarioEstadosUnidos() {
  return `
    <div id="cuestionarioEstadosUnidos" hidden>

      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
          <h3>Cuestionario de elegibilidad - Estados Unidos</h3>
        </div>
        <span class="estado-modulo">Evaluación preliminar</span>
      </div>

      <p>
        Responde con la información de la entidad y sus estados financieros en
        dólares estadounidenses (USD). Esta guía está pensada para ser clara en
        cualquier nivel de experiencia y ofrece una orientación preliminar sujeta a
        revisión normativa y documental en Estados Unidos.
      </p>

      <h4>A. Condiciones de alcance mayor / reporte público</h4>

      <div class="filtro-campo">
        <label for="usEntidadPublica">
          ¿La entidad es una entidad emisora pública (PBE) o cotiza valores en mercados regulados de EE. UU.?
        </label>
        <select id="usEntidadPublica" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Identifica entidades sujetas a mayor exigencia de revelación y reporte bajo US GAAP.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="usInteresPublico">
          ¿La entidad tiene interés público o supervisión regulatoria especial (por ejemplo, banca, seguros o entidades reguladas)?
        </label>
        <select id="usInteresPublico" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <p><strong>Dimensión de la entidad</strong></p>

      <div class="filtro-campo">
        <label for="usEmpleados">
          Promedio de empleados del período anterior
        </label>
        <input
          type="number"
          id="usEmpleados"
          data-us
          min="0"
          step="1"
          placeholder="Ejemplo: 50"
        >
        <small>
          Registra el promedio de trabajadores del último período contable evaluado.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="usActivosUSD">
          Activos totales (USD)
        </label>
        <input
          type="number"
          id="usActivosUSD"
          data-us
          min="0"
          step="0.01"
          placeholder="Ejemplo: 5000000"
        >
        <small>
          Indica el total de activos en dólares (USD) conforme a los registros contables.
        </small>
      </div>

      <p><strong>Vínculos y operaciones internacionales / de grupo</strong></p>

      <div class="filtro-campo">
        <label for="usVinculoMatriz">
          ¿Es subsidiaria, matriz o sucursal vinculada a una entidad que aplica US GAAP completo o NIIF plenas?
        </label>
        <select id="usVinculoMatriz" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="usVinculoGrupo">
          ¿Forma parte de un grupo económico en EE. UU. o en el exterior con políticas contables corporativas unificadas?
        </label>
        <select id="usVinculoGrupo" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="usAsociadaExterna">
          ¿Tiene relación de matriz, asociada o negocio conjunto con entidades sujetas a reporte completo?
        </label>
        <select id="usAsociadaExterna" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="usImportaciones">
          ¿Las importaciones o compras fuera de EE. UU. representan más del 50 % del total de compras?
        </label>
        <select id="usImportaciones" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="usExportaciones">
          ¿Las exportaciones o ventas hacia fuera de EE. UU. representan más del 50 % del total de ingresos/ventas?
        </label>
        <select id="usExportaciones" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <h4>B. Condiciones de escala reducida / marco privado o simplificado</h4>

      <div class="filtro-campo">
        <label for="usInversiones">
          ¿La entidad posee inversiones en subsidiarias, negocios conjuntos o asociadas?
        </label>
        <select id="usInversiones" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="usEstadosConsolidados">
          ¿Debe preparar o integrar estados financieros consolidados o combinados?
        </label>
        <select id="usEstadosConsolidados" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="usPagosAcciones">
          ¿Realiza operaciones de compensación o pagos basados en acciones o unidades?
        </label>
        <select id="usPagosAcciones" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="usBeneficiosDefinidos">
          ¿Mantiene planes de beneficios posempleo o pensión de beneficios definidos?
        </label>
        <select id="usBeneficiosDefinidos" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="usCooperativa">
          ¿Es una cooperativa de ahorro y crédito o entidad financiera cooperativa?
        </label>
        <select id="usCooperativa" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="usSector">
          Sector económico principal
        </label>
        <select id="usSector" data-us>
          <option value="">Seleccionar sector</option>
          <option value="manufactura">Manufactura</option>
          <option value="servicios">Servicios</option>
          <option value="comercio">Comercio</option>
          <option value="otros">Otros sectores</option>
        </select>
      </div>

      <div class="filtro-campo">
        <label for="usIngresosUSD">
          Ingresos brutos / ordinarios anuales (USD)
        </label>
        <input
          type="number"
          id="usIngresosUSD"
          data-us
          min="0"
          step="0.01"
          placeholder="Ejemplo: 1000000"
        >
        <small>
          Ingresa los ingresos anuales en USD para evaluar el tamaño operativo de la entidad.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="usEmpresaNueva">
          ¿Es una entidad nueva con menos de tres años de operación?
        </label>
        <select id="usEmpresaNueva" data-us>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Activa una nota de revisión inicial; no define por sí sola el marco final.
        </small>
      </div>

      <div id="resultadoElegibilidadUS"
           class="revision-lista"
           aria-live="polite"
           style="margin-top:18px;">
        <p>
          Completa las preguntas para obtener una clasificación preliminar.
        </p>
      </div>

      <div class="filtro-campo" style="margin-top:18px;">
        <label for="selectorMarcoContableUS">
          MARCO CONTABLE PROPUESTO
        </label>
        <select id="selectorMarcoContableUS">
          <option value="">Completa primero el cuestionario</option>
        </select>
      </div>

      <div id="opcionMarcoAmplioVoluntarioUS" hidden>
        <label>
          <input type="checkbox" id="usSolicitaMarcoAmplioVoluntario">
          La entidad desea evaluar la adopción voluntaria del marco amplio /
          US GAAP pleno, asumiendo sus requisitos, revelaciones y continuidad.
        </label>
      </div>

      <div class="filtro-campo" id="contenedorMarcoLocalUS" hidden>
        <label for="detalleMarcoLocalUS">
          IDENTIFICACIÓN DE BASE O MARCO APLICABLE (OCBOA / FISCAL / LOCAL)
        </label>
        <input
          type="text"
          id="detalleMarcoLocalUS"
          maxlength="150"
          placeholder="Indicar base contable, estatuto o nota aplicable en EE. UU."
        >
      </div>

      <p id="descripcionMarcoUS" aria-live="polite">
        Completa el cuestionario para conocer los marcos disponibles.
      </p>

      <div class="revision-lista">
        <div>
          <span class="revision-punto pendiente"></span>
          <span>Validación documental y legal</span>
          <strong id="estadoValidacionMarcoUS">Pendiente</strong>
        </div>
      </div>

      <div style="margin-top:18px;">
        <button
          type="button"
          class="btn-principal"
          id="btnGuardarMarcoContableUS"
        >
          Guardar configuración
        </button>
      </div>

      <p id="mensajeMarcoContableUS" role="status" aria-live="polite"></p>

      <small>
        Resultado orientativo. La clasificación definitiva requiere comprobar
        documentos, contratos, requerimientos de terceros y normativa vigente en EE. UU.
      </small>

    </div>
  `;
}

// ==========================================================
// 7. MATRIZ DE ELEGIBILIDAD CONTABLE - ESTADOS UNIDOS
// ==========================================================

(function () {
  "use strict";

  const CLAVE_ALMACEN = "edgar_configuracion_contable_v1";

  const MARCOS_US = {
    MARCO_AMPLIO: {
      codigo: "US_GAAP_PLENO",
      nombre: "Marco Amplio / US GAAP Pleno"
    },
    MARCO_PYME: {
      codigo: "US_GAAP_PRIVADO_OCBOA",
      nombre: "Marco Entidades Privadas / US GAAP Alternativas y OCBOA"
    },
    MARCO_SIMPLIFICADO: {
      codigo: "US_SIMPLIFICADO_PEQUENA_ENTIDAD",
      nombre: "Marco Simplificado / Base Pequeña Entidad"
    }
  };

  const CAMPOS_OBLIGATORIOS = [
    "usEntidadPublica",
    "usInteresPublico",
    "usEmpleados",
    "usActivosUSD",
    "usVinculoMatriz",
    "usVinculoGrupo",
    "usAsociadaExterna",
    "usImportaciones",
    "usExportaciones",
    "usInversiones",
    "usEstadosConsolidados",
    "usPagosAcciones",
    "usBeneficiosDefinidos",
    "usCooperativa",
    "usSector",
    "usIngresosUSD",
    "usEmpresaNueva"
  ];

  let resultadoActual = null;

  // ----------------------------------------------------------
  // 7.1. CONTEXTO DE EMPRESA
  // ----------------------------------------------------------

  function obtenerContextoEstadosUnidos() {
    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    return {
      pais: "US",
      empresa: selectorEmpresa
        ? selectorEmpresa.value
        : "demo"
    };
  }

  function obtenerClaveEstadosUnidos(empresa) {
    return "US_" + empresa;
  }

  // ----------------------------------------------------------
  // 7.2. ALMACENAMIENTO
  // ----------------------------------------------------------

  function leerConfiguracionesEstadosUnidos() {
    try {
      const datos = localStorage.getItem(CLAVE_ALMACEN);
      return datos ? JSON.parse(datos) : {};
    } catch (error) {
      console.error(
        "EDGAR Estados Unidos: error leyendo configuraciones.",
        error
      );
      return {};
    }
  }

  function guardarConfiguracionesEstadosUnidos(datos) {
    try {
      localStorage.setItem(
        CLAVE_ALMACEN,
        JSON.stringify(datos)
      );
      return true;
    } catch (error) {
      console.error(
        "EDGAR Estados Unidos: error guardando configuraciones.",
        error
      );
      return false;
    }
  }

  // ----------------------------------------------------------
  // 7.3. CAPTURA DE RESPUESTAS
  // ----------------------------------------------------------

  function obtenerRespuestasEstadosUnidos() {
    const respuestas = {};

    CAMPOS_OBLIGATORIOS.forEach(function (id) {
      const campo = document.getElementById(id);

      respuestas[id] = campo
        ? campo.value.trim()
        : "";
    });

    const voluntario =
      document.getElementById("usSolicitaMarcoAmplioVoluntario");

    respuestas.usSolicitaMarcoAmplioVoluntario =
      voluntario ? voluntario.checked : false;

    const detalle =
      document.getElementById("detalleMarcoLocalUS");

    respuestas.detalleMarcoLocalUS =
      detalle ? detalle.value.trim() : "";

    return respuestas;
  }

  // ----------------------------------------------------------
  // 7.4. VALIDACIÓN DE RESPUESTAS
  // ----------------------------------------------------------

  function validarRespuestasEstadosUnidos(respuestas) {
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
      manufactura: 2000000,
      servicios: 2000000,
      comercio: 2500000,
      otros: 2000000
    };

    return limites[sector] || null;
  }

  // ----------------------------------------------------------
  // 7.6. EVALUACIÓN DE LA MATRIZ
  // ----------------------------------------------------------

  function evaluarMatrizEstadosUnidos() {
    const respuestas = obtenerRespuestasEstadosUnidos();

    const validacion =
      validarRespuestasEstadosUnidos(respuestas);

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
      Number(respuestas.usEmpleados);

    const activos =
      Number(respuestas.usActivosUSD);

    const ingresos =
      Number(respuestas.usIngresosUSD);

    const dimensionEntidad =
      empleados > 250 || activos > 25000000;

    const vinculosExternos =
      si("usVinculoMatriz") ||
      si("usVinculoGrupo") ||
      si("usAsociadaExterna") ||
      si("usImportaciones") ||
      si("usExportaciones");

    const cumpleMarcoAmplio =
      si("usEntidadPublica") ||
      si("usInteresPublico") ||
      (
        dimensionEntidad &&
        vinculosExternos
      );

    const limiteSimplificado =
      obtenerLimiteSimplificadoUSD(respuestas.usSector);

    const sinRestriccionesSimplificado =
      !si("usInversiones") &&
      !si("usEstadosConsolidados") &&
      !si("usPagosAcciones") &&
      !si("usBeneficiosDefinidos") &&
      !si("usCooperativa");

    const cumpleIngresosSimplificado =
      limiteSimplificado !== null &&
      ingresos <= limiteSimplificado;

    const entidadNueva =
      si("usEmpresaNueva");

    let grupo = "MARCO_PYME";
    let explicacion = "";
    const observaciones = [];

    if (cumpleMarcoAmplio) {
      grupo = "MARCO_AMPLIO";

      explicacion =
        "Las respuestas apuntan a un marco contable amplio (US GAAP pleno). " +
        "Conviene verificar requisitos de reporte, auditoría y políticas corporativas.";

    } else if (entidadNueva) {
      grupo = "MARCO_SIMPLIFICADO";

      explicacion =
        "La entidad indica menos de tres años de operación. " +
        "Se sugiere una base simplificada inicial, sujeta a revisión de su estructura y necesidades de reporte.";

      observaciones.push(
        "Verifica la fecha de constitución, exigencias de bancos o inversionistas " +
        "y la base contable o fiscal aplicable en EE. UU."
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
        "hacia un marco para entidades privadas / alternativas US GAAP u OCBOA.";
    }

    if (!sinRestriccionesSimplificado) {
      observaciones.push(
        "Existen operaciones o estructuras (como consolidación, inversiones o planes especiales) " +
        "que limitan un enfoque puramente simplificado."
      );
    }

    if (!cumpleIngresosSimplificado) {
      observaciones.push(
        "Los ingresos registrados superan la referencia simplificada " +
        "o requieren verificación según el sector."
      );
    }

    if (respuestas.usEmpresaNueva === "si") {
      observaciones.push(
        "La condición de entidad nueva debe revisarse documentalmente."
      );
    }

    const disponibles = [MARCOS_US[grupo].codigo];

    if (grupo === "MARCO_SIMPLIFICADO") {
      disponibles.push(MARCOS_US.MARCO_PYME.codigo);
    }

    if (
      grupo !== "MARCO_AMPLIO" &&
      respuestas.usSolicitaMarcoAmplioVoluntario
    ) {
      disponibles.push(MARCOS_US.MARCO_AMPLIO.codigo);
    }

    return {
      completo: true,
      grupo: grupo,
      nombreGrupo: MARCOS_US[grupo].nombre,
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

  function mostrarResultadoEstadosUnidos(resultado) {
    const contenedor =
      document.getElementById("resultadoElegibilidadUS");

    const selector =
      document.getElementById("selectorMarcoContableUS");

    const descripcion =
      document.getElementById("descripcionMarcoUS");

    const opcionVoluntaria =
      document.getElementById("opcionMarcoAmplioVoluntarioUS");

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
        const marco = Object.values(MARCOS_US).find(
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

  function evaluarEstadosUnidos() {
    resultadoActual = evaluarMatrizEstadosUnidos();
    mostrarResultadoEstadosUnidos(resultadoActual);
    return resultadoActual;
  }

  // ----------------------------------------------------------
  // 7.9. GUARDAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function guardarSeleccionEstadosUnidos() {
    const mensaje =
      document.getElementById("mensajeMarcoContableUS");

    const resultado = evaluarEstadosUnidos();

    if (!resultado.completo) {
      if (mensaje) {
        mensaje.textContent =
          "Completa las preguntas obligatorias antes de guardar.";
      }
      return;
    }

    const selector =
      document.getElementById("selectorMarcoContableUS");

    const marco = selector ? selector.value : "";

    if (!marco || !resultado.disponibles.includes(marco)) {
      if (mensaje) {
        mensaje.textContent =
          "Selecciona un marco contable disponible.";
      }
      return;
    }

    const contexto = obtenerContextoEstadosUnidos();
    const configuraciones = leerConfiguracionesEstadosUnidos();

    const clave = obtenerClaveEstadosUnidos(contexto.empresa);

    const marcoEncontrado =
      Object.values(MARCOS_US).find(function (item) {
        return item.codigo === marco;
      });

    const detalle =
      document.getElementById("detalleMarcoLocalUS");

    const configuracion = {
      empresa: contexto.empresa,
      pais: "US",
      marcoContable: marco,
      nombreMarco: marcoEncontrado
        ? marcoEncontrado.nombre
        : "",
      cuestionarioEstadosUnidos: obtenerRespuestasEstadosUnidos(),
      resultadoElegibilidad: resultado,
      detalleMarcoLocal: detalle
        ? detalle.value.trim()
        : "",
      validacionLegal: false,
      estado: "pendiente_validacion",
      actualizadoEn: new Date().toISOString()
    };

    configuraciones[clave] = configuracion;

    if (!guardarConfiguracionesEstadosUnidos(configuraciones)) {
      if (mensaje) {
        mensaje.textContent =
          "No fue posible guardar la configuración en este navegador.";
      }
      return;
    }

    const estado =
      document.getElementById("estadoValidacionMarcoUS");

    if (estado) {
      estado.textContent = "Pendiente";
    }

    if (mensaje) {
      mensaje.textContent =
        "Cuestionario y configuración de Estados Unidos guardados correctamente. " +
        "La clasificación sigue pendiente de validación documental y legal.";
    }

    console.log(
      "EDGAR Estados Unidos: configuración preliminar guardada.",
      configuracion
    );
  }

  // ----------------------------------------------------------
  // 7.10. RECUPERAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function cargarRespuestasEstadosUnidos(configuracion) {
    const respuestas =
      configuracion && configuracion.cuestionarioEstadosUnidos
        ? configuracion.cuestionarioEstadosUnidos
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

  function cargarConfiguracionEstadosUnidos() {
    const contexto = obtenerContextoEstadosUnidos();
    const configuraciones = leerConfiguracionesEstadosUnidos();

    const clave = obtenerClaveEstadosUnidos(contexto.empresa);
    const configuracion = configuraciones[clave];

    const mensaje =
      document.getElementById("mensajeMarcoContableUS");

    if (mensaje) mensaje.textContent = "";

    if (configuracion) {
      cargarRespuestasEstadosUnidos(configuracion);
    }

    const resultado = evaluarEstadosUnidos();

    if (
      configuracion &&
      configuracion.marcoContable &&
      resultado.disponibles.includes(configuracion.marcoContable)
    ) {
      const selector =
        document.getElementById("selectorMarcoContableUS");

      if (selector) {
        selector.value = configuracion.marcoContable;
      }
    }
  }

  // ----------------------------------------------------------
  // 7.11. EVENTOS DEL CUESTIONARIO
  // ----------------------------------------------------------

  function conectarEventosEstadosUnidos() {
    document
      .querySelectorAll("#cuestionarioEstadosUnidos [data-us]")
      .forEach(function (campo) {
        campo.addEventListener("change", evaluarEstadosUnidos);
        campo.addEventListener("input", evaluarEstadosUnidos);
      });

    const boton =
      document.getElementById("btnGuardarMarcoContableUS");

    if (boton) {
      boton.addEventListener(
        "click",
        guardarSeleccionEstadosUnidos
      );
    }

    const selectorEmpresa =
      document.getElementById("selectorEmpresa");

    if (selectorEmpresa) {
      selectorEmpresa.addEventListener(
        "change",
        cargarConfiguracionEstadosUnidos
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
        "EDGAR Estados Unidos: no se encontró el contenedor."
      );
      return false;
    }

    if (!document.getElementById("cuestionarioEstadosUnidos")) {
      destino.insertAdjacentHTML(
        "beforeend",
        crearCuestionarioEstadosUnidos()
      );
    }

    const cuestionario =
      document.getElementById("cuestionarioEstadosUnidos");

    if (cuestionario) {
      cuestionario.hidden = false;
    }

    conectarEventosEstadosUnidos();
    cargarConfiguracionEstadosUnidos();

    return true;
  }

  // ----------------------------------------------------------
  // 7.13. MOSTRAR Y OCULTAR
  // ----------------------------------------------------------

  function mostrar() {
    const cuestionario =
      document.getElementById("cuestionarioEstadosUnidos");

    if (cuestionario) {
      cuestionario.hidden = false;
      cargarConfiguracionEstadosUnidos();
    }
  }

  function ocultar() {
    const cuestionario =
      document.getElementById("cuestionarioEstadosUnidos");

    if (cuestionario) {
      cuestionario.hidden = true;
    }
  }

  // ----------------------------------------------------------
  // 7.14. API PÚBLICA DEL MÓDULO
  // ----------------------------------------------------------

  window.EdgarContadorEstadosUnidos = Object.freeze({
    montar: montar,
    mostrar: mostrar,
    ocultar: ocultar,
    evaluar: evaluarEstadosUnidos,
    guardar: guardarSeleccionEstadosUnidos,
    cargar: cargarConfiguracionEstadosUnidos,
    obtenerRespuestas: obtenerRespuestasEstadosUnidos,
    obtenerMarcos: function () {
      return Object.values(MARCOS_US);
    }
  });

})();