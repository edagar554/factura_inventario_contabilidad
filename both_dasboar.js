/* =========================================================
   BOTH_DASBOAR.JS
   Copiloto de Navegación y Modo Demo para Dashboard Hub
   ========================================================= */

const CONTACTO_EDGAR = {
  whatsappBase: "https://wa.me/573147509559",
  nombreProgramador: "Edgar A Hoyos Quintero"
};

function construirEnlaceWhatsApp(texto) {
  return `${CONTACTO_EDGAR.whatsappBase}?text=${encodeURIComponent(texto)}`;
}

// --- Fin construirEnlaceWhatsApp ---

const BASE_CONOCIMIENTO_BOTH_DASBOAR = {
  saludo:
    "¡Hola! Soy **SARITA**, tu guía en el **Dashboard Hub** de **Sistema REDCOO**. 🧭\n\n" +
    "Te ayudo a ubicarte en **Modo Demo**:\n" +
    "1. **Elegir tu giro de negocio** y ver cómo cambia el menú lateral\n" +
    "2. **Ubicar secciones clave** del dashboard (menú, planes, NIT y buzón)\n" +
    "3. **Entender el Modo Demo** y cómo contactar o pedir licencia\n\n" +
    "¿Qué necesitas ubicar hoy?",

  intenciones: [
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
    const waContacto = construirEnlaceWhatsApp(
      `Hola, estoy explorando el Modo Demo en REDCOO (${nombreGiro}) y quisiera comunicarme con atención comercial.`
    );

    setTimeout(() => {
      addMessage(
        "📞 **Contacto comercial de Edgar:**\n\nTeléfono y WhatsApp: **+57 314 750 9559**\n\nPuedes comunicarte directamente para recibir información sobre nuestros servicios.",
        "bot-msg"
      );

      const container = document.getElementById("bot-messages");
      const ultimo = container?.lastElementChild;
      if (ultimo) {
        const enlace = document.createElement("a");
        enlace.href = waContacto;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        enlace.className = "bot-link";
        enlace.textContent = "Contactar por WhatsApp";

        ultimo.appendChild(document.createElement("br"));
        ultimo.appendChild(enlace);
      }
    }, 350);
    return;
  }

  const palabrasPlanesPagos = [
    "plan", "planes", "loplanes", "losplanes", "precio", "precios",
    "costo", "costos", "mensualidad", "licencia", "pagar", "pago",
    "pagos", "nequi", "bancolombia", "cuenta", "cuentas", "wompi", "suscripcion", "suscripción"
  ];

  if (palabrasPlanesPagos.some((p) => msg.includes(p))) {
    const waPlanes = construirEnlaceWhatsApp(
      `Hola, estoy viendo el dashboard de REDCOO (${nombreGiro}) y quisiera información sobre planes, licencias y métodos de pago.`
    );

    setTimeout(() => {
      addMessage(
        "💳 Para **planes, licencias y pagos** puedes revisar las opciones en el dashboard o hablar directamente con atención humana:",
        "bot-msg"
      );

      resaltarElementoGuia("modulo-planes");

      const container = document.getElementById("bot-messages");
      const ultimo = container?.lastElementChild;
      if (ultimo) {
        const enlace = document.createElement("a");
        enlace.href = waPlanes;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        enlace.className = "bot-link";
        enlace.textContent = "Hablar sobre Planes y Pagos por WhatsApp";

        ultimo.appendChild(document.createElement("br"));
        ultimo.appendChild(enlace);
      }
    }, 350);
    return;
  }

  const coincidencia = BASE_CONOCIMIENTO_BOTH_DASBOAR.intenciones.find((item) =>
    item.claves.some((clave) => msg.includes(clave))
  );

  setTimeout(() => {
    if (coincidencia) {
      addMessage(coincidencia.respuesta, "bot-msg");
      resaltarElementoGuia(coincidencia.targetId);
    } else {
      const waSoporte = construirEnlaceWhatsApp(
        `Hola, probé la guía del dashboard en REDCOO (${nombreGiro}) y tengo esta consulta: "${String(mensaje).trim()}"`
      );

      addMessage(
        `Esa consulta aún no la tengo entrenada en la guía del dashboard (${nombreGiro}). 🛠️\n\nPuedo pasársela directamente a **${CONTACTO_EDGAR.nombreProgramador}** para que te ayude:`,
        "bot-msg"
      );

      const container = document.getElementById("bot-messages");
      const ultimo = container?.lastElementChild;
      if (ultimo) {
        const enlace = document.createElement("a");
        enlace.href = waSoporte;
        enlace.target = "_blank";
        enlace.rel = "noopener noreferrer";
        enlace.className = "bot-link";
        enlace.textContent = "Consultar con el Programador";

        ultimo.appendChild(document.createElement("br"));
        ultimo.appendChild(enlace);
      }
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