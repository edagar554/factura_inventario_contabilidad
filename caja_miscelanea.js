document.addEventListener("DOMContentLoaded", () => {
  // Claves de almacenamiento dedicadas a Miscelánea
  const CLAVE_INVENTARIO = "productosInventarioMiscelanea";
  const CLAVE_VENTAS = "ventasMiscelanea";
  const CLAVE_CONFIG_TICKET = "configTicketMiscelanea";

  // Referencias al DOM
  const inputBuscar = document.getElementById("pos-buscar");
  const gridProductos = document.getElementById("pos-productos-grid");
  const listaCarrito = document.getElementById("cart-items-list");
  const contadorItems = document.getElementById("cart-item-count");
  const txtSubtotal = document.getElementById("cart-subtotal");
  const txtLabelIva = document.getElementById("label-iva-txt");
  const txtIva = document.getElementById("cart-iva");
  const txtTotal = document.getElementById("cart-total");
  const btnCobrar = document.getElementById("btn-cobrar");
  const btnNuevaVenta = document.getElementById("btn-nueva-venta");
  const btnConfig = document.getElementById("btn-config");
  const btnExportarExcel = document.getElementById("btn-exportar-excel");

  // Referencias del modal de factura previa
  const modalFactura = document.getElementById("modal-factura-previa");
  const contenedorFactura = document.getElementById("factura-previa-detalle");
  const btnConfirmarFactura = document.getElementById("btn-confirmar-factura");
  const btnCancelarFactura = document.getElementById("btn-cancelar-factura");
  const btnVolverFactura = document.getElementById("btn-volver-factura");

  // Estado en memoria
  let inventario = cargarInventario();
  let carrito = [];
  let configTicket = cargarConfigTicket();
  let ventaPendiente = null;

  // ==========================================
  // 1. CARGA Y PERSISTENCIA DE DATOS
  // ==========================================
  function cargarInventario() {
    const raw = localStorage.getItem(CLAVE_INVENTARIO);
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {
        console.warn("Error leyendo inventario de miscelánea:", e);
      }
    }
    return [];
  }

  function guardarInventario() {
    localStorage.setItem(CLAVE_INVENTARIO, JSON.stringify(inventario));
  }

  function cargarVentas() {
    const raw = localStorage.getItem(CLAVE_VENTAS);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function guardarVentas(ventas) {
    localStorage.setItem(CLAVE_VENTAS, JSON.stringify(ventas));
  }

  function cargarConfigTicket() {
    const defecto = {
      negocio: "Miscelánea & Variedades",
      nit: "NIT: 900.000.000-0",
      direccion: "Cra. Principal # 00-00",
      telefono: "Tel: 604 000 0000",
      ivaPorcentaje: 0
    };
    const raw = localStorage.getItem(CLAVE_CONFIG_TICKET);
    if (!raw) return defecto;
    try {
      return { ...defecto, ...JSON.parse(raw) };
    } catch (e) {
      return defecto;
    }
  }

  function guardarConfigTicket() {
    localStorage.setItem(CLAVE_CONFIG_TICKET, JSON.stringify(configTicket));
  }

  function formatearMoneda(valor) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(Number(valor) || 0);
  }

  function escaparHTML(texto) {
    return String(texto)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // ==========================================
  // 2. RENDERIZADO DEL CATÁLOGO Y BÚSQUEDA
  // ==========================================
  function renderizarCatalogo(filtro = "") {
    if (!gridProductos) return;
    inventario = cargarInventario();

    const termino = filtro.trim().toLowerCase();
    const filtrados = inventario.filter((prod) => {
      const nombre = String(prod.nombre || "").toLowerCase();
      const codigo = String(prod.codigo || prod.codigoBarras || prod.sku || "").toLowerCase();
      const categoria = String(prod.categoria || "").toLowerCase();
      return !termino || nombre.includes(termino) || codigo.includes(termino) || categoria.includes(termino);
    });

    gridProductos.innerHTML = "";

    if (filtrados.length === 0) {
      gridProductos.innerHTML = `<p class="cart-empty-msg">No se encontraron productos de miscelánea.</p>`;
      return;
    }

    filtrados.forEach((prod, index) => {
      const idProd = prod.id ?? prod.codigo ?? `${prod.nombre}-${index}`;
      const nombre = prod.nombre || "Producto sin nombre";
      const precio = Number(prod.precio) || 0;
      const stock = Number(prod.stock) || 0;
      const codigo = prod.codigo || prod.codigoBarras || prod.sku || "";

      const card = document.createElement("div");
      card.className = "producto-card";
      card.dataset.id = idProd;

      card.innerHTML = `
        <div class="prod-nombre">${escaparHTML(nombre)}</div>
        ${codigo ? `<div class="prod-stock">Cód: ${escaparHTML(String(codigo))}</div>` : ""}
        <div class="prod-precio">${formatearMoneda(precio)}</div>
        <div class="prod-stock">Stock: ${stock}</div>
      `;

      card.addEventListener("click", () => agregarAlCarrito(idProd));
      gridProductos.appendChild(card);
    });
  }

  // ==========================================
  // 3. GESTIÓN DEL CARRITO / TICKET
  // ==========================================
  function obtenerProductoPorId(idBuscado) {
    return inventario.find((p, idx) => String(p.id ?? p.codigo ?? `${p.nombre}-${idx}`) === String(idBuscado));
  }

  function agregarAlCarrito(idProd) {
    const prod = obtenerProductoPorId(idProd);
    if (!prod) return;

    const stockDisponible = Number(prod.stock) || 0;
    if (stockDisponible <= 0) {
      alert(`"${prod.nombre}" no tiene stock disponible.`);
      return;
    }

    const existente = carrito.find((item) => String(item.id) === String(idProd));
    if (existente) {
      if (existente.cantidad + 1 > stockDisponible) {
        alert(`Solo hay ${stockDisponible} unidades disponibles de "${prod.nombre}".`);
        return;
      }
      existente.cantidad += 1;
    } else {
      carrito.push({
        id: idProd,
        nombre: prod.nombre || "Producto",
        precio: Number(prod.precio) || 0,
        cantidad: 1,
        stockMax: stockDisponible
      });
    }

    renderizarCarrito();
  }

  function cambiarCantidad(idProd, delta) {
    const idx = carrito.findIndex((item) => String(item.id) === String(idProd));
    if (idx === -1) return;

    const item = carrito[idx];
    const nuevaCant = item.cantidad + delta;

    if (nuevaCant <= 0) {
      carrito.splice(idx, 1);
    } else if (nuevaCant > item.stockMax) {
      alert(`Stock máximo disponible: ${item.stockMax}`);
      return;
    } else {
      item.cantidad = nuevaCant;
    }

    renderizarCarrito();
  }

  function renderizarCarrito() {
    if (!listaCarrito) return;

    const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
    if (contadorItems) {
      contadorItems.textContent = `${totalUnidades} ${totalUnidades === 1 ? "ítem" : "ítems"}`;
    }

    if (carrito.length === 0) {
      listaCarrito.innerHTML = `<p class="cart-empty-msg">El carrito está vacío</p>`;
      actualizarTotales(0, 0, 0);
      if (btnCobrar) btnCobrar.disabled = true;
      return;
    }

    listaCarrito.innerHTML = "";
    carrito.forEach((item) => {
      const subtotalItem = item.precio * item.cantidad;
      const fila = document.createElement("div");
      fila.className = "cart-item";

      fila.innerHTML = `
        <div class="cart-item-info">
          <span class="cart-item-name">${escaparHTML(item.nombre)}</span>
          <span class="cart-item-price">${formatearMoneda(subtotalItem)} (${formatearMoneda(item.precio)} c/u)</span>
        </div>
        <div class="cart-item-controls">
          <button type="button" class="btn-cant btn-menos" aria-label="Restar">-</button>
          <span>${item.cantidad}</span>
          <button type="button" class="btn-cant btn-mas" aria-label="Sumar">+</button>
        </div>
      `;

      fila.querySelector(".btn-menos").addEventListener("click", () => cambiarCantidad(item.id, -1));
      fila.querySelector(".btn-mas").addEventListener("click", () => cambiarCantidad(item.id, 1));
      listaCarrito.appendChild(fila);
    });

    const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    const ivaPct = Number(configTicket.ivaPorcentaje) || 0;
    const iva = subtotal * (ivaPct / 100);
    const total = subtotal + iva;

    actualizarTotales(subtotal, iva, total, ivaPct);
    if (btnCobrar) btnCobrar.disabled = false;
  }

  function actualizarTotales(subtotal, iva, total, ivaPct = 0) {
    if (txtSubtotal) txtSubtotal.textContent = formatearMoneda(subtotal);
    if (txtLabelIva) txtLabelIva.textContent = `Impuestos (IVA ${ivaPct}%)`;
    if (txtIva) txtIva.textContent = formatearMoneda(iva);
    if (txtTotal) txtTotal.textContent = formatearMoneda(total);
  }

  function limpiarVenta() {
    carrito = [];
    renderizarCarrito();
    if (inputBuscar) {
      inputBuscar.value = "";
      inputBuscar.focus();
    }
    renderizarCatalogo("");
  }

  // ==========================================
  // 4. FACTURA PREVIA, COBRO E IMPRESIÓN
  // ==========================================
  function abrirFacturaPrevia() {
    if (carrito.length === 0) return;

    const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
    const ivaPct = Number(configTicket.ivaPorcentaje) || 0;
    const iva = subtotal * (ivaPct / 100);
    const total = subtotal + iva;

    ventaPendiente = {
      id: Date.now(),
      numeroFactura: `FAC-${String(Date.now()).slice(-6)}`,
      fecha: new Date().toISOString(),
      items: carrito.map((i) => ({
        id: i.id,
        nombre: i.nombre,
        cantidad: i.cantidad,
        precio: i.precio,
        subtotal: i.precio * i.cantidad
      })),
      subtotal,
      ivaPct,
      iva,
      total
    };

    if (contenedorFactura) {
      const filas = ventaPendiente.items
        .map(
          (i) => `
            <tr>
              <td>${i.cantidad} x ${escaparHTML(i.nombre)}</td>
              <td>${formatearMoneda(i.subtotal)}</td>
            </tr>
          `
        )
        .join("");

      contenedorFactura.innerHTML = `
        <p><strong>${escaparHTML(configTicket.negocio)}</strong> — ${escaparHTML(ventaPendiente.numeroFactura)}</p>
        <p>${escaparHTML(configTicket.nit)} | ${escaparHTML(configTicket.direccion)}</p>
        <table class="print-table">
          <tbody>${filas}</tbody>
        </table>
        <p>Subtotal: ${formatearMoneda(subtotal)} | IVA (${ivaPct}%): ${formatearMoneda(iva)}</p>
        <p><strong>Total a pagar: ${formatearMoneda(total)}</strong></p>
      `;
    }

    if (modalFactura) {
      modalFactura.classList.add("is-open");
      modalFactura.setAttribute("aria-hidden", "false");
    } else {
      confirmarYGuardarVenta();
    }
  }

  function cerrarFacturaPrevia() {
    ventaPendiente = null;
    if (modalFactura) {
      modalFactura.classList.remove("is-open");
      modalFactura.setAttribute("aria-hidden", "true");
    }
  }

    const modalRecibo = document.getElementById("modal-recibo-final");
  const contenedorRecibo = document.getElementById("recibo-final-detalle");
  const btnImprimirRecibo = document.getElementById("btn-imprimir-recibo");
  const btnWhatsappRecibo = document.getElementById("btn-whatsapp-recibo");
  const btnCerrarRecibo = document.getElementById("btn-cerrar-recibo");

  let ultimaVentaConfirmada = null;

    let ventaPendienteWhatsApp = null;
  let dispararWhatsAppTrasPrint = false;

  function construirTextoWhatsApp(venta) {
    const lineas = (venta.items || []).map(
      (i) => `- ${i.cantidad} x ${i.nombre}: ${formatearMoneda(i.subtotal)}`
    );
    return [
      `*${configTicket.negocio}*`,
      `${configTicket.nit}`,
      `Factura: *${venta.numeroFactura}*`,
      `Fecha: ${new Date(venta.fecha).toLocaleString("es-CO")}`,
      "",
      ...lineas,
      "",
      `Subtotal: ${formatearMoneda(venta.subtotal)}`,
      `IVA (${venta.ivaPct ?? 0}%): ${formatearMoneda(venta.iva)}`,
      `*Total: ${formatearMoneda(venta.total)}*`,
      "¡Gracias por su compra!"
    ].join("\n");
  }

  function abrirWhatsAppVenta(venta) {
    if (!venta) return;
    const telRaw = prompt("Número de WhatsApp del cliente (opcional, con indicativo ej. 573001234567):", "57");
    const digitos = String(telRaw || "").replace(/\D/g, "");
    const texto = encodeURIComponent(construirTextoWhatsApp(venta));
    const url = digitos.length >= 10
      ? `https://wa.me/${digitos}?text=${texto}`
      : `https://wa.me/?text=${texto}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function abrirModalRecibo(venta) {
    ultimaVentaConfirmada = venta;
    if (contenedorRecibo) {
      contenedorRecibo.innerHTML = `
        <p><strong>${escaparHTML(configTicket.negocio)}</strong> — ${escaparHTML(venta.numeroFactura)}</p>
        <p>Total registrado: <strong>${formatearMoneda(venta.total)}</strong></p>
        <p>Elige si deseas imprimir el ticket o enviarlo por WhatsApp.</p>
      `;
    }
    if (modalRecibo) {
      modalRecibo.classList.add("is-open");
      modalRecibo.setAttribute("aria-hidden", "false");
    } else {
      prepararEImprimirTicket(venta, venta.ivaPct ?? 0);
    }
  }

  function cerrarModalRecibo() {
    ultimaVentaConfirmada = null;
    if (modalRecibo) {
      modalRecibo.classList.remove("is-open");
      modalRecibo.setAttribute("aria-hidden", "true");
    }
    limpiarVenta();
  }

  if (btnImprimirRecibo) {
    btnImprimirRecibo.addEventListener("click", () => {
      if (!ultimaVentaConfirmada) return;
      prepararEImprimirTicket(ultimaVentaConfirmada, ultimaVentaConfirmada.ivaPct ?? 0);
    });
  }

  if (btnWhatsappRecibo) {
    btnWhatsappRecibo.addEventListener("click", () => {
      if (!ultimaVentaConfirmada) return;
      abrirWhatsAppVenta(ultimaVentaConfirmada);
    });
  }

  if (btnCerrarRecibo) btnCerrarRecibo.addEventListener("click", cerrarModalRecibo);

  function confirmarYGuardarVenta() {
    if (!ventaPendiente) return;

    // Descontar stock en el inventario de miscelánea solo al confirmar
    ventaPendiente.items.forEach((itemVenta) => {
      const prod = obtenerProductoPorId(itemVenta.id);
      if (prod) {
        const stockActual = Number(prod.stock) || 0;
        prod.stock = Math.max(0, stockActual - itemVenta.cantidad);
      }
    });
    guardarInventario();

    // Guardar registro de venta
    const ventas = cargarVentas();
    const ventaConfirmada = {
      id: ventaPendiente.id,
      numeroFactura: ventaPendiente.numeroFactura,
      fecha: ventaPendiente.fecha,
      items: ventaPendiente.items,
      subtotal: ventaPendiente.subtotal,
      ivaPct: ventaPendiente.ivaPct ?? 0,
      iva: ventaPendiente.iva,
      total: ventaPendiente.total
    };
    ventas.push(ventaConfirmada);
    guardarVentas(ventas);

    // Registro opcional en contabilidad global del tenant (sin pisar Miscelánea)
    if (typeof TenantStorage !== "undefined" && typeof TenantStorage.get === "function") {
      const contabilidad = TenantStorage.get("saas_contabilidad") || [];
      contabilidad.push({
        fecha: String(ventaConfirmada.fecha).split("T")[0],
        descripcion: `Venta POS Miscelánea (${ventaConfirmada.numeroFactura}) - ${configTicket.negocio}`,
        tipo: "ingreso",
        categoria: "Ventas POS",
        monto: ventaConfirmada.total
      });
      TenantStorage.set("saas_contabilidad", contabilidad);
    }

    cerrarFacturaPrevia();
    abrirModalRecibo(ventaConfirmada);
  }

      cerrarFacturaPrevia();
    abrirModalRecibo(ventaConfirmada);
    limpiarVenta();


  function prepararEImprimirTicket(venta, ivaPct) {
    const elNegocio = document.getElementById("print-negocio");
    const elNit = document.getElementById("print-nit");
    const elDir = document.getElementById("print-dir");
    const elTel = document.getElementById("print-tel");
    const elFecha = document.getElementById("print-fecha");
    const elCuerpo = document.getElementById("print-items-body");
    const elSubtotal = document.getElementById("print-subtotal");
    const elLabelIva = document.getElementById("print-label-iva");
    const elIva = document.getElementById("print-iva");
    const elTotal = document.getElementById("print-total");

    if (elNegocio) elNegocio.textContent = configTicket.negocio;
    if (elNit) elNit.textContent = configTicket.nit;
    if (elDir) elDir.textContent = configTicket.direccion;
    if (elTel) elTel.textContent = configTicket.telefono;
    if (elFecha) elFecha.textContent = new Date(venta.fecha).toLocaleString("es-CO");

    if (elCuerpo) {
      elCuerpo.innerHTML = "";
      venta.items.forEach((item) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${item.cantidad} x ${escaparHTML(item.nombre)}</td>
          <td>${formatearMoneda(item.subtotal)}</td>
        `;
        elCuerpo.appendChild(tr);
      });
    }

    if (elSubtotal) elSubtotal.textContent = formatearMoneda(venta.subtotal);
    if (elLabelIva) elLabelIva.textContent = `IVA (${ivaPct}%)`;
    if (elIva) elIva.textContent = formatearMoneda(venta.iva);
    if (elTotal) elTotal.textContent = formatearMoneda(venta.total);

    ventaPendienteWhatsApp = venta;
    dispararWhatsAppTrasPrint = true;
    window.print();
  }

  window.addEventListener("afterprint", () => {
    if (!dispararWhatsAppTrasPrint || !ventaPendienteWhatsApp) return;
    dispararWhatsAppTrasPrint = false;
    const venta = ventaPendienteWhatsApp;
    ventaPendienteWhatsApp = null;
    abrirWhatsAppVenta(venta);
  });

  // ==========================================
  // 5. CONFIGURACIÓN DE TICKET Y EXPORTAR CSV
  // ==========================================
  function configurarTicket() {
    const negocio = prompt("Nombre de la miscelánea:", configTicket.negocio);
    if (negocio === null) return;

    const nit = prompt("NIT / Identificación:", configTicket.nit);
    if (nit === null) return;

    const direccion = prompt("Dirección:", configTicket.direccion);
    if (direccion === null) return;

    const telefono = prompt("Teléfono:", configTicket.telefono);
    if (telefono === null) return;

    const ivaInput = prompt("Porcentaje de IVA (ej. 0 o 19):", String(configTicket.ivaPorcentaje));
    if (ivaInput === null) return;

    configTicket = {
      negocio: negocio.trim() || configTicket.negocio,
      nit: nit.trim() || configTicket.nit,
      direccion: direccion.trim() || configTicket.direccion,
      telefono: telefono.trim() || configTicket.telefono,
      ivaPorcentaje: Math.max(0, Number(ivaInput) || 0)
    };
    guardarConfigTicket();
    renderizarCarrito();
  }

  function exportarReporteDiarioExcel() {
    const ventas = cargarVentas();
    const hoy = new Date().toISOString().slice(0, 10);
    const ventasHoy = ventas.filter((v) => String(v.fecha || "").startsWith(hoy));

    const filas = [["ID Venta", "Factura", "Fecha", "Productos", "Subtotal", "IVA", "Total"]];
    ventasHoy.forEach((v) => {
      const resumenProds = (v.items || []).map((i) => `${i.cantidad}x ${i.nombre}`).join(" | ");
      filas.push([
        v.id,
        v.numeroFactura || "",
        new Date(v.fecha).toLocaleString("es-CO"),
        resumenProds,
        v.subtotal ?? 0,
        v.iva ?? 0,
        v.total ?? 0
      ]);
    });

    const csvContent = filas
      .map((fila) => fila.map((celda) => `"${String(celda).replace(/"/g, '""')}"`).join(";"))
      .join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `ventas_miscelanea_${hoy}.csv`;
    enlace.click();
    URL.revokeObjectURL(url);
  }

  // ==========================================
  // 6. EVENTOS (BUSCADOR / ESCÁNER Y BOTONES)
  // ==========================================
  if (inputBuscar) {
    inputBuscar.addEventListener("input", (e) => {
      renderizarCatalogo(e.target.value);
    });

    inputBuscar.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const texto = inputBuscar.value.trim().toLowerCase();
        if (!texto) return;

        const coincidenciaExacta = inventario.find((p) => {
          const cod = String(p.codigo || p.codigoBarras || p.sku || "").toLowerCase();
          return cod === texto;
        });

        if (coincidenciaExacta) {
          const idx = inventario.indexOf(coincidenciaExacta);
          const idProd = coincidenciaExacta.id ?? coincidenciaExacta.codigo ?? `${coincidenciaExacta.nombre}-${idx}`;
          agregarAlCarrito(idProd);
          inputBuscar.value = "";
          renderizarCatalogo("");
        }
      }
    });
  }

  if (btnCobrar) btnCobrar.addEventListener("click", abrirFacturaPrevia);
  if (btnConfirmarFactura) btnConfirmarFactura.addEventListener("click", confirmarYGuardarVenta);
  if (btnCancelarFactura) btnCancelarFactura.addEventListener("click", cerrarFacturaPrevia);
  if (btnVolverFactura) btnVolverFactura.addEventListener("click", cerrarFacturaPrevia);
  if (btnNuevaVenta) btnNuevaVenta.addEventListener("click", limpiarVenta);
  if (btnConfig) btnConfig.addEventListener("click", configurarTicket);
  if (btnExportarExcel) btnExportarExcel.addEventListener("click", exportarReporteDiarioExcel);

  // Render inicial
  renderizarCatalogo("");
  renderizarCarrito();
});
