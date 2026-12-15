// ----------------------------------------------------------
// 6. CONSTRUCCIÓN DEL CUESTIONARIO PERUANO
// ----------------------------------------------------------

function crearCuestionarioPeru() {
  return `
    <div id="cuestionarioPeru" hidden>

      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">ORIENTACIÓN CONTABLE Y TRIBUTARIA</span>
          <h3>Súper contador - Evaluación preliminar Perú</h3>
        </div>
        <span class="estado-modulo">Asistente guiado</span>
      </div>

      <p>
        Completa los datos básicos de la empresa para obtener una guía clara y
        ordenada sobre su marco contable de referencia y su ubicación
        tributaria preliminar en el Perú.
      </p>

      <h4>A. Supervisión, mercado y obligación pública</h4>

      <div class="filtro-campo">
        <label for="peSupervisadoMercado">
          ¿La entidad participa en el mercado de valores, es supervisada por la SMV o SBS, o tiene obligación pública de rendir cuentas?
        </label>
        <select id="peSupervisadoMercado" data-pe>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Pista: incluye emisores con valores inscritos, entidades financieras/aseguradoras u organizaciones que captan/administran recursos del público.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="peSubsidiariaMatrizNiif">
          ¿Es subsidiaria, matriz, asociada o negocio conjunto de una entidad que aplica NIIF Plenas?
        </label>
        <select id="peSubsidiariaMatrizNiif" data-pe>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Pista: ayuda a identificar si se requiere uniformidad contable o consolidación con un grupo económico.
        </small>
      </div>

      <h4>B. Escala económica y estructura (en UIT)</h4>

      <div class="filtro-campo">
        <label for="peIngresosAnualesUIT">
          Ingresos netos anuales estimados o del último ejercicio (en UIT)
        </label>
        <input
          type="number"
          id="peIngresosAnualesUIT"
          data-pe
          min="0"
          step="0.01"
          placeholder="Ejemplo: 450"
        >
        <small>
          Pista: expresa el monto en Unidades Impositivas Tributarias (UIT) para facilitar comparaciones entre períodos.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="peActivosTotalesUIT">
          Activos totales (en UIT)
        </label>
        <input
          type="number"
          id="peActivosTotalesUIT"
          data-pe
          min="0"
          step="0.01"
          placeholder="Ejemplo: 300"
        >
        <small>
          Pista: toma el total de activos del estado de situación financiera expresado en UIT.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="peTrabajadores">
          Número promedio de trabajadores
        </label>
        <input
          type="number"
          id="peTrabajadores"
          data-pe
          min="0"
          step="1"
          placeholder="Ejemplo: 8"
        >
        <small>
          Pista: considera el promedio del personal en planilla o vinculado al giro del negocio.
        </small>
      </div>

      <h4>C. Perfil operativo y tributario SUNAT</h4>

      <div class="filtro-campo">
        <label for="peActividadPrincipal">
          Actividad principal del negocio
        </label>
        <select id="peActividadPrincipal" data-pe>
          <option value="">Seleccionar actividad</option>
          <option value="comercio_servicios">Comercio o servicios</option>
          <option value="manufactura_construccion">Manufactura, extracción o construcción</option>
          <option value="profesional_independiente">Servicios profesionales / cuarta-tercera categoría</option>
          <option value="mixta_otros">Actividad mixta u otros</option>
        </select>
        <small>
          Pista: orienta sobre topes, comprobantes y particularidades operativas ante SUNAT.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="peOperacionesComplejas">
          ¿Realiza operaciones complejas (instrumentos financieros complejos, arrendamientos múltiples, combinaciones de negocios o beneficios a empleados)?
        </label>
        <select id="peOperacionesComplejas" data-pe>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Pista: las operaciones más complejas suelen exigir mayor detalle técnico y revelaciones contables.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="peComprobantesEspeciales">
          ¿Emite facturas, guías de remisión o participa en operaciones sujetas a detracciones, retenciones o percepciones?
        </label>
        <select id="peComprobantesEspeciales" data-pe>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Pista: útil para recordar controles tributarios y registros electrónicos asociados a SUNAT.
        </small>
      </div>

      <div class="filtro-campo">
        <label for="peInicioReciente">
          ¿La empresa inició actividades recientemente o está en etapa de constitución/arranque?
        </label>
        <select id="peInicioReciente" data-pe>
          <option value="">Seleccionar respuesta</option>
          <option value="si">Sí</option>
          <option value="no">No</option>
        </select>
        <small>
          Pista: cuando hay poco historial operativo, conviene proyectar ingresos y validar el régimen de alta.
        </small>
      </div>

      <div id="resultadoElegibilidadPE"
           class="revision-lista"
           aria-live="polite"
           style="margin-top:18px;">
        <p>
          Completa los campos para ver la orientación contable y tributaria preliminar.
        </p>
      </div>

      <div class="filtro-campo" style="margin-top:18px;">
        <label for="selectorMarcoContablePE">
          MARCO CONTABLE DE REFERENCIA PROPUESTO
        </label>
        <select id="selectorMarcoContablePE">
          <option value="">Completa primero el cuestionario</option>
        </select>
      </div>

      <div id="opcionNiifPlenasVoluntariaPE" hidden>
        <label>
          <input type="checkbox" id="peSolicitaNiifPlenasVoluntaria" data-pe>
          La entidad evalúa adoptar voluntariamente NIIF Plenas por política corporativa, financiamiento o proyección.
        </label>
      </div>

      <div class="filtro-campo" id="contenedorNotaContadorPE">
        <label for="detalleNotaContadorPE">
          NOTA TÉCNICA DEL CONTADOR / CONCILIACIÓN SUNAT
        </label>
        <input
          type="text"
          id="detalleNotaContadorPE"
          maxlength="200"
          placeholder="Ej. Revisar diferencias temporarias, libros electrónicos o régimen SUNAT"
        >
      </div>

      <p id="descripcionMarcoPE" aria-live="polite">
        Completa el cuestionario para ver las opciones disponibles.
      </p>

      <div class="revision-lista">
        <div>
          <span id="puntoValidacionPE" class="revision-punto pendiente"></span>
          <span>Revisión contable y validación tributaria SUNAT</span>
          <strong id="estadoValidacionPE">Pendiente</strong>
        </div>
      </div>

      <div style="margin-top:18px;">
        <button
          type="button"
          class="btn-principal"
          id="btnGuardarConfiguracionPE"
        >
          Guardar configuración Perú
        </button>
      </div>

      <p id="mensajeConfiguracionPE" role="status" aria-live="polite"></p>

      <small>
        Guía orientativa para fines de análisis y aprendizaje. La aplicación
        definitiva debe contrastarse con la normativa contable oficial vigente
        en el Perú, criterios de SUNAT y documentación de la entidad.
      </small>

    </div>
  `;
}

// ==========================================================
// 7. MOTOR DE ORIENTACIÓN CONTABLE Y TRIBUTARIA - PERÚ
// ==========================================================

(function () {
  "use strict";

  const CLAVE_ALMACEN = "edgar_configuracion_contable_v1";

  // Umbrales referenciales en UIT (ajustables según la regla o campaña del portal)
  const UMBRALES_UIT = {
    MICRO_MAX: 150,
    PYME_MAX: 2300,
    RMT_MAX: 1700
  };

  const MARCOS_PE = {
    NIIF_PLENAS: {
      codigo: "PE_NIIF_PLENAS",
      nombre: "NIIF Plenas (Marco completo)"
    },
    NIIF_PYMES: {
      codigo: "PE_NIIF_PYMES",
      nombre: "NIIF para las PYMES"
    },
    SIMPLIFICADO_MICRO: {
      codigo: "PE_MICRO_SIMPLIFICADO",
      nombre: "Marco simplificado / Microentidad (referencia)"
    }
  };

  const CAMPOS_OBLIGATORIOS = [
    "peSupervisadoMercado",
    "peSubsidiariaMatrizNiif",
    "peIngresosAnualesUIT",
    "peActivosTotalesUIT",
    "peTrabajadores",
    "peActividadPrincipal",
    "peOperacionesComplejas",
    "peComprobantesEspeciales",
    "peInicioReciente"
  ];

  const CAMPOS_NUMERICOS = [
    "peIngresosAnualesUIT",
    "peActivosTotalesUIT",
    "peTrabajadores"
  ];

  let resultadoActual = null;

  function obtenerContextoPeru() {
    const selectorEmpresa = document.getElementById("selectorEmpresa");
    return {
      pais: "PE",
      empresa: selectorEmpresa && selectorEmpresa.value ? selectorEmpresa.value : "demo"
    };
  }

  function obtenerClavePeru(empresa) {
    return "PE_" + empresa;
  }

  function leerConfiguraciones() {
    try {
      const datos = localStorage.getItem(CLAVE_ALMACEN);
      return datos ? JSON.parse(datos) : {};
    } catch (error) {
      console.error("EDGAR Perú: error leyendo configuraciones.", error);
      return {};
    }
  }

  function guardarConfiguraciones(datos) {
    try {
      localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(datos));
      return true;
    } catch (error) {
      console.error("EDGAR Perú: error guardando configuraciones.", error);
      return false;
    }
  }

  function obtenerRespuestasPeru() {
    const respuestas = {};

    CAMPOS_OBLIGATORIOS.forEach(function (id) {
      const campo = document.getElementById(id);
      respuestas[id] = campo ? campo.value.trim() : "";
    });

    const voluntario = document.getElementById("peSolicitaNiifPlenasVoluntaria");
    respuestas.peSolicitaNiifPlenasVoluntaria = voluntario ? voluntario.checked : false;

    const nota = document.getElementById("detalleNotaContadorPE");
    respuestas.detalleNotaContadorPE = nota ? nota.value.trim() : "";

    return respuestas;
  }

  function validarRespuestasPeru(respuestas) {
    const faltantes = CAMPOS_OBLIGATORIOS.filter(function (id) {
      if (respuestas[id] === "") return true;
      if (CAMPOS_NUMERICOS.includes(id)) {
        const valor = Number(respuestas[id]);
        return !Number.isFinite(valor) || valor < 0;
      }
      return false;
    });

    return {
      completo: faltantes.length === 0,
      faltantes: faltantes
    };
  }

  function estimarReferenciaTributariaSunat(ingresosUIT, inicioReciente, actividad) {
    if (inicioReciente) {
      return {
        etiqueta: "Evaluación inicial de alta tributaria (SUNAT)",
        nota: "Por inicio reciente, conviene validar tramos proyectados de UIT, emisión de comprobantes y condiciones del régimen elegido."
      };
    }

    if (ingresosUIT <= UMBRALES_UIT.RMT_MAX) {
      return {
        etiqueta: "Tramo compatible con evaluación MYPE Tributario / regímenes de menor escala",
        nota: "Ingresos dentro de referencia hasta 1,700 UIT; verificar requisitos, exclusiones y tramos de pago a cuenta ante SUNAT."
      };
    }

    if (actividad === "mixta_otros" || actividad === "profesional_independiente") {
      return {
        etiqueta: "Régimen General / revisión particular SUNAT",
        nota: "Supera el tramo de referencia de 1,700 UIT o requiere revisión específica de categoría y conciliación tributaria."
      };
    }

    return {
      etiqueta: "Tramo orientativo de Régimen General (SUNAT)",
      nota: "Al superar los 1,700 UIT de referencia, suele ubicarse en Régimen General con mayor detalle en libros/registros y cálculo de Renta."
    };
  }

  function evaluarMatrizPeru() {
    const respuestas = obtenerRespuestasPeru();
    const validacion = validarRespuestasPeru(respuestas);

    if (!validacion.completo) {
      return {
        completo: false,
        faltantes: validacion.faltantes,
        marco: null,
        disponibles: [],
        tributario: null,
        observaciones: ["Completa todas las preguntas obligatorias con valores válidos."]
      };
    }

    const si = function (id) {
      return respuestas[id] === "si";
    };

    const ingresosUIT = Number(respuestas.peIngresosAnualesUIT);
    const activosUIT = Number(respuestas.peActivosTotalesUIT);
    const trabajadores = Number(respuestas.peTrabajadores);

    const obligacionPublica = si("peSupervisadoMercado");
    const vinculoNiifPlenas = si("peSubsidiariaMatrizNiif");
    const operacionesComplejas = si("peOperacionesComplejas");
    const inicioReciente = si("peInicioReciente");

    const superaUmbralPyme =
      ingresosUIT > UMBRALES_UIT.PYME_MAX ||
      activosUIT > UMBRALES_UIT.PYME_MAX;

    const perfilMicro =
      !obligacionPublica &&
      !vinculoNiifPlenas &&
      !operacionesComplejas &&
      ingresosUIT <= UMBRALES_UIT.MICRO_MAX &&
      activosUIT <= UMBRALES_UIT.MICRO_MAX;

    let marcoKey = "NIIF_PYMES";
    let explicacion = "";
    const observaciones = [];

    if (obligacionPublica || superaUmbralPyme) {
      marcoKey = "NIIF_PLENAS";
      explicacion =
        "Por supervisión/obligación pública o escala económica superior al umbral de referencia de " +
        UMBRALES_UIT.PYME_MAX +
        " UIT, la orientación principal apunta a NIIF Plenas.";
    } else if (perfilMicro) {
      marcoKey = "SIMPLIFICADO_MICRO";
      explicacion =
        "Por escala reducida (hasta " +
        UMBRALES_UIT.MICRO_MAX +
        " UIT de referencia) y menor complejidad operativa, se orienta a un marco simplificado o de microentidad.";
    } else {
      marcoKey = "NIIF_PYMES";
      explicacion =
        "Con la escala y estructura reportadas, la orientación principal corresponde a NIIF para las PYMES.";
    }

    if (vinculoNiifPlenas && marcoKey !== "NIIF_PLENAS") {
      observaciones.push(
        "Existe vínculo con entidad que usa NIIF Plenas: revisa políticas contables del grupo y requerimientos de consolidación o reporte."
      );
    }

    if (operacionesComplejas && marcoKey === "SIMPLIFICADO_MICRO") {
      observaciones.push(
        "Hay operaciones complejas marcadas: evalúa si el marco simplificado cubre adecuadamente su medición y revelación."
      );
    }

    if (si("peComprobantesEspeciales")) {
      observaciones.push(
        "Recuerda alinear el control contable con detracciones, retenciones/percepciones, guías electrónicas y registros SUNAT."
      );
    }

    if (inicioReciente) {
      observaciones.push(
        "Por inicio reciente, revisa periódicamente el avance de ingresos/activos en UIT y la conciliación entre base contable y tributaria."
      );
    }

    if (trabajadores === 0 && ingresosUIT > 0) {
      observaciones.push(
        "Se registraron ingresos con 0 trabajadores: verifica si hay servicios de terceros, socios o personal no registrado en planilla."
      );
    }

    const disponibles = [MARCOS_PE[marcoKey].codigo];

    if (marcoKey === "SIMPLIFICADO_MICRO") {
      disponibles.push(MARCOS_PE.NIIF_PYMES.codigo);
    }

    if (marcoKey !== "NIIF_PLENAS" && respuestas.peSolicitaNiifPlenasVoluntaria) {
      disponibles.push(MARCOS_PE.NIIF_PLENAS.codigo);
    }

    const tributario = estimarReferenciaTributariaSunat(
      ingresosUIT,
      inicioReciente,
      respuestas.peActividadPrincipal
    );

    return {
      completo: true,
      marco: marcoKey,
      nombreMarco: MARCOS_PE[marcoKey].nombre,
      explicacion: explicacion,
      disponibles: disponibles,
      tributario: tributario,
      observaciones: observaciones
    };
  }

  function mostrarResultadoPeru(resultado) {
    const contenedor = document.getElementById("resultadoElegibilidadPE");
    const selector = document.getElementById("selectorMarcoContablePE");
    const descripcion = document.getElementById("descripcionMarcoPE");
    const opcionVoluntaria = document.getElementById("opcionNiifPlenasVoluntariaPE");

    if (!contenedor) return;

    if (!resultado.completo) {
      contenedor.innerHTML =
        "<p>Completa todas las preguntas obligatorias con valores válidos para generar tu guía.</p>";

      if (selector) {
        selector.innerHTML = '<option value="">Completa primero el cuestionario</option>';
      }

      if (descripcion) {
        descripcion.textContent = "Faltan respuestas para habilitar los marcos de referencia.";
      }

      if (opcionVoluntaria) {
        opcionVoluntaria.hidden = true;
      }
      return;
    }

    let html = "<h4>Marco contable orientativo: " + resultado.nombreMarco + "</h4>";
    html += "<p>" + resultado.explicacion + "</p>";

    if (resultado.tributario) {
      html +=
        "<p><strong>Referencia tributaria SUNAT:</strong> " +
        resultado.tributario.etiqueta +
        " — " +
        resultado.tributario.nota +
        "</p>";
    }

    if (resultado.observaciones.length) {
      html += "<p><strong>Puntos clave para el contador:</strong></p><ul>";
      resultado.observaciones.forEach(function (obs) {
        html += "<li>" + obs + "</li>";
      });
      html += "</ul>";
    }

    contenedor.innerHTML = html;

    if (selector) {
      const seleccionAnterior = selector.value;
      selector.innerHTML = '<option value="">Seleccionar marco contable</option>';

      resultado.disponibles.forEach(function (codigo) {
        const marco = Object.values(MARCOS_PE).find(function (item) {
          return item.codigo === codigo;
        });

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

    if (opcionVoluntaria) {
      opcionVoluntaria.hidden = resultado.marco === "NIIF_PLENAS";
    }

    if (descripcion) {
      descripcion.textContent =
        "Elige el marco contable de referencia y guarda tu configuración para esta empresa.";
    }
  }

  function evaluarPeru() {
    resultadoActual = evaluarMatrizPeru();
    mostrarResultadoPeru(resultadoActual);
    return resultadoActual;
  }

  function actualizarEstadoValidacionVisual(validado) {
    const estado = document.getElementById("estadoValidacionPE");
    const punto = document.getElementById("puntoValidacionPE");

    if (estado) {
      estado.textContent = validado ? "Validado" : "Pendiente";
    }
    if (punto) {
      punto.classList.toggle("pendiente", !validado);
      punto.classList.toggle("validado", Boolean(validado));
    }
  }

  function guardarSeleccionPeru() {
    const mensaje = document.getElementById("mensajeConfiguracionPE");
    const resultado = evaluarPeru();

    if (!resultado.completo) {
      if (mensaje) {
        mensaje.textContent = "Completa todas las preguntas obligatorias antes de guardar.";
      }
      return;
    }

    const selector = document.getElementById("selectorMarcoContablePE");
    const marco = selector ? selector.value : "";

    if (!marco || !resultado.disponibles.includes(marco)) {
      if (mensaje) {
        mensaje.textContent = "Selecciona un marco contable disponible.";
      }
      return;
    }

    const contexto = obtenerContextoPeru();
    const configuraciones = leerConfiguraciones();
    const clave = obtenerClavePeru(contexto.empresa);

    const marcoEncontrado = Object.values(MARCOS_PE).find(function (item) {
      return item.codigo === marco;
    });

    const nota = document.getElementById("detalleNotaContadorPE");

    const configuracion = {
      empresa: contexto.empresa,
      pais: "PE",
      marcoContable: marco,
      nombreMarco: marcoEncontrado ? marcoEncontrado.nombre : "",
      cuestionarioPeru: obtenerRespuestasPeru(),
      resultadoOrientativo: resultado,
      detalleNotaContadorPE: nota ? nota.value.trim() : "",
      validacionLegal: false,
      estado: "pendiente_validacion",
      actualizadoEn: new Date().toISOString()
    };

    configuraciones[clave] = configuracion;

    if (!guardarConfiguraciones(configuraciones)) {
      if (mensaje) {
        mensaje.textContent = "No fue posible guardar la configuración en este navegador.";
      }
      return;
    }

    actualizarEstadoValidacionVisual(false);

    if (mensaje) {
      mensaje.textContent =
        "Configuración de Perú guardada correctamente. Recuerda validar la normativa vigente y criterios SUNAT.";
    }

    console.log("EDGAR Perú: configuración preliminar guardada.", configuracion);
  }

  function cargarRespuestasPeru(configuracion) {
    const respuestas =
      configuracion && configuracion.cuestionarioPeru
        ? configuracion.cuestionarioPeru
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

    const nota = document.getElementById("detalleNotaContadorPE");
    if (nota && typeof configuracion?.detalleNotaContadorPE === "string") {
      nota.value = configuracion.detalleNotaContadorPE;
    }
  }

  function cargarConfiguracionPeru() {
    const contexto = obtenerContextoPeru();
    const configuraciones = leerConfiguraciones();
    const clave = obtenerClavePeru(contexto.empresa);
    const configuracion = configuraciones[clave];

    const mensaje = document.getElementById("mensajeConfiguracionPE");
    if (mensaje) mensaje.textContent = "";

    if (configuracion) {
      cargarRespuestasPeru(configuracion);
      actualizarEstadoValidacionVisual(Boolean(configuracion.validacionLegal));
    } else {
      actualizarEstadoValidacionVisual(false);
    }

    const resultado = evaluarPeru();

    if (
      configuracion &&
      configuracion.marcoContable &&
      resultado.disponibles.includes(configuracion.marcoContable)
    ) {
      const selector = document.getElementById("selectorMarcoContablePE");
      if (selector) {
        selector.value = configuracion.marcoContable;
      }
    }
  }

  function conectarEventosPeru() {
    const cuestionario = document.getElementById("cuestionarioPeru");
    if (!cuestionario || cuestionario.dataset.eventosConectados === "1") {
      return;
    }

    cuestionario
      .querySelectorAll("[data-pe]")
      .forEach(function (campo) {
        campo.addEventListener("change", evaluarPeru);
        campo.addEventListener("input", evaluarPeru);
      });

    const boton = document.getElementById("btnGuardarConfiguracionPE");
    if (boton) {
      boton.addEventListener("click", guardarSeleccionPeru);
    }

    const selectorEmpresa = document.getElementById("selectorEmpresa");
    if (selectorEmpresa && selectorEmpresa.dataset.peBound !== "1") {
      selectorEmpresa.addEventListener("change", cargarConfiguracionPeru);
      selectorEmpresa.dataset.peBound = "1";
    }

    cuestionario.dataset.eventosConectados = "1";
  }

  function montar(contenedor) {
    const destino =
      typeof contenedor === "string"
        ? document.getElementById(contenedor)
        : contenedor;

    if (!destino) {
      console.error("EDGAR Perú: no se encontró el contenedor.");
      return false;
    }

    if (!document.getElementById("cuestionarioPeru")) {
      destino.insertAdjacentHTML("beforeend", crearCuestionarioPeru());
    }

    const cuestionario = document.getElementById("cuestionarioPeru");
    if (cuestionario) {
      cuestionario.hidden = false;
    }

    conectarEventosPeru();
    cargarConfiguracionPeru();

    return true;
  }

  function mostrar() {
    const cuestionario = document.getElementById("cuestionarioPeru");
    if (cuestionario) {
      cuestionario.hidden = false;
      cargarConfiguracionPeru();
    }
  }

  function ocultar() {
    const cuestionario = document.getElementById("cuestionarioPeru");
    if (cuestionario) {
      cuestionario.hidden = true;
    }
  }

  window.EdgarContadorPeru = Object.freeze({
    montar: montar,
    mostrar: mostrar,
    ocultar: ocultar,
    evaluar: evaluarPeru,
    guardar: guardarSeleccionPeru,
    cargar: cargarConfiguracionPeru,
    obtenerRespuestas: obtenerRespuestasPeru,
    obtenerMarcos: function () {
      return Object.values(MARCOS_PE);
    }
  });

})();