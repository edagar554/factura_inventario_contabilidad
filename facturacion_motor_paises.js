(function () {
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

  const STORAGE_KEY = "edgar_saas_fe_pais";

  function cargarScriptPais(codigo) {
    return new Promise((resolve) => {
      window.PERFILES_FACTURACION_PAIS = window.PERFILES_FACTURACION_PAIS || {};
      if (window.PERFILES_FACTURACION_PAIS[codigo]) {
        return resolve(window.PERFILES_FACTURACION_PAIS[codigo]);
      }

      const idScript = `fe-script-${codigo.toLowerCase()}`;
      if (document.getElementById(idScript)) {
        return resolve(window.PERFILES_FACTURACION_PAIS[codigo] || null);
      }

      const script = document.createElement("script");
      script.id = idScript;
      script.src = `facturacion_${codigo.toLowerCase()}.js`;
      script.defer = true;
      script.onload = () => resolve(window.PERFILES_FACTURACION_PAIS[codigo] || null);
      script.onerror = () => resolve(null);
      document.head.appendChild(script);
    });
  }

  function aplicarPerfilEnDom(codigo, perfil) {
    const base = JURISDICCIONES[codigo] || JURISDICCIONES.CO;
    const entidad = perfil?.entidad || "Entidad Fiscal";

    const subtitulo = document.querySelector(".fe-brand p");
    if (subtitulo) subtitulo.textContent = `Facturación Electrónica · ${base.nombre} (${entidad})`;

    const lblNit = document.querySelector('label[for="empresa-nit"]');
    if (lblNit && perfil?.etiquetaIdEmpresa) lblNit.textContent = perfil.etiquetaIdEmpresa;

    const campoDv = document.getElementById("empresa-dv")?.closest(".fe-field");
    if (campoDv) campoDv.style.display = perfil?.mostrarDv === false ? "none" : "";

    const thValidacion = document.querySelector("#fe-historial-body")?.closest("table")?.querySelector("thead th:last-child");
    if (thValidacion && perfil?.etiquetaValidacion) thValidacion.textContent = perfil.etiquetaValidacion;

    const disclaimer = document.querySelector(".fe-disclaimer");
    if (disclaimer && perfil?.disclaimer) disclaimer.textContent = perfil.disclaimer;

    document.dispatchEvent(new CustomEvent("fe:pais-cambiado", {
      detail: { codigo, jurisdiccion: base, perfil }
    }));
  }

  async function seleccionarPais(codigo) {
    const cod = JURISDICCIONES[codigo] ? codigo : "CO";
    localStorage.setItem(STORAGE_KEY, cod);
    const select = document.getElementById("fe-selector-pais");
    if (select && select.value !== cod) select.value = cod;

    const perfil = await cargarScriptPais(cod);
    aplicarPerfilEnDom(cod, perfil);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const select = document.getElementById("fe-selector-pais");
    const inicial = localStorage.getItem(STORAGE_KEY) || "CO";

    if (select) {
      select.addEventListener("change", (e) => seleccionarPais(e.target.value));
    }
    seleccionarPais(inicial);
  });

  window.EDGAR_FE_PAISES = { JURISDICCIONES, seleccionarPais };
})();
