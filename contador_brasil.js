// ==========================================================
// MÓDULO CONTABLE INDEPENDIENTE - BRASIL (CPC / IFRS)
// ==========================================================

(function () {
  "use strict";

  const CLAVE_ALMACEN = "edgar_configuracion_contable_v1";

  const MARCOS_BR = {
    CPC_COMPLETO: {
      codigo: "BR_CPC_IFRS",
      nombre: "Normas CPC convergidas con IFRS completas (Sociedades de Grande Porte / Obligación pública)"
    },
    CPC_PME: {
      codigo: "BR_CPC_PME",
      nombre: "CPC PME (NBC TG 1000 - Pequeñas y Medianas Empresas)"
    },
    REGIMEN_ESPECIAL: {
      codigo: "BR_REGIMEN_ESPECIAL",
      nombre: "Normativa / régimen especial o sectorial aplicable en Brasil"
    }
  };

  const CAMPOS_OBLIGATORIOS_BR = [
    "brTipoEntidad",
    "brActividad",
    "brInteresPublico",
    "brRegulada",
    "brAutoridad",
    "brEmisora",
    "brGrandePorte",
    "brVinculoExtranjero",
    "brConsolidacion",
    "brNormativaExtranjera",
    "brSectorPublico",
    "brCriteriosEspeciales",
    "brAuditoria"
  ];

  let resultadoActualBR = null;

  // ----------------------------------------------------------
  // 1. CONSTRUCCIÓN DEL CUESTIONARIO BRASILEÑO
  // ----------------------------------------------------------

  function crearCuestionarioBrasil() {
    return `
      <div id="cuestionarioBrasil" hidden>

        <div class="panel-cabecera">
          <div>
            <span class="sobretitulo">CLASIFICACIÓN NORMATIVA</span>
            <h3>Cuestionario de elegibilidad - Brasil</h3>
          </div>
          <span class="estado-modulo">Evaluación preliminar</span>
        </div>

        <p>
          Responde con información de la entidad y sus operaciones en Brasil.
          El resultado ofrecerá una orientación preliminar sobre el marco
          contable aplicable (pronunciamientos del CPC y convergencia IFRS).
        </p>

        <h4>A. Naturaleza de la entidad</h4>

        <div class="filtro-campo">
          <label for="brTipoEntidad">
            Tipo de entidad o forma societaria
          </label>
          <select id="brTipoEntidad" data-br>
            <option value="">Seleccionar tipo</option>
            <option value="ltda">Sociedade Limitada (LTDA)</option>
            <option value="sa">Sociedade Anônima (S.A.)</option>
            <option value="empresario_individual">Empresário Individual / EIRELI / SLU</option>
            <option value="entidad_publica">Entidad del sector público</option>
            <option value="otra">Otra figura jurídica</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="brActividad">
            Actividad económica principal
          </label>
          <select id="brActividad" data-br>
            <option value="">Seleccionar actividad</option>
            <option value="comercio">Comercio</option>
            <option value="servicios">Servicios</option>
            <option value="industria">Industria / Manufactura</option>
            <option value="construccion">Construcción</option>
            <option value="financiera">Institución financiera</option>
            <option value="aseguradora">Seguros y previsión</option>
            <option value="gubernamental">Administración pública</option>
            <option value="otra">Otra actividad</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="brInteresPublico">
            ¿La entidad tiene obligación pública de rendir cuentas o capta recursos del público?
          </label>
          <select id="brInteresPublico" data-br>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <h4>B. Regulación, supervisión y dimensión</h4>

        <div class="filtro-campo">
          <label for="brRegulada">
            ¿La entidad está sujeta a supervisión de autoridad reguladora brasileña?
          </label>
          <select id="brRegulada" data-br>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="brAutoridad">
            Autoridad o entidad supervisora principal
          </label>
          <select id="brAutoridad" data-br>
            <option value="">Seleccionar autoridad</option>
            <option value="CVM">CVM (Comissão de Valores Mobiliários)</option>
            <option value="BCB">Banco Central do Brasil (BCB)</option>
            <option value="SUSEP">SUSEP</option>
            <option value="otra">Otra autoridad o regulador</option>
            <option value="ninguna">Ninguna</option>
            <option value="desconoce">Desconoce</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="brEmisora">
            ¿Es compañía abierta o emite valores en el mercado de capitales?
          </label>
          <select id="brEmisora" data-br>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="brGrandePorte">
            ¿Califica como sociedade de grande porte (por activos totales o ingresos brutos anuales según Ley 11.638/2007)?
          </label>
          <select id="brGrandePorte" data-br>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <h4>C. Vínculos empresariales internacionales</h4>

        <div class="filtro-campo">
          <label for="brVinculoExtranjero">
            ¿Es subsidiaria, controlada o sucursal de entidad extranjera?
          </label>
          <select id="brVinculoExtranjero" data-br>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="brConsolidacion">
            ¿Forma parte de un grupo que elabora estados financieros consolidados?
          </label>
          <select id="brConsolidacion" data-br>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="brNormativaExtranjera">
            ¿La matriz o el grupo exige reportes bajo IFRS / normas internacionales?
          </label>
          <select id="brNormativaExtranjera" data-br>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <h4>D. Condiciones especiales de información financiera</h4>

        <div class="filtro-campo">
          <label for="brSectorPublico">
            ¿Pertenece al sector público brasileño (NBC TSP / contabilidad pública)?
          </label>
          <select id="brSectorPublico" data-br>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="brCriteriosEspeciales">
            ¿Aplica criterios contables especiales o regímenes simplificados / sectoriales?
          </label>
          <select id="brCriteriosEspeciales" data-br>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <div class="filtro-campo">
          <label for="brAuditoria">
            ¿Está obligada a auditoría independiente por ley o regulación?
          </label>
          <select id="brAuditoria" data-br>
            <option value="">Seleccionar respuesta</option>
            <option value="si">Sí</option>
            <option value="no">No</option>
            <option value="desconoce">No lo sabe</option>
          </select>
        </div>

        <div id="resultadoElegibilidadBR"
             class="revision-lista"
             aria-live="polite"
             style="margin-top:18px;">
          <p>
            Completa las preguntas para obtener una orientación sobre el marco contable en Brasil.
          </p>
        </div>

        <div class="filtro-campo" style="margin-top:18px;">
          <label for="selectorMarcoContableBR">
            MARCO DE INFORMACIÓN FINANCIERA PROPUESTO
          </label>
          <select id="selectorMarcoContableBR">
            <option value="">Completa primero el cuestionario</option>
          </select>
        </div>

        <div class="filtro-campo" id="contenedorMarcoLocalBR" hidden>
          <label for="detalleMarcoLocalBR">
            DETALLE DEL MARCO / DISPOSICIÓN APLICABLE
          </label>
          <input
            type="text"
            id="detalleMarcoLocalBR"
            maxlength="200"
            placeholder="Indicar CPC, NBC, regulador o disposición aplicable"
          >
        </div>

        <p id="descripcionMarcoBR" aria-live="polite">
          Completa el cuestionario para conocer las opciones disponibles.
        </p>

        <div class="revision-lista">
          <div>
            <span class="revision-punto pendiente"></span>
            <span>Validación documental y normativa</span>
            <strong id="estadoValidacionMarcoBR">Pendiente</strong>
          </div>
        </div>

        <div style="margin-top:18px;">
          <button
            type="button"
            class="btn-principal"
            id="btnGuardarMarcoBrasil"
          >
            Guardar configuración
          </button>
        </div>

        <p id="mensajeMarcoBrasil"
           role="status"
           aria-live="polite"></p>

        <small>
          Resultado orientativo. La clasificación definitiva requiere verificar
          la legislación societaria y tributaria brasileña, los pronunciamientos del
          CPC / CFC y las disposiciones de la autoridad competente.
        </small>

      </div>
    `;
  }

  // ----------------------------------------------------------
  // 2. CONTEXTO Y ALMACENAMIENTO
  // ----------------------------------------------------------

  function obtenerContextoBrasil() {
    const selectorEmpresa = document.getElementById("selectorEmpresa");

    return {
      pais: "BR",
      empresa: selectorEmpresa ? selectorEmpresa.value : "demo"
    };
  }

  function obtenerClaveBrasil(empresa) {
    return "BR_" + empresa;
  }

  function leerConfiguracionesBrasil() {
    try {
      const datos = localStorage.getItem(CLAVE_ALMACEN);
      return datos ? JSON.parse(datos) : {};
    } catch (error) {
      console.error("EDGAR Brasil: error leyendo configuraciones.", error);
      return {};
    }
  }

  function guardarConfiguracionesBrasilEnAlmacen(datos) {
    try {
      localStorage.setItem(CLAVE_ALMACEN, JSON.stringify(datos));
      return true;
    } catch (error) {
      console.error("EDGAR Brasil: error guardando configuraciones.", error);
      return false;
    }
  }

  // ----------------------------------------------------------
  // 3. CAPTURA, VALIDACIÓN Y EVALUACIÓN NORMATIVA (BRASIL)
  // ----------------------------------------------------------

  function obtenerRespuestasBrasil(contenedor) {
    const raiz = contenedor || document;
    const respuestas = {};

    CAMPOS_OBLIGATORIOS_BR.forEach(function (id) {
      const campo = raiz.querySelector("#" + id) || document.getElementById(id);
      respuestas[id] = campo ? String(campo.value || "").trim() : "";
    });

    const detalle =
      raiz.querySelector("#detalleMarcoLocalBR") ||
      document.getElementById("detalleMarcoLocalBR");

    respuestas.detalleMarcoLocalBR = detalle ? detalle.value.trim() : "";

    return respuestas;
  }

  function validarRespuestasBrasil(respuestas) {
    const faltantes = CAMPOS_OBLIGATORIOS_BR.filter(function (id) {
      return respuestas[id] === "";
    });

    return {
      completo: faltantes.length === 0,
      faltantes: faltantes
    };
  }

  function evaluarMatrizBrasil(contenedor) {
    const respuestas = obtenerRespuestasBrasil(contenedor);
    const validacion = validarRespuestasBrasil(respuestas);

    if (!validacion.completo) {
      return {
        completo: false,
        faltantes: validacion.faltantes,
        marcoSugerido: null,
        disponibles: [],
        observaciones: ["Completa todas las preguntas obligatorias."]
      };
    }

    const esSi = function (campo) {
      return respuestas[campo] === "si";
    };

    const observaciones = [];
    const disponibles = [];

    const esSectorPublico =
      esSi("brSectorPublico") ||
      respuestas.brTipoEntidad === "entidad_publica" ||
      respuestas.brActividad === "gubernamental";

    const requiereCpcCompleto =
      esSi("brEmisora") ||
      esSi("brInteresPublico") ||
      esSi("brGrandePorte") ||
      respuestas.brActividad === "financiera" ||
      respuestas.brActividad === "aseguradora" ||
      (esSi("brRegulada") &&
        ["CVM", "BCB", "SUSEP"].includes(respuestas.brAutoridad)) ||
      (esSi("brNormativaExtranjera") && esSi("brConsolidacion"));

    const tieneRegimenEspecial =
      esSectorPublico || esSi("brCriteriosEspeciales");

    let marcoSugerido = "CPC_PME";
    let explicacion = "";

    if (esSectorPublico) {
      marcoSugerido = "REGIMEN_ESPECIAL";
      explicacion =
        "La entidad presenta características del sector público o normativa específica en Brasil. " +
        "Corresponde revisar las normas contables aplicables al sector público (NBC TSP) y disposiciones locales.";
      observaciones.push(
        "Verificar si aplica contabilidad pública / NBC TSP o normativa presupuestaria y de control específica."
      );
    } else if (requiereCpcCompleto) {
      marcoSugerido = "CPC_COMPLETO";
      explicacion =
        "Las respuestas apuntan a una entidad con obligación pública de rendir cuentas, " +
        "sociedade de grande porte, supervisión especializada o consolidación/exigencia IFRS, " +
        "orientándose preliminarmente hacia los pronunciamientos CPC convergidos con IFRS completas.";

      if (esSi("brGrandePorte")) {
        observaciones.push(
          "Sociedade de grande porte: verificar exigencias de escrituración, elaboración de estados financieros y auditoría independiente."
        );
      }
      if (esSi("brEmisora") || respuestas.brAutoridad === "CVM") {
        observaciones.push(
          "Revisar normas y plazos emitidos por la CVM para compañías abiertas y emisores."
        );
      }
      if (["BCB", "SUSEP"].includes(respuestas.brAutoridad)) {
        observaciones.push(
          "Confirmar criterios complementarios o planos contables exigidos por " +
            respuestas.brAutoridad +
            "."
        );
      }
    } else {
      marcoSugerido = "CPC_PME";
      explicacion =
        "Con las respuestas registradas, la entidad se orienta preliminarmente hacia " +
        "CPC PME (NBC TG 1000) para pequeñas y medianas empresas en Brasil, sin perjuicio " +
        "de la revisión documental y del régimen tributario o societario.";

      if (esSi("brVinculoExtranjero") || esSi("brNormativaExtranjera")) {
        observaciones.push(
          "Existen vínculos o requerimientos internacionales: validar si la matriz solicita ajustes o reportes adicionales bajo IFRS."
        );
      }
      if (tieneRegimenEspecial) {
        observaciones.push(
          "Se reportan criterios o regímenes especiales: evaluar si aplica una disposición particular adicional."
        );
      }
    }

    if (esSi("brAuditoria")) {
      observaciones.push(
        "La entidad indica obligación de auditoría: verificar el alcance y los requisitos de estados financieros auditados."
      );
    }

    disponibles.push(MARCOS_BR[marcoSugerido].codigo);

    if (marcoSugerido === "CPC_PME") {
      disponibles.push(MARCOS_BR.CPC_COMPLETO.codigo);
      if (tieneRegimenEspecial) {
        disponibles.push(MARCOS_BR.REGIMEN_ESPECIAL.codigo);
      }
    } else if (marcoSugerido === "CPC_COMPLETO") {
      disponibles.push(MARCOS_BR.CPC_PME.codigo);
      if (tieneRegimenEspecial) {
        disponibles.push(MARCOS_BR.REGIMEN_ESPECIAL.codigo);
      }
    } else if (marcoSugerido === "REGIMEN_ESPECIAL") {
      disponibles.push(MARCOS_BR.CPC_PME.codigo);
      disponibles.push(MARCOS_BR.CPC_COMPLETO.codigo);
    }

    return {
      completo: true,
      marcoSugerido: marcoSugerido,
      nombreMarcoSugerido: MARCOS_BR[marcoSugerido].nombre,
      explicacion: explicacion,
      disponibles: disponibles,
      observaciones: observaciones
    };
  }

  // ----------------------------------------------------------
  // 4. PRESENTACIÓN EN PANTALLA
  // ----------------------------------------------------------

  function actualizarVisibilidadDetalleLocal(contenedor, codigoMarco) {
    const raiz = contenedor || document;
    const cajaDetalle =
      raiz.querySelector("#contenedorMarcoLocalBR") ||
      document.getElementById("contenedorMarcoLocalBR");

    if (!cajaDetalle) return;

    cajaDetalle.hidden = codigoMarco !== MARCOS_BR.REGIMEN_ESPECIAL.codigo;
  }

  function actualizarDescripcionMarco(contenedor, codigoMarco) {
    const raiz = contenedor || document;
    const descripcion =
      raiz.querySelector("#descripcionMarcoBR") ||
      document.getElementById("descripcionMarcoBR");

    if (!descripcion) return;

    const marcoEncontrado = Object.values(MARCOS_BR).find(function (item) {
      return item.codigo === codigoMarco;
    });

    if (!marcoEncontrado) {
      descripcion.textContent =
        "Selecciona el marco contable propuesto para orientar la configuración.";
      return;
    }

    descripcion.textContent =
      "Marco seleccionado: " +
      marcoEncontrado.nombre +
      ". Sujeto a validación documental y normativa.";
  }

  function presentarResultadoBrasil(contenedor, datos) {
    const raiz = contenedor || document;
    const cajaResultado =
      raiz.querySelector("#resultadoElegibilidadBR") ||
      document.getElementById("resultadoElegibilidadBR");
    const selector =
      raiz.querySelector("#selectorMarcoContableBR") ||
      document.getElementById("selectorMarcoContableBR");

    if (!cajaResultado) return;

    if (!datos || !datos.completo) {
      cajaResultado.innerHTML =
        "<p>Completa las preguntas obligatorias para evaluar la entidad en Brasil.</p>";

      if (selector) {
        selector.innerHTML =
          '<option value="">Completa primero el cuestionario</option>';
      }

      actualizarDescripcionMarco(raiz, "");
      actualizarVisibilidadDetalleLocal(raiz, "");
      return;
    }

    let html =
      "<h4>Orientación preliminar: " +
      datos.nombreMarcoSugerido +
      "</h4>";
    html += "<p>" + datos.explicacion + "</p>";

    if (datos.observaciones && datos.observaciones.length > 0) {
      html += "<ul>";
      datos.observaciones.forEach(function (obs) {
        html += "<li>" + obs + "</li>";
      });
      html += "</ul>";
    }

    cajaResultado.innerHTML = html;

    if (selector) {
      const valorAnterior = selector.value;
      selector.innerHTML =
        '<option value="">Seleccionar marco contable</option>';

      datos.disponibles.forEach(function (codigo) {
        const marco = Object.values(MARCOS_BR).find(function (item) {
          return item.codigo === codigo;
        });

        if (marco) {
          const opcion = document.createElement("option");
          opcion.value = marco.codigo;
          opcion.textContent = marco.nombre;
          selector.appendChild(opcion);
        }
      });

      if (datos.disponibles.includes(valorAnterior)) {
        selector.value = valorAnterior;
      } else if (datos.disponibles.length > 0) {
        selector.value = datos.disponibles[0];
      }

      actualizarDescripcionMarco(raiz, selector.value);
      actualizarVisibilidadDetalleLocal(raiz, selector.value);
    }
  }

  function evaluarCuestionarioBrasil(contenedor) {
    resultadoActualBR = evaluarMatrizBrasil(contenedor);
    presentarResultadoBrasil(contenedor, resultadoActualBR);
    return resultadoActualBR;
  }

  // ----------------------------------------------------------
  // 5. GUARDAR Y CARGAR CONFIGURACIÓN
  // ----------------------------------------------------------

  function guardarConfiguracionBrasil(contenedor) {
    const raiz = contenedor || document;
    const mensaje =
      raiz.querySelector("#mensajeMarcoBrasil") ||
      document.getElementById("mensajeMarcoBrasil");

    const datos = evaluarCuestionarioBrasil(raiz);

    if (!datos.completo) {
      if (mensaje) {
        mensaje.textContent =
          "Completa todas las preguntas obligatorias antes de guardar.";
      }
      return false;
    }

    const selector =
      raiz.querySelector("#selectorMarcoContableBR") ||
      document.getElementById("selectorMarcoContableBR");
    const marcoSeleccionado = selector ? selector.value : "";

    if (!marcoSeleccionado || !datos.disponibles.includes(marcoSeleccionado)) {
      if (mensaje) {
        mensaje.textContent =
          "Selecciona un marco contable disponible para Brasil.";
      }
      return false;
    }

    const contexto = obtenerContextoBrasil();
    const configuraciones = leerConfiguracionesBrasil();
    const clave = obtenerClaveBrasil(contexto.empresa);

    const marcoEncontrado = Object.values(MARCOS_BR).find(function (item) {
      return item.codigo === marcoSeleccionado;
    });

    const detalle =
      raiz.querySelector("#detalleMarcoLocalBR") ||
      document.getElementById("detalleMarcoLocalBR");

    const registro = {
      empresa: contexto.empresa,
      pais: "BR",
      marcoContable: marcoSeleccionado,
      nombreMarco: marcoEncontrado ? marcoEncontrado.nombre : "",
      cuestionarioBrasil: obtenerRespuestasBrasil(raiz),
      resultadoElegibilidad: datos,
      detalleMarcoLocalBR: detalle ? detalle.value.trim() : "",
      validacionLegal: false,
      estado: "pendiente_validacion",
      actualizadoEn: new Date().toISOString()
    };

    configuraciones[clave] = registro;

    const guardadoOk = guardarConfiguracionesBrasilEnAlmacen(configuraciones);

    const estadoValidacion =
      raiz.querySelector("#estadoValidacionMarcoBR") ||
      document.getElementById("estadoValidacionMarcoBR");

    if (estadoValidacion && guardadoOk) {
      estadoValidacion.textContent = "Pendiente de validación";
    }

    if (mensaje) {
      mensaje.textContent = guardadoOk
        ? "Configuración contable de Brasil guardada correctamente (pendiente de validación)."
        : "No fue posible guardar la configuración en este navegador.";
    }

    return guardadoOk;
  }

  function cargarConfiguracionBrasil(contenedor) {
    const raiz = contenedor || document;
    const contexto = obtenerContextoBrasil();
    const configuraciones = leerConfiguracionesBrasil();
    const clave = obtenerClaveBrasil(contexto.empresa);
    const guardada = configuraciones[clave];

    const mensaje =
      raiz.querySelector("#mensajeMarcoBrasil") ||
      document.getElementById("mensajeMarcoBrasil");

    if (mensaje) {
      mensaje.textContent = "";
    }

    if (guardada && guardada.cuestionarioBrasil) {
      Object.keys(guardada.cuestionarioBrasil).forEach(function (campoId) {
        const campo =
          raiz.querySelector("#" + campoId) || document.getElementById(campoId);
        if (campo) {
          campo.value = guardada.cuestionarioBrasil[campoId];
        }
      });
    }

    const datos = evaluarCuestionarioBrasil(raiz);

    if (
      guardada &&
      guardada.marcoContable &&
      datos.disponibles &&
      datos.disponibles.includes(guardada.marcoContable)
    ) {
      const selector =
        raiz.querySelector("#selectorMarcoContableBR") ||
        document.getElementById("selectorMarcoContableBR");
      if (selector) {
        selector.value = guardada.marcoContable;
        actualizarDescripcionMarco(raiz, selector.value);
        actualizarVisibilidadDetalleLocal(raiz, selector.value);
      }
    }
  }

  // ----------------------------------------------------------
  // 6. EVENTOS, MONTAJE Y API PÚBLICA - BRASIL
  // ----------------------------------------------------------

  function conectarEventosBrasil(contenedor) {
    const raiz = contenedor || document;

    raiz.querySelectorAll("[data-br]").forEach(function (campo) {
      if (!campo.dataset.eventoConectado) {
        campo.addEventListener("change", function () {
          evaluarCuestionarioBrasil(raiz);
        });
        campo.addEventListener("input", function () {
          evaluarCuestionarioBrasil(raiz);
        });
        campo.dataset.eventoConectado = "true";
      }
    });

    const selectorMarco =
      raiz.querySelector("#selectorMarcoContableBR") ||
      document.getElementById("selectorMarcoContableBR");

    if (selectorMarco && !selectorMarco.dataset.eventoConectado) {
      selectorMarco.addEventListener("change", function () {
        actualizarDescripcionMarco(raiz, selectorMarco.value);
        actualizarVisibilidadDetalleLocal(raiz, selectorMarco.value);
      });
      selectorMarco.dataset.eventoConectado = "true";
    }

    const botonGuardar =
      raiz.querySelector("#btnGuardarMarcoBrasil") ||
      document.getElementById("btnGuardarMarcoBrasil");

    if (botonGuardar && !botonGuardar.dataset.eventoConectado) {
      botonGuardar.addEventListener("click", function () {
        guardarConfiguracionBrasil(raiz);
      });
      botonGuardar.dataset.eventoConectado = "true";
    }

    const selectorEmpresa = document.getElementById("selectorEmpresa");
    if (selectorEmpresa && !selectorEmpresa.dataset.eventoBrasilConectado) {
      selectorEmpresa.addEventListener("change", function () {
        cargarConfiguracionBrasil(raiz);
      });
      selectorEmpresa.dataset.eventoBrasilConectado = "true";
    }
  }

  function montar(contenedor) {
    const destino =
      typeof contenedor === "string"
        ? document.getElementById(contenedor)
        : contenedor;

    if (!destino) {
      console.error("EDGAR Brasil: no se encontró el contenedor.");
      return false;
    }

    if (!destino.querySelector("#cuestionarioBrasil")) {
      destino.insertAdjacentHTML("beforeend", crearCuestionarioBrasil());
    }

    mostrar();
    conectarEventosBrasil(destino);
    cargarConfiguracionBrasil(destino);

    return true;
  }

  function mostrar() {
    const cuestionario = document.getElementById("cuestionarioBrasil");
    if (cuestionario) {
      cuestionario.hidden = false;
    }
  }

  function ocultar() {
    const cuestionario = document.getElementById("cuestionarioBrasil");
    if (cuestionario) {
      cuestionario.hidden = true;
    }
  }

  window.EdgarContadorBrasil = Object.freeze({
    montar: montar,
    mostrar: mostrar,
    ocultar: ocultar,
    evaluar: function () {
      return evaluarCuestionarioBrasil(
        document.getElementById("contenedorCuestionarioBR")
      );
    },
    guardar: function () {
      return guardarConfiguracionBrasil(
        document.getElementById("contenedorCuestionarioBR")
      );
    },
    cargar: function () {
      cargarConfiguracionBrasil(
        document.getElementById("contenedorCuestionarioBR")
      );
    },
    obtenerRespuestas: function () {
      return obtenerRespuestasBrasil(
        document.getElementById("contenedorCuestionarioBR")
      );
    },
    obtenerMarcos: function () {
      return Object.values(MARCOS_BR);
    }
  });

  console.log("EDGAR Brasil: módulo independiente disponible.");
})();