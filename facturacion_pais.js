(function () {
  "use strict";

  const STORAGE_KEY = "edgar_saas_fe_pais";

  const FACTURACION_PAISES = {
    
CO: {
      codigo: "CO",
      nombre: "Colombia",
      bandera: "🇨🇴",
      moneda: "COP",
      locale: "es-CO",
      entidad: "DIAN",
      subtitulo: "Facturación Electrónica DIAN · Colombia",
      estadoValidadas: "Validadas DIAN",
      empresaIdLabel: "NIT de la empresa",
      empresaIdPlaceholder: "Ej. 900123456",
      mostrarDv: true,
      dvLabel: "Dígito de verificación",
      regimenes: [
        { value: "O-13", label: "Gran contribuyente" },
        { value: "O-15", label: "Autorretenedor" },
        { value: "O-23", label: "Agente de retención IVA" },
        { value: "O-47", label: "Régimen simple de tributación" },
        { value: "R-99-PN", label: "No responsable de IVA" }
      ],
      tiposDocumento: [
        { value: "01", label: "Factura electrónica de venta" },
        { value: "91", label: "Nota crédito" },
        { value: "92", label: "Nota débito" }
      ],
      tiposIdCliente: [
        { value: "13", label: "Cédula de ciudadanía" },
        { value: "31", label: "NIT" },
        { value: "22", label: "Cédula de extranjería" },
        { value: "41", label: "Pasaporte" },
        { value: "47", label: "PEP" },
        { value: "50", label: "NIT de otro país" }
      ],
      impuestoLabel: "IVA",
      tasaImpuestoDefault: 0.19,
      columnaValidacion: "CUFE / Referencia",
      disclaimer:
        "Formato homologado para Colombia (DIAN). Los documentos preparados aquí no se transmiten ni equivalen a validación oficial."
    },
  
    CL: {
      codigo: "CL",
      nombre: "Chile",
      bandera: "🇨🇱",
      moneda: "CLP",
      locale: "es-CL",
      entidad: "SII",
      subtitulo: "Documento Tributario Electrónico (DTE) · Chile (SII)",
      estadoValidadas: "Validadas SII",
      empresaIdLabel: "RUT de la empresa",
      empresaIdPlaceholder: "Ej. 76123456",
      mostrarDv: true,
      dvLabel: "Dígito verificador (DV)",
      regimenes: [
        { value: "14A", label: "Régimen General (14 A)" },
        { value: "14D3", label: "Pro Pyme General (14 D N°3)" },
        { value: "14D8", label: "Pro Pyme Transparente (14 D N°8)" }
      ],
      tiposDocumento: [
        { value: "33", label: "Factura Electrónica (DTE 33)" },
        { value: "34", label: "Factura No Afecta o Exenta (DTE 34)" },
        { value: "61", label: "Nota de Crédito Electrónica" },
        { value: "56", label: "Nota de Débito Electrónica" }
      ],
      tiposIdCliente: [
        { value: "RUT", label: "RUT" },
        { value: "EXT", label: "Extranjero / Pasaporte" }
      ],
      impuestoLabel: "IVA",
      tasaImpuestoDefault: 0.19,
      columnaValidacion: "Folio / Timbre DTE",
      disclaimer:
        "Borrador homologado para Chile (SII). Requiere CAF, firma digital y envío oficial para validez tributaria."
    },

    MX: {
      codigo: "MX",
      nombre: "México",
      bandera: "🇲🇽",
      moneda: "MXN",
      locale: "es-MX",
      entidad: "SAT",
      subtitulo: "CFDI / Facturación Electrónica · México (SAT)",
      estadoValidadas: "Timbradas SAT",
      empresaIdLabel: "RFC de la empresa",
      empresaIdPlaceholder: "Ej. XAXX010101000",
      mostrarDv: false,
      dvLabel: "DV",
      regimenes: [
        { value: "601", label: "General de Ley Personas Morales" },
        { value: "612", label: "Personas Físicas con Actividades Empresariales" },
        { value: "626", label: "Régimen Simplificado de Confianza (RESICO)" }
      ],
      tiposDocumento: [
        { value: "I", label: "Ingreso (Factura CFDI)" },
        { value: "E", label: "Egreso (Nota de crédito)" },
        { value: "P", label: "Pago (Complemento)" }
      ],
      tiposIdCliente: [
        { value: "RFC", label: "RFC" },
        { value: "EXT", label: "ID Fiscal Extranjero" }
      ],
      impuestoLabel: "IVA",
      tasaImpuestoDefault: 0.16,
      columnaValidacion: "UUID / Folio Fiscal",
      disclaimer:
        "Borrador homologado para México (SAT). Requiere CSD y PAC autorizado para generar el timbre fiscal oficial."
    },

    BR: {
      codigo: "BR",
      nombre: "Brasil",
      bandera: "🇧🇷",
      moneda: "BRL",
      locale: "pt-BR",
      entidad: "Receita Federal",
      subtitulo: "NF-e / NFS-e · Brasil (Receita Federal)",
      estadoValidadas: "Autorizadas SEFAZ",
      empresaIdLabel: "CNPJ da empresa",
      empresaIdPlaceholder: "Ej. 00000000000191",
      mostrarDv: false,
      dvLabel: "DV",
      regimenes: [
        { value: "SIMPLES", label: "Simples Nacional" },
        { value: "PRESUMIDO", label: "Lucro Presumido" },
        { value: "REAL", label: "Lucro Real" }
      ],
      tiposDocumento: [
        { value: "55", label: "NF-e (Nota Fiscal Eletrônica)" },
        { value: "65", label: "NFC-e (Consumidor Final)" },
        { value: "NFS", label: "NFS-e (Serviços)" }
      ],
      tiposIdCliente: [
        { value: "CPF", label: "CPF" },
        { value: "CNPJ", label: "CNPJ" },
        { value: "EXT", label: "Documento Estrangeiro" }
      ],
      impuestoLabel: "ICMS / ISS",
      tasaImpuestoDefault: 0.18,
      columnaValidacion: "Chave de Acesso (44 dígitos)",
      disclaimer:
        "Borrador homologado para Brasil (Receita Federal / SEFAZ). No incluye firma A1/A3 ni transmisión XML."
    },

    PE: {
      codigo: "PE",
      nombre: "Perú",
      bandera: "🇵🇪",
      moneda: "PEN",
      locale: "es-PE",
      entidad: "SUNAT",
      subtitulo: "Comprobantes Electrónicos · Perú (SUNAT)",
      estadoValidadas: "Aceptadas SUNAT",
      empresaIdLabel: "RUC de la empresa",
      empresaIdPlaceholder: "Ej. 20100000001",
      mostrarDv: false,
      dvLabel: "DV",
      regimenes: [
        { value: "NRUS", label: "Nuevo RUS" },
        { value: "RMT", label: "Régimen MYPE Tributario" },
        { value: "RG", label: "Régimen General" },
        { value: "RER", label: "Régimen Especial de Renta" }
      ],
      tiposDocumento: [
        { value: "01", label: "Factura Electrónica" },
        { value: "03", label: "Boleta de Venta Electrónica" },
        { value: "07", label: "Nota de Crédito" },
        { value: "08", label: "Nota de Débito" }
      ],
      tiposIdCliente: [
        { value: "6", label: "RUC" },
        { value: "1", label: "DNI" },
        { value: "4", label: "Carnet de Extranjería" },
        { value: "7", label: "Pasaporte" }
      ],
      impuestoLabel: "IGV",
      tasaImpuestoDefault: 0.18,
      columnaValidacion: "Hash / CDR Referencia",
      disclaimer:
        "Borrador homologado para Perú (SUNAT). Requiere OSE/PSE o envío directo con certificado para CDR oficial."
    },

    PR: {
      codigo: "PR",
      nombre: "Puerto Rico",
      bandera: "🇵🇷",
      moneda: "USD",
      locale: "es-PR",
      entidad: "Hacienda PR",
      subtitulo: "Comprobantes Fiscales · Puerto Rico (Hacienda)",
      estadoValidadas: "Registradas Hacienda",
      empresaIdLabel: "EIN / Número de patrono",
      empresaIdPlaceholder: "Ej. 66-0000000",
      mostrarDv: false,
      dvLabel: "DV",
      regimenes: [
        { value: "CORP", label: "Corporación / LLC" },
        { value: "IND", label: "Individuo / Cuenta Propia" },
        { value: "EXENTO", label: "Entidad Exenta" }
      ],
      tiposDocumento: [
        { value: "IVU", label: "Factura / Recibo IVU" },
        { value: "NC", label: "Nota de Crédito" },
        { value: "ND", label: "Nota de Débito" }
      ],
      tiposIdCliente: [
        { value: "EIN", label: "EIN" },
        { value: "SSN", label: "Seguro Social / ID" },
        { value: "EXT", label: "Identificación Extranjera" }
      ],
      impuestoLabel: "IVU",
      tasaImpuestoDefault: 0.115,
      columnaValidacion: "Referencia SURI / Folio",
      disclaimer:
        "Borrador homologado para Puerto Rico (Departamento de Hacienda). No constituye declaración SURI oficial."
    },

    US: {
      codigo: "US",
      nombre: "Estados Unidos",
      bandera: "🇺🇸",
      moneda: "USD",
      locale: "en-US",
      entidad: "IRS",
      subtitulo: "Electronic Invoice · United States (IRS / State)",
      estadoValidadas: "Recorded",
      empresaIdLabel: "EIN (Employer ID)",
      empresaIdPlaceholder: "Ej. 12-3456789",
      mostrarDv: false,
      dvLabel: "DV",
      regimenes: [
        { value: "LLC", label: "LLC / Disregarded Entity" },
        { value: "SCORP", label: "S-Corporation" },
        { value: "CCORP", label: "C-Corporation" },
        { value: "SOLE", label: "Sole Proprietorship" }
      ],
      tiposDocumento: [
        { value: "INV", label: "Commercial Invoice" },
        { value: "CM", label: "Credit Memo" },
        { value: "DM", label: "Debit Memo" }
      ],
      tiposIdCliente: [
        { value: "EIN", label: "EIN" },
        { value: "TIN", label: "Tax ID / SSN" },
        { value: "INTL", label: "Foreign Tax ID" }
      ],
      impuestoLabel: "Sales Tax",
      tasaImpuestoDefault: 0.0,
      columnaValidacion: "Invoice / Reference ID",
      disclaimer:
        "Reference invoice draft for the United States. Sales tax rates vary by state, county, and city."
    },

    AR: {
      codigo: "AR",
      nombre: "Argentina",
      bandera: "🇦🇷",
      moneda: "ARS",
      locale: "es-AR",
      entidad: "ARCA / AFIP",
      subtitulo: "Factura Electrónica · Argentina (ARCA)",
      estadoValidadas: "Autorizadas ARCA",
      empresaIdLabel: "CUIT de la empresa",
      empresaIdPlaceholder: "Ej. 30-71234567-8",
      mostrarDv: false,
      dvLabel: "DV",
      regimenes: [
        { value: "RI", label: "Responsable Inscripto" },
        { value: "MONO", label: "Monotributista" },
        { value: "EXENTO", label: "Sujeto Exento" }
      ],
      tiposDocumento: [
        { value: "FA", label: "Factura A" },
        { value: "FB", label: "Factura B" },
        { value: "FC", label: "Factura C" },
        { value: "NCA", label: "Nota de Crédito" }
      ],
      tiposIdCliente: [
        { value: "CUIT", label: "CUIT" },
        { value: "CUIL", label: "CUIL" },
        { value: "DNI", label: "DNI" },
        { value: "EXT", label: "Pasaporte / Extranjero" }
      ],
      impuestoLabel: "IVA",
      tasaImpuestoDefault: 0.21,
      columnaValidacion: "CAE / CAEA",
      disclaimer:
        "Borrador homologado para Argentina (ARCA). Requiere WSFEv1 y certificado fiscal para emitir CAE oficial."
    },

    EC: {
      codigo: "EC",
      nombre: "Ecuador",
      bandera: "🇪🇨",
      moneda: "USD",
      locale: "es-EC",
      entidad: "SRI",
      subtitulo: "Comprobantes Electrónicos · Ecuador (SRI)",
      estadoValidadas: "Autorizadas SRI",
      empresaIdLabel: "RUC de la empresa",
      empresaIdPlaceholder: "Ej. 1790012345001",
      mostrarDv: false,
      dvLabel: "DV",
      regimenes: [
        { value: "RIMPE_EP", label: "RIMPE Emprendedor" },
        { value: "RIMPE_NP", label: "RIMPE Negocio Popular" },
        { value: "GENERAL", label: "Régimen General" }
      ],
      tiposDocumento: [
        { value: "01", label: "Factura Electrónica" },
        { value: "04", label: "Nota de Crédito" },
        { value: "05", label: "Nota de Débito" }
      ],
      tiposIdCliente: [
        { value: "04", label: "RUC" },
        { value: "05", label: "Cédula" },
        { value: "06", label: "Pasaporte" },
        { value: "07", label: "Consumidor Final" }
      ],
      impuestoLabel: "IVA",
      tasaImpuestoDefault: 0.15,
      columnaValidacion: "Clave de Acceso (49 dígitos)",
      disclaimer:
        "Borrador homologado para Ecuador (SRI). Requiere firma electrónica XAdES-BES y autorización en línea."
    },

    CA: {
      codigo: "CA",
      nombre: "Canadá",
      bandera: "🇨🇦",
      moneda: "CAD",
      locale: "en-CA",
      entidad: "CRA",
      subtitulo: "Tax Invoice · Canada (CRA)",
      estadoValidadas: "Recorded",
      empresaIdLabel: "Business Number (BN)",
      empresaIdPlaceholder: "Ej. 123456789RC0001",
      mostrarDv: false,
      dvLabel: "DV",
      regimenes: [
        { value: "GST_HST", label: "GST/HST Registrant" },
        { value: "SMALL_SUPPLIER", label: "Small Supplier" },
        { value: "CORP", label: "Incorporated Business" }
      ],
      tiposDocumento: [
        { value: "INV", label: "Tax Invoice" },
        { value: "CN", label: "Credit Note" },
        { value: "DN", label: "Debit Note" }
      ],
      tiposIdCliente: [
        { value: "BN", label: "Business Number / GST-HST" },
        { value: "ID", label: "Client / Account ID" },
        { value: "INTL", label: "Foreign Tax ID" }
      ],
      impuestoLabel: "GST / HST",
      tasaImpuestoDefault: 0.05,
      columnaValidacion: "Invoice / CRA Ref",
      disclaimer:
        "Reference draft for Canada (CRA). Apply federal GST/HST or provincial rates according to place of supply."
    },

    CR: {
      codigo: "CR",
      nombre: "Costa Rica",
      bandera: "🇨🇷",
      moneda: "CRC",
      locale: "es-CR",
      entidad: "Hacienda CR",
      subtitulo: "Comprobante Electrónico · Costa Rica (Hacienda)",
      estadoValidadas: "Aceptadas Hacienda",
      empresaIdLabel: "Cédula Jurídica / DIMEX",
      empresaIdPlaceholder: "Ej. 3-101-123456",
      mostrarDv: false,
      dvLabel: "DV",
      regimenes: [
        { value: "TRAD", label: "Régimen Tradicional" },
        { value: "SIMP", label: "Régimen de Tributación Simplificada" }
      ],
      tiposDocumento: [
        { value: "01", label: "Factura Electrónica" },
        { value: "04", label: "Tiquete Electrónico" },
        { value: "03", label: "Nota de Crédito Electrónica" }
      ],
      tiposIdCliente: [
        { value: "01", label: "Cédula Física" },
        { value: "02", label: "Cédula Jurídica" },
        { value: "03", label: "DIMEX" },
        { value: "05", label: "Pasaporte" }
      ],
      impuestoLabel: "IVA",
      tasaImpuestoDefault: 0.13,
      columnaValidacion: "Clave Numérica (50 dígitos)",
      disclaimer:
        "Borrador homologado para Costa Rica (Ministerio de Hacienda). Requiere llave criptográfica y envío XML."
    },

    PA: {
      codigo: "PA",
      nombre: "Panamá",
      bandera: "🇵🇦",
      moneda: "USD",
      locale: "es-PA",
      entidad: "DGI",
      subtitulo: "Factura Electrónica (SFEP) · Panamá (DGI)",
      estadoValidadas: "Autorizadas DGI",
      empresaIdLabel: "RUC de la empresa",
      empresaIdPlaceholder: "Ej. 155600000-2-2024",
      mostrarDv: true,
      dvLabel: "Dígito verificador (DV)",
      regimenes: [
        { value: "GENERAL", label: "Régimen General" },
        { value: "ZONA", label: "Zona Franca / Colón" },
        { value: "PEQUENA", label: "Pequeña Empresa" }
      ],
      tiposDocumento: [
        { value: "01", label: "Factura Electrónica" },
        { value: "04", label: "Nota de Crédito Electrónica" },
        { value: "05", label: "Nota de Débito Electrónica" }
      ],
      tiposIdCliente: [
        { value: "RUC", label: "RUC" },
        { value: "CED", label: "Cédula" },
        { value: "PAS", label: "Pasaporte" },
        { value: "EXT", label: "Extranjero" }
      ],
      impuestoLabel: "ITBMS",
      tasaImpuestoDefault: 0.07,
      columnaValidacion: "CUFE / Protocolo PAC",
      disclaimer:
        "Borrador homologado para Panamá (DGI). Requiere PAC autorizado para emisión fiscal válida."
    }
  };

  function rellenarSelect(selectEl, opciones, valorActual) {
    if (!selectEl || !Array.isArray(opciones)) return;
    selectEl.innerHTML = "";
    opciones.forEach((op) => {
      const option = document.createElement("option");
      option.value = op.value;
      option.textContent = op.label;
      selectEl.appendChild(option);
    });
    if (valorActual && opciones.some((o) => o.value === valorActual)) {
      selectEl.value = valorActual;
    }
  }

  function aplicarPais(codigo) {
    const cod = FACTURACION_PAISES[codigo] ? codigo : "CO";
    const cfg = FACTURACION_PAISES[cod];

    try {
      localStorage.setItem(STORAGE_KEY, cod);
    } catch (_) {}

    const selector = document.getElementById("fe-selector-pais");
    if (selector && selector.value !== cod) {
      selector.value = cod;
    }

    const subtitulo = document.querySelector(".fe-brand p");
    if (subtitulo) subtitulo.textContent = cfg.subtitulo;

    const validadasCard = document
      .getElementById("facturas-validadas")
      ?.closest(".fe-stat-card")
      ?.querySelector("h3");
    if (validadasCard) validadasCard.textContent = cfg.estadoValidadas;

    const lblEmpresaId = document.querySelector('label[for="empresa-nit"]');
    if (lblEmpresaId) lblEmpresaId.textContent = cfg.empresaIdLabel;

    const inputEmpresaId = document.getElementById("empresa-nit");
    if (inputEmpresaId) inputEmpresaId.placeholder = cfg.empresaIdPlaceholder;

    const dvField = document.getElementById("empresa-dv")?.closest(".fe-field");
    const dvLabel = document.querySelector('label[for="empresa-dv"]');
    if (dvLabel) dvLabel.textContent = cfg.dvLabel;
    if (dvField) dvField.style.display = cfg.mostrarDv ? "" : "none";

    rellenarSelect(
      document.getElementById("empresa-regimen"),
      [{ value: "", label: "Seleccionar" }, ...cfg.regimenes]
    );
    rellenarSelect(document.getElementById("tipo-documento"), cfg.tiposDocumento);
    rellenarSelect(document.getElementById("cliente-tipo-id"), cfg.tiposIdCliente);

    const thValidacion = document
      .querySelector("#fe-historial-body")
      ?.closest("table")
      ?.querySelector("thead th:last-child");
    if (thValidacion) thValidacion.textContent = cfg.columnaValidacion;

    const disclaimer = document.querySelector(".fe-disclaimer");
    if (disclaimer) disclaimer.textContent = cfg.disclaimer;

    document.dispatchEvent(
      new CustomEvent("fe:pais-aplicado", {
        detail: { codigo: cod, config: cfg }
      })
    );

    return cfg;
  }

  function init() {
    const selector = document.getElementById("fe-selector-pais");
    let inicial = "CO";
    try {
      inicial = localStorage.getItem(STORAGE_KEY) || "CO";
    } catch (_) {}

    if (selector) {
      selector.addEventListener("change", (e) => aplicarPais(e.target.value));
    }

    aplicarPais(inicial);
  }

  window.FACTURACION_PAISES = FACTURACION_PAISES;
  window.EDGAR_FE_PAIS = { aplicarPais, obtenerActual: () => FACTURACION_PAISES[localStorage.getItem(STORAGE_KEY) || "CO"] || FACTURACION_PAISES.CO };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
