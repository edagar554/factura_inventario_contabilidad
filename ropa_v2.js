/* ropa_v2.js - Capa emergente Tienda de Ropa 24/7 sobre ropa.html */
(() => {
  const MODAL_ID = "v247Modal";
  const TRIGGER_ID = "openV247Btn";
  const HASH_TRIGGER = "#247";
  const STORAGE_KEYS = [
    "ropa_carrito",
    "carrito_ropa",
    "cart_ropa",
    "redcoo_ropa_cart"
  ];

  function leerCarritoLocal() {
    for (const key of STORAGE_KEYS) {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
        if (parsed && Array.isArray(parsed.items) && parsed.items.length > 0) {
          return parsed.items;
        }
      } catch (_) {
        // Ignora claves con formato distinto sin romper la tienda base
      }
    }
    return [];
  }

  function formatearCOP(valor) {
    const num = Number(valor) || 0;
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0
    }).format(num);
  }

  function leerResumenVisual() {
    const countEl = document.getElementById("cart-count");
    const totalEl = document.getElementById("cart-total-display");
    const tenantEl = document.getElementById("tenantName");

    return {
      marca: tenantEl ? tenantEl.textContent.trim() : "Tu Marca Moda",
      cantidad: countEl ? countEl.textContent.trim() : "0",
      totalTexto: totalEl ? totalEl.textContent.trim() : "$0"
    };
  }

  function crearBotonDisparador() {
    if (document.getElementById(TRIGGER_ID)) return;

    const toolbar = document.querySelector(".card-toolbar-actions");
    if (!toolbar) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = TRIGGER_ID;
    btn.className = "btn-primary v247-trigger-btn";
    btn.textContent = "⚡ Vitrina 24/7";
    btn.setAttribute("aria-haspopup", "dialog");
    btn.setAttribute("aria-controls", MODAL_ID);

    toolbar.appendChild(btn);
  }

  function crearModal247() {
    if (document.getElementById(MODAL_ID)) return;

    const modal = document.createElement("div");
    modal.id = MODAL_ID;
    modal.className = "modal hidden v247-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "v247ModalTitle");

    modal.innerHTML = `
      <div class="modal-card v247-modal-card">
        <button type="button" class="close-modal" id="v247CloseBtn" aria-label="Cerrar ventana 24/7">✖</button>
        <span class="pill-tag v247-pill">ATENCIÓN AUTOMATIZADA 24/7</span>
        <h3 id="v247ModalTitle">⚡ Venta Online 24/7</h3>
        <p class="v247-subtitle">Pedido rápido sobre tu vitrina actual sin alterar el POS ni el inventario base.</p>

        <div id="v247SummaryBox" class="order-summary v247-summary"></div>

        <form id="v247QuickForm" class="saas-form">
          <div class="form-group">
            <label for="v247Name">Nombre completo *</label>
            <input type="text" id="v247Name" placeholder="Tu nombre completo" required>
          </div>
          <div class="form-group">
            <label for="v247Phone">WhatsApp de contacto *</label>
            <input type="tel" id="v247Phone" placeholder="Ej: 3001234567" required>
          </div>
          <div class="form-group">
            <label for="v247City">Ciudad y dirección de entrega *</label>
            <input type="text" id="v247City" placeholder="Ej: Itagüí / Medellín - Calle ..." required>
          </div>
          <div class="form-group">
            <label for="v247Notes">Tallas o notas 24/7</label>
            <textarea id="v247Notes" placeholder="Ej: Confirmar disponibilidad de talla M o envío nocturno."></textarea>
          </div>
          <button type="submit" class="btn-success btn-block">📲 Enviar Pedido 24/7 por WhatsApp</button>
        </form>
      </div>
    `;

    document.body.appendChild(modal);
  }

  function renderResumen247() {
    const box = document.getElementById("v247SummaryBox");
    if (!box) return;

    const visual = leerResumenVisual();
    const items = leerCarritoLocal();

    if (items.length > 0) {
      const filas = items
        .map((item) => {
          const nombre = item.nombre || item.name || "Prenda";
          const talla = item.talla || item.size ? ` (${item.talla || item.size})` : "";
          const cant = Number(item.cantidad || item.qty || 1);
          const precio = Number(item.precio || item.price || 0);
          return `<li>${nombre}${talla} × ${cant} — ${formatearCOP(precio * cant)}</li>`;
        })
        .join("");

      box.innerHTML = `
        <strong>${visual.marca}</strong> · Carrito detectado: <strong>${visual.cantidad}</strong> (${visual.totalTexto})
        <ul class="v247-items-list">${filas}</ul>
      `;
      return;
    }

    box.innerHTML = `
      <strong>${visual.marca}</strong> · Estado actual del carrito: <strong>${visual.cantidad}</strong> (${visual.totalTexto}).
      <p class="v247-help">Puedes agregar prendas en la vitrina principal o enviar tu consulta 24/7 aquí mismo.</p>
    `;
  }

  function abrirModal247() {
    crearModal247();
    renderResumen247();
    const modal = document.getElementById(MODAL_ID);
    if (!modal) return;
    modal.classList.remove("hidden");
  }

  function cerrarModal247() {
    const modal = document.getElementById(MODAL_ID);
    if (!modal) return;
    modal.classList.add("hidden");
  }

  function construirMensajeWhatsApp() {
    const visual = leerResumenVisual();
    const nombre = (document.getElementById("v247Name")?.value || "").trim();
    const telefono = (document.getElementById("v247Phone")?.value || "").trim();
    const ciudad = (document.getElementById("v247City")?.value || "").trim();
    const notas = (document.getElementById("v247Notes")?.value || "").trim();
    const items = leerCarritoLocal();

    const lineas = [
      `Hola *${visual.marca}*, quiero hacer un pedido *24/7*:`,
      `• Cliente: ${nombre}`,
      `• WhatsApp: ${telefono}`,
      `• Entrega: ${ciudad}`,
      `• Resumen carrito: ${visual.cantidad} prendas (${visual.totalTexto})`
    ];

    if (items.length > 0) {
      lineas.push("• Detalle:");
      items.forEach((item) => {
        const prenda = item.nombre || item.name || "Prenda";
        const talla = item.talla || item.size ? ` [${item.talla || item.size}]` : "";
        const cant = Number(item.cantidad || item.qty || 1);
        lineas.push(`  - ${prenda}${talla} x${cant}`);
      });
    }

    if (notas) {
      lineas.push(`• Notas: ${notas}`);
    }

    return lineas.join("\n");
  }

  function enlazarEventos() {
    document.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      if (target.closest(`#${TRIGGER_ID}`)) {
        abrirModal247();
        return;
      }

      if (target.closest("#v247CloseBtn")) {
        cerrarModal247();
        return;
      }

      if (target.id === MODAL_ID) {
        cerrarModal247();
      }
    });

    document.addEventListener("submit", (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || form.id !== "v247QuickForm") return;

      event.preventDefault();
      const mensaje = construirMensajeWhatsApp();
      const url = `https://wa.me/?text=${encodeURIComponent(mensaje)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") cerrarModal247();
    });

    window.addEventListener("hashchange", () => {
      if (window.location.hash === HASH_TRIGGER) abrirModal247();
    });
  }

  function init() {
    crearBotonDisparador();
    crearModal247();
    enlazarEventos();

    if (window.location.hash === HASH_TRIGGER) {
      abrirModal247();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
