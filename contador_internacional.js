

/* ============================================================
   EDGAR SAAS - COORDINADOR CONTABLE INTERNACIONAL
   Archivo: contador_internacional.js
   Arquitectura: módulos independientes por país
   ============================================================ */

(function () {
  "use strict";

  const VERSION = "3.0.0";
  const CLAVE_ALMACEN = "edgar_configuracion_contable_v1";

  const JURISDICCIONES = {
    CO: { nombre: "Colombia", moneda: "COP" },
    CL: { nombre: "Chile", moneda: "CLP" },
    MX: { nombre: "México", moneda: "MXN" },
    BR: { nombre: "Brasil", moneda: "BRL" },
    PE: { nombre: "Perú", moneda: "PEN" },
    PR: { nombre: "Puerto Rico", moneda: "USD" },
    US: { nombre: "Estados Unidos", moneda: "USD" },
    AR: { nombre: "Argentina", moneda: "ARS" },
    EC: { nombre: "Ecuador", moneda: "USD" },
    CA: { nombre: "Canadá", moneda: "CAD" },
    CR: { nombre: "Costa Rica", moneda: "CRC" },
    PA: { nombre: "Panamá", moneda: "USD" }
  };

  const MARCOS_CONTABLES = [
    {
      codigo: "NIIF_COMPLETAS",
      nombre: "NIIF completas",
      descripcion:
        "Normas Internacionales de Información Financiera completas."
    },
    {
      codigo: "NIIF_PYMES",
      nombre: "NIIF para las PYMES",
      descripcion:
        "Norma Internacional de Información Financiera para las PYMES."
    },
    {
      codigo: "MARCO_LOCAL",
      nombre: "Marco contable local especial",
      descripcion:
        "Marco específico establecido por la regulación local."
    }
  ];

 let empresaActual = null;
  let paisActual = null;

  let colombiaMontado = false;
  let chileMontado = false;
  let mexicoMontado = false;
  let brasilMontado = false;
  let peruMontado = false;
  let puertoRicoMontado = false;
  let estadosUnidosMontado = false;
  let argentinaMontado = false;
  let ecuadorMontado = false;
  let canadaMontado = false;
  let costaRicaMontado = false;
  let panamaMontado = false;
  // ----------------------------------------------------------
  // 1. CONTEXTO DE EMPRESA Y PAÍS
  // ----------------------------------------------------------

  function obtenerContexto() {
    const selectorPais = document.getElementById("selectorPais");
    const selectorEmpresa = document.getElementById("selectorEmpresa");

    return {
      pais: selectorPais ? selectorPais.value : "CO",
      empresa: selectorEmpresa ? selectorEmpresa.value : "demo"
    };
  }

  function obtenerClaveEmpresa(pais, empresa) {
    return `${pais}_${empresa}`;
  }

  // ----------------------------------------------------------
  // 2. ALMACENAMIENTO
  // ----------------------------------------------------------

  function leerConfiguraciones() {
    try {
      const datos = localStorage.getItem(CLAVE_ALMACEN);
      return datos ? JSON.parse(datos) : {};
    } catch (error) {
      console.error(
        "EDGAR Internacional: error al leer configuraciones.",
        error
      );
      return {};
    }
  }

  function guardarConfiguraciones(configuraciones) {
    try {
      localStorage.setItem(
        CLAVE_ALMACEN,
        JSON.stringify(configuraciones)
      );
      return true;
    } catch (error) {
      console.error(
        "EDGAR Internacional: error al guardar configuraciones.",
        error
      );
      return false;
    }
  }

  function obtenerConfiguracionEmpresa(pais, empresa) {
    const configuraciones = leerConfiguraciones();
    const clave = obtenerClaveEmpresa(pais, empresa);

    return configuraciones[clave] || null;
  }

  // ----------------------------------------------------------
  // 3. CONSTRUIR CONTENEDORES
  // ----------------------------------------------------------

 
  // ----------------------------------------------------------
  // 3. CONSTRUIR CONTENEDORES
  // ----------------------------------------------------------

 
  // ----------------------------------------------------------
  // 3. CONSTRUIR CONTENEDORES
  // ----------------------------------------------------------

  function crearPanel() {

    if (document.getElementById("panelContableInternacional")) {
      return;
    }

    const contextoEmpresa = document.querySelector(".empresa-contexto");

    if (!contextoEmpresa) {
      console.warn(
        "EDGAR Internacional: no se encontró .empresa-contexto."
      );
      return;
    }

    const panel = document.createElement("section");

    panel.id = "panelContableInternacional";
    panel.className = "panel-card";
    panel.style.marginBottom = "22px";

    panel.innerHTML = `
      <div class="panel-cabecera">
        <div>
          <span class="sobretitulo">CONFIGURACIÓN INTERNACIONAL</span>
          <h3>Marco contable de la empresa</h3>
        </div>
        <span class="estado-modulo">Módulos independientes</span>
      </div>

      <p id="descripcionJurisdiccion">
        Selecciona la jurisdicción de la empresa.
      </p>

      <div id="contenedorCuestionarioCO" hidden></div>

<div id="contenedorCuestionarioCL" hidden></div>

<div id="contenedorCuestionarioMX" hidden></div>
<div id="contenedorCuestionarioBR" hidden></div>
<div id="contenedorCuestionarioPE" hidden></div>
<div id="contenedorCuestionarioPR" hidden></div>
<div id="contenedorCuestionarioUS" hidden></div>
<div id="contenedorCuestionarioAR" hidden></div>  
<div id="contenedorCuestionarioEC" hidden></div>    
<div id="contenedorCuestionarioCA" hidden></div>     
<div id="contenedorCuestionarioCR" hidden></div>   
<div id="contenedorCuestionarioPA" hidden></div>   

      <div id="contenedorConfiguracionOtros" hidden>

        <div class="filtro-campo">
          <label for="selectorMarcoContableOtros">
            MARCO DE INFORMACIÓN FINANCIERA
          </label>

          <select id="selectorMarcoContableOtros">
            <option value="">Seleccionar marco contable</option>
          </select>
        </div>

        <div
          class="filtro-campo"
          id="contenedorMarcoLocalOtros"
          hidden
        >
          <label for="detalleMarcoLocalOtros">
            IDENTIFICACIÓN DEL MARCO LOCAL
          </label>

          <input
            type="text"
            id="detalleMarcoLocalOtros"
            maxlength="150"
            placeholder="Indicar norma o marco local aplicable"
          >
        </div>

        <p id="descripcionMarcoOtros" aria-live="polite">
          Selecciona una opción para consultar su descripción.
        </p>

        <div class="revision-lista">
          <div>
            <span class="revision-punto pendiente"></span>
            <span>Validación de elegibilidad legal</span>
            <strong id="estadoValidacionOtros">Pendiente</strong>
          </div>
        </div>

        <div style="margin-top:18px;">
          <button
            type="button"
            class="btn-principal"
            id="btnGuardarMarcoOtros"
          >
            Guardar configuración
          </button>
        </div>

        <p id="mensajeMarcoOtros" role="status" aria-live="polite"></p>

        <small>
          La selección es provisional. La disponibilidad legal debe
          verificarse para cada jurisdicción.
        </small>

      </div>

      <p class="nota-modulo-cuestionarios">
        Cada país utiliza su propio cuestionario y sus propias reglas
        de evaluación.
      </p>
    `;

    contextoEmpresa.insertAdjacentElement("afterend", panel);

    const selectorOtros = document.getElementById(
      "selectorMarcoContableOtros"
    );

    MARCOS_CONTABLES.forEach(function (marco) {
      const opcion = document.createElement("option");

      opcion.value = marco.codigo;
      opcion.textContent = marco.nombre;

      selectorOtros.appendChild(opcion);
    });

    selectorOtros.addEventListener(
      "change",
      actualizarDescripcionOtros
    );

    document.getElementById("btnGuardarMarcoOtros")
      .addEventListener("click", guardarSeleccionOtros);
  }

  // ----------------------------------------------------------
  // 4. OCULTAR TODOS LOS MÓDULOS
  // ----------------------------------------------------------

  function ocultarTodosLosModulos() {

 const contenedores = [
  "contenedorCuestionarioCO",
  "contenedorCuestionarioCL",
  "contenedorCuestionarioMX",
  "contenedorCuestionarioBR",
  "contenedorCuestionarioPE",
  "contenedorCuestionarioPR",
  "contenedorCuestionarioUS",
  "contenedorCuestionarioAR",
  "contenedorCuestionarioEC",
  "contenedorCuestionarioCA",
  "contenedorCuestionarioCR",
  "contenedorCuestionarioPA",
  "contenedorConfiguracionOtros"
];
    contenedores.forEach(function (id) {
      const elemento = document.getElementById(id);

      if (elemento) {
        elemento.hidden = true;
      }
    });

    const cuestionarios = [
  "cuestionarioColombia",
  "cuestionarioChile",
  "cuestionarioMexico",
  "cuestionarioBrasil",
  "cuestionarioPeru",
  "cuestionarioPuertoRico",
  "cuestionarioEstadosUnidos",
  "cuestionarioArgentina",
  "cuestionarioEcuador",
  "cuestionarioCanada",
  "cuestionarioCostaRica",
  "cuestionarioPanama"

];
    cuestionarios.forEach(function (id) {
      const cuestionario = document.getElementById(id);

      if (cuestionario) {
        cuestionario.hidden = true;
      }
    });

    if (
      window.EdgarContadorColombia &&
      typeof window.EdgarContadorColombia.ocultar === "function"
    ) {
      window.EdgarContadorColombia.ocultar();
    }

    if (
      window.EdgarContadorChile &&
      typeof window.EdgarContadorChile.ocultar === "function"
    ) {
      window.EdgarContadorChile.ocultar();
    }

    if (
      window.EdgarContadorMexico &&
      typeof window.EdgarContadorMexico.ocultar === "function"
    ) {
      window.EdgarContadorMexico.ocultar();
    }
     if (
      window.EdgarContadorBrasil &&
      typeof window.EdgarContadorBrasil.ocultar === "function"
    ) {
      window.EdgarContadorBrasil.ocultar();
    }
     if (
      window.EdgarContadorPeru &&
      typeof window.EdgarContadorPeru.ocultar === "function"
    ) {
      window.EdgarContadorPeru.ocultar();
    }
    if (
      window.EdgarContadorPuertoRico &&
      typeof window.EdgarContadorPuertoRico.ocultar === "function"
    ) {
      window.EdgarContadorPuertoRico.ocultar();
    }

   
    if (
      window.EdgarContadorEstadosUnidos &&
      typeof window.EdgarContadorEstadosUnidos.ocultar === "function"
    ) {
      window.EdgarContadorEstadosUnidos.ocultar();
    }

    if (
      window.EdgarContadorArgentina &&
      typeof window.EdgarContadorArgentina.ocultar === "function"
    ) {
      window.EdgarContadorArgentina.ocultar();
    }

    if (
      window.EdgarContadorEcuador &&
      typeof window.EdgarContadorEcuador.ocultar === "function"
    ) {
      window.EdgarContadorEcuador.ocultar();
    }

    if (
      window.EdgarContadorCanada &&
      typeof window.EdgarContadorCanada.ocultar === "function"
    ) {
      window.EdgarContadorCanada.ocultar();
    }

    if (
      window.EdgarContadorCostaRica &&
      typeof window.EdgarContadorCostaRica.ocultar === "function"
    ) {
      window.EdgarContadorCostaRica.ocultar();
    }

    if (
      window.EdgarContadorPanama &&
      typeof window.EdgarContadorPanama.ocultar === "function"
    ) {
      window.EdgarContadorPanama.ocultar();
    }

  }

  // ----------------------------------------------------------
  // 5. ACTIVAR COLOMBIA
  // ----------------------------------------------------------

  function activarColombia() {

    const contenedor = document.getElementById(
      "contenedorCuestionarioCO"
    );

    if (!contenedor) return;

    contenedor.hidden = false;

    if (!window.EdgarContadorColombia) {
      console.error(
        "EDGAR Colombia: no está disponible contador_colombia.js."
      );
      return;
    }

    if (!colombiaMontado) {

      const montado = window.EdgarContadorColombia.montar(
        contenedor
      );

      if (montado === false) return;

      colombiaMontado = true;

    } else {

      window.EdgarContadorColombia.mostrar();
      window.EdgarContadorColombia.cargar();
    }

  }



  // ----------------------------------------------------------
  // 6. ACTIVAR CHILE
  // ----------------------------------------------------------

  function activarChile() {

    const contenedor = document.getElementById(
      "contenedorCuestionarioCL"
    );

    if (!contenedor) return;

    contenedor.hidden = false;

    if (!window.EdgarContadorChile) {
      console.error(
        "EDGAR Chile: no está disponible contador_chile.js."
      );
      return;
    }

    if (!chileMontado) {

      const montado = window.EdgarContadorChile.montar(
        contenedor
      );

      if (montado === false) return;

      chileMontado = true;

    } else {

      window.EdgarContadorChile.mostrar();
      window.EdgarContadorChile.cargar();
    }

  }


  // ----------------------------------------------------------
  // 7. ACTIVAR MÉXICO
  // ----------------------------------------------------------

  function activarMexico() {

    const contenedor = document.getElementById(
      "contenedorCuestionarioMX"
    );

    if (!contenedor) return;

    contenedor.hidden = false;

    if (!window.EdgarContadorMexico) {
      console.error(
        "EDGAR México: no está disponible contador_mexico.js."
      );
      return;
    }

    if (!mexicoMontado) {

      const montado = window.EdgarContadorMexico.montar(
        contenedor
      );

      if (montado === false) return;

      mexicoMontado = true;

    } else {

      window.EdgarContadorMexico.mostrar();
      window.EdgarContadorMexico.cargar();
    }

  }

  


  function activarBrasil() {
  const contenedor =
    document.getElementById("contenedorCuestionarioBR") ||
    document.getElementById("contenedorCuestionario");

  if (!contenedor) {
    console.warn(
      "EDGAR Brasil: no existe #contenedorCuestionarioBR ni #contenedorCuestionario en el DOM actual."
    );
    return;
  }

  contenedor.hidden = false;

  if (!window.EdgarContadorBrasil) {
    console.error("EDGAR Brasil: no está disponible contador_brasil.js.");
    return;
  }

  if (!brasilMontado) {
    const montado = window.EdgarContadorBrasil.montar(contenedor);
    if (montado === false) return;
    brasilMontado = true;
  } else {
    window.EdgarContadorBrasil.mostrar();
    window.EdgarContadorBrasil.cargar();
  }
}

function activarPeru() {
  const contenedor =
    document.getElementById("contenedorCuestionarioPE") ||
    document.getElementById("contenedorCuestionario");

  if (!contenedor) {
    console.warn(
      "EDGAR Perú: no existe #contenedorCuestionarioPE ni #contenedorCuestionario en el DOM actual."
    );
    return;
  }

  contenedor.hidden = false;

  if (!window.EdgarContadorPeru) {
    console.error("EDGAR Perú: no está disponible contador_peru.js.");
    return;
  }

  if (!peruMontado) {
    const montado = window.EdgarContadorPeru.montar(contenedor);
    if (montado === false) return;
    peruMontado = true;
  } else {
    window.EdgarContadorPeru.mostrar();
    window.EdgarContadorPeru.cargar();
  }
}

function activarPuertoRico() {
  const contenedor =
    document.getElementById("contenedorCuestionarioPR") ||
    document.getElementById("contenedorCuestionario");

  if (!contenedor) {
    console.warn(
      "EDGAR Puerto Rico: no existe #contenedorCuestionarioPR ni #contenedorCuestionario en el DOM actual."
    );
    return;
  }

  contenedor.hidden = false;

  if (!window.EdgarContadorPuertoRico) {
    console.error("EDGAR Puerto Rico: no está disponible contador_puertorico.js.");
    return;
  }

  if (!puertoRicoMontado) {
    const montado = window.EdgarContadorPuertoRico.montar(contenedor);
    if (montado === false) return;
    puertoRicoMontado = true;
  } else {
    window.EdgarContadorPuertoRico.mostrar();
    window.EdgarContadorPuertoRico.cargar();
  }
}

function activarEstadosUnidos() {
  const contenedor =
    document.getElementById("contenedorCuestionarioUS") ||
    document.getElementById("contenedorCuestionario");

  if (!contenedor) {
    console.warn(
      "EDGAR Estados Unidos: no existe #contenedorCuestionarioUS ni #contenedorCuestionario en el DOM actual."
    );
    return;
  }

  contenedor.hidden = false;

  if (!window.EdgarContadorEstadosUnidos) {
    console.error("EDGAR Estados Unidos: no está disponible contador_estados_unidos.js.");
    return;
  }

  if (!estadosUnidosMontado) {
    const montado = window.EdgarContadorEstadosUnidos.montar(contenedor);
    if (montado === false) return;
    estadosUnidosMontado = true;
  } else {
    window.EdgarContadorEstadosUnidos.mostrar();
    window.EdgarContadorEstadosUnidos.cargar();
  }
}

function activarArgentina() {
  const contenedor =
    document.getElementById("contenedorCuestionarioAR") ||
    document.getElementById("contenedorCuestionario");

  if (!contenedor) {
    console.warn(
      "EDGAR Argentina: no existe #contenedorCuestionarioAR ni #contenedorCuestionario en el DOM actual."
    );
    return;
  }

  contenedor.hidden = false;

  if (!window.EdgarContadorArgentina) {
    console.error("EDGAR Argentina: no está disponible contador_argentina.js.");
    return;
  }

  if (!argentinaMontado) {
    const montado = window.EdgarContadorArgentina.montar(contenedor);
    if (montado === false) return;
    argentinaMontado = true;
  } else {
    window.EdgarContadorArgentina.mostrar();
    window.EdgarContadorArgentina.cargar();
  }
}

function activarEcuador() {
  const contenedor =
    document.getElementById("contenedorCuestionarioEC") ||
    document.getElementById("contenedorCuestionario");

  if (!contenedor) {
    console.warn(
      "EDGAR Ecuador: no existe #contenedorCuestionarioEC ni #contenedorCuestionario en el DOM actual."
    );
    return;
  }

  contenedor.hidden = false;

  if (!window.EdgarContadorEcuador) {
    console.error("EDGAR Ecuador: no está disponible contador_ecuador.js.");
    return;
  }

  if (!ecuadorMontado) {
    const montado = window.EdgarContadorEcuador.montar(contenedor);
    if (montado === false) return;
    ecuadorMontado = true;
  } else {
    window.EdgarContadorEcuador.mostrar();
    window.EdgarContadorEcuador.cargar();
  }
}

function activarCanada() {
  const contenedor =
    document.getElementById("contenedorCuestionarioCA") ||
    document.getElementById("contenedorCuestionario");

  if (!contenedor) {
    console.warn(
      "EDGAR Canadá: no existe #contenedorCuestionarioCA ni #contenedorCuestionario en el DOM actual."
    );
    return;
  }

  contenedor.hidden = false;

  if (!window.EdgarContadorCanada) {
    console.error("EDGAR Canadá: no está disponible contador_canada.js.");
    return;
  }

  if (!canadaMontado) {
    const montado = window.EdgarContadorCanada.montar(contenedor);
    if (montado === false) return;
    canadaMontado = true;
  } else {
    window.EdgarContadorCanada.mostrar();
    window.EdgarContadorCanada.cargar();
  }
}

function activarCostaRica() {
  const contenedor =
    document.getElementById("contenedorCuestionarioCR") ||
    document.getElementById("contenedorCuestionario");

  if (!contenedor) {
    console.warn(
      "EDGAR Costa Rica: no existe #contenedorCuestionarioCR ni #contenedorCuestionario en el DOM actual."
    );
    return;
  }

  contenedor.hidden = false;

  if (!window.EdgarContadorCostaRica) {
    console.error("EDGAR Costa Rica: no está disponible contador-costa_rica.js.");
    return;
  }

  if (!costaRicaMontado) {
    const montado = window.EdgarContadorCostaRica.montar(contenedor);
    if (montado === false) return;
    costaRicaMontado = true;
  } else {
    window.EdgarContadorCostaRica.mostrar();
    window.EdgarContadorCostaRica.cargar();
  }
}

function activarPanama() {
  const contenedor =
    document.getElementById("contenedorCuestionarioPA") ||
    document.getElementById("contenedorCuestionario");

  if (!contenedor) {
    console.warn(
      "EDGAR Panamá: no existe #contenedorCuestionarioPA ni #contenedorCuestionario en el DOM actual."
    );
    return;
  }

  contenedor.hidden = false;

  if (!window.EdgarContadorPanama) {
    console.error("EDGAR Panamá: no está disponible contador_panama.js.");
    return;
  }

  if (!panamaMontado) {
    const montado = window.EdgarContadorPanama.montar(contenedor);
    if (montado === false) return;
    panamaMontado = true;
  } else {
    window.EdgarContadorPanama.mostrar();
    window.EdgarContadorPanama.cargar();
  }
}
  // ----------------------------------------------------------
  // 9. CONFIGURACIÓN GENERAL DE OTROS PAÍSES
  // ----------------------------------------------------------

  function actualizarDescripcionOtros() {

    const selector = document.getElementById(
      "selectorMarcoContableOtros"
    );

    const descripcion = document.getElementById(
      "descripcionMarcoOtros"
    );

    const contenedorLocal = document.getElementById(
      "contenedorMarcoLocalOtros"
    );

    if (!selector || !descripcion) return;

    const marco = MARCOS_CONTABLES.find(function (item) {
      return item.codigo === selector.value;
    });

    descripcion.textContent = marco
      ? marco.descripcion
      : "Selecciona una opción para consultar su descripción.";

    if (contenedorLocal) {
      contenedorLocal.hidden = selector.value !== "MARCO_LOCAL";
    }
  }


  function guardarSeleccionOtros() {

    const mensaje = document.getElementById("mensajeMarcoOtros");
    const selector = document.getElementById(
      "selectorMarcoContableOtros"
    );

    const detalleInput = document.getElementById(
      "detalleMarcoLocalOtros"
    );

    if (!selector || !mensaje) return;

    const marco = selector.value;

    const detalleLocal = detalleInput
      ? detalleInput.value.trim()
      : "";

    if (!marco) {
      mensaje.textContent =
        "Selecciona un marco de información financiera antes de guardar.";
      return;
    }

    if (marco === "MARCO_LOCAL" && !detalleLocal) {
      mensaje.textContent =
        "Indica la norma o marco contable local aplicable.";
      return;
    }

    const contexto = obtenerContexto();

    const configuraciones = leerConfiguraciones();

    const clave = obtenerClaveEmpresa(
      contexto.pais,
      contexto.empresa
    );

    const marcoEncontrado = MARCOS_CONTABLES.find(function (item) {
      return item.codigo === marco;
    });

    const configuracion = {
      empresa: contexto.empresa,
      pais: contexto.pais,
      marcoContable: marco,
      nombreMarco: marcoEncontrado
        ? marcoEncontrado.nombre
        : "",
      detalleMarcoLocal: detalleLocal,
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

    const estado = document.getElementById(
      "estadoValidacionOtros"
    );

    if (estado) {
      estado.textContent = "Pendiente";
    }

    mensaje.textContent =
      "Configuración guardada correctamente. " +
      "La disponibilidad legal sigue pendiente de verificación.";

    console.log(
      "EDGAR Internacional: configuración guardada.",
      configuracion
    );
  }


  function cargarConfiguracionOtros() {

    const contexto = obtenerContexto();

    const configuracion = obtenerConfiguracionEmpresa(
      contexto.pais,
      contexto.empresa
    );

    const selector = document.getElementById(
      "selectorMarcoContableOtros"
    );

    const detalle = document.getElementById(
      "detalleMarcoLocalOtros"
    );

    const estado = document.getElementById(
      "estadoValidacionOtros"
    );

    const mensaje = document.getElementById(
      "mensajeMarcoOtros"
    );

    const descripcion = document.getElementById(
      "descripcionJurisdiccion"
    );

    const jurisdiccion = JURISDICCIONES[contexto.pais];

    if (descripcion) {
      descripcion.textContent = jurisdiccion
        ? `Jurisdicción: ${jurisdiccion.nombre}. Moneda de referencia: ${jurisdiccion.moneda}.`
        : "Jurisdicción no identificada.";
    }

    if (!selector || !detalle) return;

    selector.value = "";
    detalle.value = "";

    if (estado) estado.textContent = "Pendiente";
    if (mensaje) mensaje.textContent = "";

    if (configuracion) {

      selector.value = configuracion.marcoContable || "";

      detalle.value = configuracion.detalleMarcoLocal || "";

      if (estado) {
        estado.textContent = configuracion.validacionLegal
          ? "Validado"
          : "Pendiente";
      }
    }

    actualizarDescripcionOtros();
  }


  
  
  // ----------------------------------------------------------
  // 8. CAMBIAR DE PAÍS
  // ----------------------------------------------------------

  function cargarConfiguracion() {

    const contexto = obtenerContexto();

    paisActual = contexto.pais;
    empresaActual = contexto.empresa;

    ocultarTodosLosModulos();

    const descripcion = document.getElementById(
      "descripcionJurisdiccion"
    );

    const jurisdiccion = JURISDICCIONES[paisActual];

    if (descripcion && jurisdiccion) {
      descripcion.textContent =
        `Jurisdicción: ${jurisdiccion.nombre}. ` +
        `Moneda de referencia: ${jurisdiccion.moneda}.`;
    }

    if (paisActual === "CO") {
      activarColombia();
      return;
    }

    if (paisActual === "CL") {
      activarChile();
      return;
    }

    if (paisActual === "MX") {
      activarMexico();
      return;
    }

    if (paisActual === "BR") {
      activarBrasil();
      return;
    }

    if (paisActual === "PE") {
      activarPeru();
      return;
    }

    if (paisActual === "PR") {
      activarPuertoRico();
      return;
    }

    if (paisActual === "US") {
      activarEstadosUnidos();
      return;
    }

    if (paisActual === "AR") {
      activarArgentina();
      return;
    }

    if (paisActual === "EC") {
      activarEcuador();
      return;
    }


    if (paisActual === "CA") {
      activarCanada();
      return;
    }

    if (paisActual === "CR") {
  activarCostaRica();
  return;
}

if (paisActual === "PA") {
  activarPanama();
  return;
}


    const otros = document.getElementById(
      "contenedorConfiguracionOtros"
    );

    if (otros) {
      otros.hidden = false;
    }

    cargarConfiguracionOtros();

  }

  // ----------------------------------------------------------
  // 9. INICIALIZACIÓN
  // ----------------------------------------------------------

  function inicializar() {

    crearPanel();

    const selectorPais = document.getElementById("selectorPais");

    const selectorEmpresa = document.getElementById(
      "selectorEmpresa"
    );

    if (selectorPais) {
      selectorPais.addEventListener(
        "change",
        cargarConfiguracion
      );
    }

    if (selectorEmpresa) {
      selectorEmpresa.addEventListener(
        "change",
        cargarConfiguracion
      );
    }

    cargarConfiguracion();

    console.info(
      `EDGAR Contador Internacional v${VERSION} inicializado.`
    );
  }

  // ----------------------------------------------------------
  // 10. API PÚBLICA
  // ----------------------------------------------------------

  window.EdgarContadorInternacional = Object.freeze({

    version: VERSION,

    inicializar: inicializar,

    cargarConfiguracion: cargarConfiguracion,

    obtenerConfiguracion: obtenerConfiguracionEmpresa,

    obtenerContexto: obtenerContexto,

    obtenerClaveEmpresa: obtenerClaveEmpresa,

    leerConfiguraciones: leerConfiguraciones,

    guardarConfiguraciones: guardarConfiguraciones,

    obtenerMarcosGenerales: function () {
      return MARCOS_CONTABLES.slice();
    },

    obtenerJurisdiccion: function (codigo) {
      return JURISDICCIONES[codigo] || null;
    }

  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", inicializar);
  } else {
    inicializar();
  }

})();
  