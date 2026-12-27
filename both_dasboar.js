/* =========================================================
   BOTH_DASBOAR.JS
   Copiloto Comercial, Guía de Beneficios y Modo Demo
   Dashboard Hub - Sistema REDCOO / Adelante SaaS
   ========================================================= */

const CONTACTO_EDGAR = {
  whatsappBase: "https://wa.me/573147509559",
  nombreProgramador: "Edgar A Hoyos Quintero",
  sitioDemo: "https://factura.aapmental.org",
  sitioPrincipal: "https://www.adelantesaas.com/"
};

function construirEnlaceWhatsApp(texto) {
  return `${CONTACTO_EDGAR.whatsappBase}?text=${encodeURIComponent(texto)}`;
}

// --- Fin construirEnlaceWhatsApp ---

const BASE_CONOCIMIENTO_BOTH_DASBOAR = {
  saludo:
    "¡Hola! Soy **SARITA**, tu copiloto en el **Dashboard Hub** de **Sistema REDCOO · Adelante SaaS**. 🚀\n\n" +
    "Más que un tablero, aquí tienes una **carta de presentación en vivo** de lo que el sistema hace por tu negocio:\n" +
    "• **Facturas y tickets personalizados** con los datos de tu empresa\n" +
    "• **Contabilidad e inventario en tiempo real** con **gráficas de barras y pastel**\n" +
    "• **Control de stock bajo** para reponer a tiempo\n" +
    "• **Exportación a Excel** de reportes diarios y **todos los movimientos**\n\n" +
    "Escribe **beneficios** para ver el resumen completo, o pregúntame por *facturas, gráficas, stock, excel, giros, planes* o *demo*.",

  beneficiosGenerales:
    "💼 **¿Por qué elegir Sistema REDCOO · Adelante SaaS?**\n" +
    "1. **Identidad en cada cobro:** personaliza facturas y tickets con nombre, NIT, logo y mensaje de tu negocio.\n" +
    "2. **Control en tiempo real:** ingresos, egresos, caja y existencias actualizadas al instante.\n" +
    "3. **Lectura visual rápida:** gráficas de **barras** (comparativos/tendencias) y **pastel** (participación por rubro o categoría).\n" +
    "4. **Cero quiebres sorpresa:** seguimiento de productos en **stock bajo** para actuar antes de perder ventas.\n" +
    "5. **Cierre sin fricción:** exporta a **Excel** reportes diarios y el historial completo de **movimientos**.\n" +
    "6. **Multi-giro:** adapta el menú a abarrotes, ferretería, miscelánea, ropa, restaurante, gastrobar, parqueadero o reciclaje.",

  intenciones: [
    {
      claves: [
        "beneficios", "ventajas", "que ofrece", "qué ofrece", "para que sirve",
        "para qué sirve", "resumen", "presentacion", "presentación", "valor"
      ],
      respuesta: null, // Se resuelve con beneficiosGenerales
      targetId: "modulo-planes",
      ctaTexto: "Pedir demo guiada por WhatsApp",
      motivoWa: "beneficios generales y demostración del sistema"
    },
    {
      claves: [
        "factura", "facturas", "ticket", "tickets", "recibo", "recibos",
        "imprimir", "impresion", "impresión", "logo", "encabezado", "personalizar"
      ],
      respuesta:
        "🧾 **Facturas y tickets personalizados:**\n" +
        "Configura tu comprobante con los **datos de tu negocio** (razón social, identificación/NIT, contacto y pie de ticket) para entregar soportes claros en caja o por mensajería, manteniendo coherencia de marca en cada venta.",
      targetId: "menu-dinamico",
      ctaTexto: "Consultar formato de tickets por WhatsApp",
      motivoWa: "personalización de facturas y tickets"
    },
    {
      claves: [
        "contabilidad", "inventario", "tiempo real", "caja", "saldo",
        "ingresos", "egresos", "utilidad", "finanzas"
      ],
      respuesta:
        "📊 **Contabilidad e inventario en tiempo real:**\n" +
        "Cada venta, compra o ajuste impacta tu panorama al momento: revisa **caja**, **saldos**, **ingresos/egresos** y **existencias** sin esperar a fin de mes para darte cuenta de cómo va el negocio.",
      targetId: "menu-dinamico",
      ctaTexto: "Ver flujo contable en vivo por WhatsApp",
      motivoWa: "contabilidad e inventario en tiempo real"
    },
    {
      claves: [
        "grafica", "gráfica", "graficas", "gráficas", "grafico", "gráfico",
        "barras", "pastel", "torta", "estadisticas", "estadísticas", "reporte visual"
      ],
      respuesta:
        "📈 **Gráficas de barras y pastel:**\n" +
        "• **Gráficas de barras:** ideales para comparar días, periodos, ventas frente a gastos o desempeño por línea.\n" +
        "• **Gráficas de pastel:** perfectas para ver el peso porcentual de cada categoría, medio de pago o producto en el total.",
      targetId: "menu-dinamico",
      ctaTexto: "Solicitar recorrido de reportes visuales",
      motivoWa: "gráficas de barras y pastel"
    },
    {
      claves: [
        "stock", "stock bajo", "agotado", "agotados", "reposicion", "reposición",
        "reabastecer", "faltantes", "minimo", "mínimo", "alerta"
      ],
      respuesta:
        "📦 **Control de productos en stock bajo:**\n" +
        "Identifica rápido los artículos que están llegando al mínimo para **planear compras**, evitar vacíos en vitrina y proteger la rotación de tus productos más vendidos.",
      targetId: "menu-dinamico",
      ctaTexto: "Consultar alertas de inventario por WhatsApp",
      motivoWa: "control de stock bajo y reposición"
    },
    {
      claves: [
        "excel", "exportar", "xlsx", "csv", "reporte diario", "reportes diarios",
        "descargar", "planilla", "auditoria", "auditoría"
      ],
      respuesta:
        "📥 **Exportación a Excel y reportes diarios:**\n" +
        "Descarga **reportes diarios** y respaldos en Excel para contadores, cierres de turno o archivo histórico, listos para filtrar, cruzar o auditar.",
      targetId: "menu-dinamico",
      ctaTexto: "Pedir ejemplo de exportación a Excel",
      motivoWa: "exportación a Excel de reportes diarios"
    },
    {
      claves: [
        "movimientos", "historial", "trazabilidad", "registro", "entradas",
        "salidas", "traslados", "detalle"
      ],
      respuesta:
        "🧾 **Trazabilidad de todos los movimientos:**\n" +
        "Centraliza entradas, salidas, cobros y ajustes en un mismo hilo para responder en segundos qué pasó, cuándo ocurrió y en qué caja o inventario se reflejó.",
      targetId: "menu-dinamico",
      ctaTexto: "Consultar trazabilidad de movimientos",
      motivoWa: "historial y trazabilidad de movimientos"
    },
    {
      claves: [
        "giro", "rubro", "negocio", "sector", "tipo de negocio",
        "abarrotes", "ferreteria", "ferretería", "miscelanea", "miscelánea",
        "ropa", "restaurante", "gastrobar", "parqueadero", "reciclaje"
      ],
      respuesta:
        "🎯 **Cómo elegir tu giro de negocio:**\n" +
        "1. Abre el selector **Configura tu Giro de Negocio** en la tarjeta de bienvenida.\n" +
        "2. Selecciona tu rubro: se actualiza el distintivo superior y el **menú lateral** con las opciones de ese negocio (cada módulo luego tiene su propio bot para su operación específica).",
      targetId: "selector-giro-negocio"
    },
    {
      claves: [
        "menu", "menú", "lateral", "modulos", "módulos", "navegar",
        "donde", "dónde", "ubicar", "secciones", "tablero", "dashboard"
      ],
      respuesta:
        "🧭 **Cómo ubicarte en el dashboard:**\n" +
        "• En la barra lateral izquierda tienes el **menú dinámico** según el giro activo.\n" +
        "• En el área principal ves la bienvenida con el selector de rubro, los **Planes de Suscripción** y, al final, el **Buzón de Sugerencias**.",
      targetId: "menu-dinamico"
    },
    {
      claves: [
        "demo", "demostracion", "demostración", "prueba", "probar",
        "guardar", "permanente", "funciona"
      ],
      respuesta:
        "⚠️ **Modo Demostración:**\n" +
        "Puedes navegar por el dashboard, probar el selector de giro de negocio, revisar los planes y conocer el flujo general. Ten en cuenta que en modo demo los cambios no se guardan de forma permanente.",
      targetId: "banner-demo-notificacion"
    },
    {
      claves: [
        "nit", "empresa", "activar", "tenant", "cuenta", "estado"
      ],
      respuesta:
        "🏢 **Estado de la empresa y NIT:**\n" +
        "Al pie del menú lateral puedes ver el estado de la empresa y pulsar **Cambiar / Ingresar NIT** para identificar o vincular tu cuenta.",
      targetId: "btn-activar-nit"
    },
    {
      claves: [
        "sugerencia", "sugerencias", "comentario", "comentarios",
        "buzon", "buzón", "duda", "mejora", "escribir"
      ],
      respuesta:
        "💬 **Buzón de Sugerencias y Comentarios:**\n" +
        "En la parte inferior del dashboard está el **Buzón de Sugerencias** para enviar dudas, comentarios o solicitudes de mejora.",
      targetId: "modulo-sugerencias"
    }
  ]
};

// --- Fin BASE_CONOCIMIENTO_BOTH_DASBOAR ---

// =========================================================
// DETECTAR GIRO ACTIVO EN EL DASHBOARD
// =========================================================

function obtenerGiroDashboard() {
  const selector = document.getElementById("selector-giro-negocio");
  if (selector && selector.value) {
    return selector.value;
  }

  const tenant =
    typeof obtenerTenantActual === "function"
      ? obtenerTenantActual()
      : localStorage.getItem("saas_active_tenant") || "DEMO_TRIAL";

  return (
    localStorage.getItem(`${tenant}_giro_negocio`) ||
    localStorage.getItem("ultimo_giro_negocio") ||
    ""
  );
}

// --- Fin obtenerGiroDashboard ---

// =========================================================
// RESALTAR ELEMENTO DE LA GUÍA
// =========================================================

function resaltarElementoGuia(elementId) {
  if (!elementId) return;

  const el = document.getElementById(elementId);
  if (!el) return;

  el.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  el.classList.add("copiloto-highlight");

  setTimeout(() => {
    el.classList.remove("copiloto-highlight");
  }, 3500);
}

// --- Fin resaltarElementoGuia ---

// =========================================================
// ABRIR / CERRAR CHATBOT
// =========================================================

function toggleBot() {
  const windowChat = document.getElementById("bot-window");
  const messagesBox = document.getElementById("bot-messages");
  const inputEl = document.getElementById("bot-input");

  if (!windowChat || !messagesBox) return;

  windowChat.classList.toggle("hidden");

  if (!windowChat.classList.contains("hidden")) {
    inputEl?.focus();
    if (messagesBox.children.length === 0) {
      setTimeout(() => responderBot("inicio"), 300);
    }
  }
}

// --- Fin toggleBot ---

// =========================================================
// AGREGAR MENSAJES AL CHAT
// =========================================================

function addMessage(text, className) {
  const container = document.getElementById("bot-messages");
  if (!container) return;

  const div = document.createElement("div");
  div.className = className;

  const lineas = String(text).split("\n");
  lineas.forEach((linea, indexLinea) => {
    if (indexLinea > 0) {
      div.appendChild(document.createElement("br"));
    }

    const partes = linea.split(/(\*\*.*?\*\*)/g);
    partes.forEach((parte) => {
      if (!parte) return;
      if (parte.startsWith("**") && parte.endsWith("**")) {
        const strong = document.createElement("strong");
        strong.textContent = parte.slice(2, -2);
        div.appendChild(strong);
      } else {
        div.appendChild(document.createTextNode(parte));
      }
    });
  });

  container.appendChild(div);
  container.scrollTop = container.scrollHeight;
}

function adjuntarEnlaceWhatsApp(textoEnlace, mensajeWhatsApp) {
  const container = document.getElementById("bot-messages");
  const ultimo = container?.lastElementChild;
  if (!ultimo) return;

  const enlace = document.createElement("a");
  enlace.href = construirEnlaceWhatsApp(mensajeWhatsApp);
  enlace.target = "_blank";
  enlace.rel = "noopener noreferrer";
  enlace.className = "bot-link";
  enlace.textContent = textoEnlace;

  ultimo.appendChild(document.createElement("br"));
  ultimo.appendChild(enlace);
}

// --- Fin addMessage ---

// =========================================================
// RESPONDER MENSAJES
// =========================================================

function responderBot(mensaje) {
  const msg = String(mensaje || "").toLowerCase().trim();
  const giroKey = obtenerGiroDashboard();
  const nombreGiro =
    typeof CONFIG_GIROS !== "undefined" && CONFIG_GIROS[giroKey]
      ? CONFIG_GIROS[giroKey].badge
      : "Hub Central SaaS";

  if (
    msg === "inicio" ||
    msg === "hola" ||
    msg === "menu" ||
    msg === "menú" ||
    msg === "ayuda"
  ) {
    setTimeout(() => {
      addMessage(
        `${BASE_CONOCIMIENTO_BOTH_DASBOAR.saludo}\n\nGiro actual: **${nombreGiro}**`,
        "bot-msg"
      );
    }, 300);
    return;
  }

  const palabrasContacto = [
    "telefono", "teléfono", "numero", "número",
    "celular", "contacto", "whatsapp", "llamar", "comunicarse"
  ];

  if (palabrasContacto.some((p) => msg.includes(p))) {
    setTimeout(() => {
      addMessage(
        "📞 **Contacto comercial de Edgar:**\n\nTeléfono y WhatsApp: **+57 314 750 9559**\n\nPuedes comunicarte directamente para recibir información sobre nuestros servicios.",
        "bot-msg"
      );
      adjuntarEnlaceWhatsApp(
        "Contactar por WhatsApp",
        `Hola, estoy explorando el Modo Demo en REDCOO (${nombreGiro}) y quisiera comunicarme con atención comercial.`
      );
    }, 350);
    return;
  }

  const palabrasPlanesPagos = [
    "plan", "planes", "loplanes", "losplanes", "precio", "precios",
    "costo", "costos", "mensualidad", "licencia", "pagar", "pago",
    "pagos", "nequi", "bancolombia", "cuenta", "cuentas", "wompi", "suscripcion", "suscripción"
  ];

  if (palabrasPlanesPagos.some((p) => msg.includes(p))) {
    setTimeout(() => {
      addMessage(
        "💳 Para **planes, licencias y pagos** puedes revisar las opciones en el dashboard o hablar directamente con atención humana:",
        "bot-msg"
      );
      resaltarElementoGuia("modulo-planes");
      adjuntarEnlaceWhatsApp(
        "Hablar sobre Planes y Pagos por WhatsApp",
        `Hola, estoy viendo el dashboard de REDCOO (${nombreGiro}) y quisiera información sobre planes, licencias y métodos de pago.`
      );
    }, 350);
    return;
  }

  const coincidencia = BASE_CONOCIMIENTO_BOTH_DASBOAR.intenciones.find((item) =>
    item.claves.some((clave) => msg.includes(clave))
  );

  setTimeout(() => {
    if (coincidencia) {
      const textoRespuesta =
        coincidencia.respuesta || BASE_CONOCIMIENTO_BOTH_DASBOAR.beneficiosGenerales;
      addMessage(`${textoRespuesta}\n\nGiro activo: **${nombreGiro}**`, "bot-msg");
      resaltarElementoGuia(coincidencia.targetId);

      if (coincidencia.ctaTexto) {
        adjuntarEnlaceWhatsApp(
          coincidencia.ctaTexto,
          `Hola, estoy en el Modo Demo de REDCOO (${nombreGiro}) y me interesa saber más sobre ${coincidencia.motivoWa || "el sistema"}.`
        );
      }
    } else {
      addMessage(
        `Esa consulta aún no la tengo entrenada en la guía del dashboard (${nombreGiro}). 🛠️\n\nPuedo pasársela directamente a **${CONTACTO_EDGAR.nombreProgramador}** para que te ayude:`,
        "bot-msg"
      );
      adjuntarEnlaceWhatsApp(
        "Consultar con el Programador",
        `Hola, probé la guía del dashboard en REDCOO (${nombreGiro}) y tengo esta consulta: "${String(mensaje).trim()}"`
      );
    }
  }, 350);
}

// --- Fin responderBot ---

// =========================================================
// ENVIAR MENSAJE
// =========================================================

function enviarMensaje() {
  const input = document.getElementById("bot-input");
  if (!input) return;

  const msg = input.value.trim();
  if (!msg) return;

  addMessage(msg, "user-msg");
  responderBot(msg);

  input.value = "";
  input.focus();
}

// --- Fin enviarMensaje ---

// =========================================================
// INICIALIZACIÓN DEL COPILOTO
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const btnToggle =
    document.getElementById("bot-toggle-btn") ||
    document.querySelector(".bot-toggle-btn");

  btnToggle?.addEventListener("click", toggleBot);
  document.getElementById("bot-close-btn")?.addEventListener("click", toggleBot);
  document.getElementById("bot-send")?.addEventListener("click", enviarMensaje);

  document.getElementById("bot-input")?.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      enviarMensaje();
    }
  });
});
