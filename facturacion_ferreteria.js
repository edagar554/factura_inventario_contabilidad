document.addEventListener("DOMContentLoaded", () => {
  function obtenerTenant() {
    const metaTenant = document.querySelector('meta[name="saas-tenant"]')?.content?.trim();
    const dataTenant = document.body?.dataset?.tenant?.trim();
    const raw = (dataTenant || metaTenant || "ferreteria_base").toLowerCase();
    return raw.replace(/[^a-z0-9_-]/g, "_") || "ferreteria_base";
  } // --- Fin obtenerTenant ---

  const TENANT_ID = obtenerTenant();

  // Clave compartida con el módulo de inventario + claves por tenant
  const CLAVE_INVENTARIO_COMPARTIDA = "productosInventarioFerreteria";
  const CLAVE_INVENTARIO = `saas_ferreteria_${TENANT_ID}_inventario`;
  const CLAVE_VENTAS = `saas_ferreteria_${TENANT_ID}_ventas`;
  const CLAVE_CONFIG_TICKET = `saas_ferreteria_${TENANT_ID}_ticket_cfg`;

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
  const modalFactura = document.getElementById("modal-factura");
  const ticketPrintHost = document.getElementById("ticket-print-host");
  const ticketImpresion = document.getElementById("ticket-impresion");
  const btnImprimirFactura = document.getElementById("btn-imprimir-factura");
  const btnCerrarFactura = document.getElementById("btn-cerrar-factura");

  let ticketParentOriginal = null;
  let ticketNextSiblingOriginal = null;


  // Estado en memoria
  let claveInventarioActiva = CLAVE_INVENTARIO_COMPARTIDA;
  let inventario = cargarInventario();
  let carrito = [];
  let configTicket = cargarConfigTicket();
  let filtroInformePos = "todos";

  // ==========================================
  // 1. CARGA Y PERSISTENCIA DE DATOS
  // ==========================================
  function cargarInventario() {
    const clavesAProbar = [CLAVE_INVENTARIO_COMPARTIDA, CLAVE_INVENTARIO];

    for (let i = 0; i < clavesAProbar.length; i++) {
      const clave = clavesAProbar[i];
      const raw = localStorage.getItem(clave);
      if (!raw) continue;

      try {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          claveInventarioActiva = clave;
          return parsed;
        }
      } catch (e) {
        console.warn("Error leyendo inventario de ferretería en", clave, ":", e);
      }
    }

    claveInventarioActiva = CLAVE_INVENTARIO_COMPARTIDA;
    return [];
  } // --- Fin cargarInventario ---

  function guardarInventario() {
    const payload = JSON.stringify(inventario);
    localStorage.setItem(claveInventarioActiva, payload);
    if (claveInventarioActiva !== CLAVE_INVENTARIO_COMPARTIDA) {
      localStorage.setItem(CLAVE_INVENTARIO_COMPARTIDA, payload);
    }
  } // --- Fin guardarInventario ---

  function cargarVentas() {
    const raw = localStorage.getItem(CLAVE_VENTAS);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  } // --- Fin cargarVentas ---

  function guardarVentas(ventas) {
    localStorage.setItem(CLAVE_VENTAS, JSON.stringify(ventas));
  } // --- Fin guardarVentas ---

  function cargarConfigTicket() {
    const defecto = {
      negocio: `Ferretería (${TENANT_ID.toUpperCase()})`,
      nit: "NIT: 900.000.000-0",
      direccion: "Cra. Principal # 00-00",
      telefono: "Tel: 604 000 0000",
      tituloTicket: "Ticket de Venta",
      mensajePie: "¡Gracias por su compra!",
      ivaPorcentaje: 0
    };
    const raw = localStorage.getItem(CLAVE_CONFIG_TICKET);
    if (!raw) return defecto;
    try {
      return { ...defecto, ...JSON.parse(raw) };
    } catch (e) {
      return defecto;
    }
  } // --- Fin cargarConfigTicket ---

  function guardarConfigTicket() {
    localStorage.setItem(CLAVE_CONFIG_TICKET, JSON.stringify(configTicket));
  } // --- Fin guardarConfigTicket ---

  function formatearMoneda(valor) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    }).format(Number(valor) || 0);
  } // --- Fin formatearMoneda ---

  function escaparHTML(texto) {
    return String(texto ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  } // --- Fin escaparHTML ---

  // ==========================================
  // 2. RENDERIZADO DEL CATÁLOGO Y BÚSQUEDA
  // ==========================================
  function marcarProductosSeleccionados() {
    if (!gridProductos) return;
    const idsEnCarrito = new Set(carrito.map((item) => String(item.id)));
    const tarjetas = gridProductos.querySelectorAll(".producto-card");
    tarjetas.forEach((card) => {
      const estaSeleccionado = idsEnCarrito.has(String(card.dataset.id));
      card.classList.toggle("seleccionado", estaSeleccionado);
    });
  } // --- Fin marcarProductosSeleccionados ---

  function renderizarCatalogo(filtro = "") {
    inventario = cargarInventario();
    renderizarInformeInventario(filtro);

    if (!gridProductos) return;

    const termino = filtro.trim().toLowerCase();
    const filtrados = inventario.filter((prod) => {
      const nombre = String(prod.nombre || "").toLowerCase();
      const codigo = String(prod.codigo || prod.codigoBarras || prod.sku || "").toLowerCase();
      const categoria = String(prod.categoria || "").toLowerCase();
      return !termino || nombre.includes(termino) || codigo.includes(termino) || categoria.includes(termino);
    });

    gridProductos.innerHTML = "";

    if (filtrados.length === 0) {
      gridProductos.innerHTML = `<p class="cart-empty-msg">No se encontraron productos de ferretería.</p>`;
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

    marcarProductosSeleccionados();
  } // --- Fin renderizarCatalogo ---

  function renderizarInformeInventario(filtro = "") {
    const tbody = document.getElementById("tbody-informe-pos");
    const resumenEl = document.getElementById("resumen-stock-pos");
    if (!tbody) return;

    const termino = (filtro || (inputBuscar ? inputBuscar.value : "") || "").trim().toLowerCase();

    const listaConIndice = inventario
      .map((prod, index) => ({
        idProd: prod.id ?? prod.codigo ?? `${prod.nombre}-${index}`,
        codigo: prod.codigo || prod.codigoBarras || prod.sku || "S/C",
        nombre: prod.nombre || "Producto sin nombre",
        categoria: prod.categoria || "",
        precio: Number(prod.precio) || 0,
        stock: Number(prod.stock) || 0
      }))
      .filter((item) => {
        const coincideTexto =
          !termino ||
          String(item.nombre).toLowerCase().includes(termino) ||
          String(item.codigo).toLowerCase().includes(termino) ||
          String(item.categoria).toLowerCase().includes(termino);

        if (!coincideTexto) return false;
        if (filtroInformePos === "disponibles") return item.stock > 0;
        if (filtroInformePos === "bajos") return item.stock > 0 && item.stock <= 5;
        return true;
      });

    const totalUnidades = listaConIndice.reduce((acc, item) => acc + item.stock, 0);
    if (resumenEl) {
      resumenEl.textContent = `${listaConIndice.length} ítems · ${totalUnidades} und`;
    }

    if (listaConIndice.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" class="estado-vacio-caja">Sin productos para este filtro.</td></tr>`;
      return;
    }

    tbody.innerHTML = listaConIndice
      .map((item) => {
        let claseStock = "stock-pill--ok";
        let etiquetaStock = `${item.stock} und`;
        if (item.stock <= 0) {
          claseStock = "stock-pill--agotado";
          etiquetaStock = "Agotado";
        } else if (item.stock <= 5) {
          claseStock = "stock-pill--bajo";
          etiquetaStock = `${item.stock} und (Bajo)`;
        }

        const disabled = item.stock <= 0 ? "disabled" : "";
        return `
          <tr>
            <td>${escaparHTML(String(item.codigo))}</td>
            <td>${escaparHTML(item.nombre)}</td>
            <td>${formatearMoneda(item.precio)}</td>
            <td><span class="stock-pill ${claseStock}">${etiquetaStock}</span></td>
            <td>
              <button type="button" class="btn-agregar-caja" data-id-pos="${escaparHTML(String(item.idProd))}" ${disabled}>
                + Ticket
              </button>
            </td>
          </tr>
        `;
      })
      .join("");

    tbody.querySelectorAll(".btn-agregar-caja").forEach((btn) => {
      btn.addEventListener("click", () => {
        agregarAlCarrito(btn.dataset.idPos);
      });
    });
  } // --- Fin renderizarInformeInventario ---

  // ==========================================
  // 3. GESTIÓN DEL CARRITO / TICKET
  // ==========================================
  function obtenerProductoPorId(idBuscado) {
    return inventario.find((p, idx) => String(p.id ?? p.codigo ?? `${p.nombre}-${idx}`) === String(idBuscado));
  } // --- Fin obtenerProductoPorId ---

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
  } // --- Fin agregarAlCarrito ---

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
  } // --- Fin cambiarCantidad ---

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
      marcarProductosSeleccionados();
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
    marcarProductosSeleccionados();
  } // --- Fin renderizarCarrito ---

  function actualizarTotales(subtotal, iva, total, ivaPct = 0) {
    if (txtSubtotal) txtSubtotal.textContent = formatearMoneda(subtotal);
    if (txtLabelIva) txtLabelIva.textContent = `Impuestos (IVA ${ivaPct}%)`;
    if (txtIva) txtIva.textContent = formatearMoneda(iva);
    if (txtTotal) txtTotal.textContent = formatearMoneda(total);
  } // --- Fin actualizarTotales ---

  function limpiarVenta() {
    carrito = [];
    renderizarCarrito();
    if (inputBuscar) {
      inputBuscar.value = "";
      inputBuscar.focus();
    }
    renderizarCatalogo("");
  } // --- Fin limpiarVenta ---

  // ==========================================
  // 4. COBRO, DESCUENTO DE STOCK E IMPRESIÓN
  // ==========================================
 function procesarCobro() {
  if (carrito.length === 0) return;

  const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const ivaPct = Number(configTicket.ivaPorcentaje) || 0;
  const iva = subtotal * (ivaPct / 100);
  const total = subtotal + iva;

  carrito.forEach((itemVenta) => {
    const prod = obtenerProductoPorId(itemVenta.id);
    if (prod) {
      const stockActual = Number(prod.stock) || 0;
      prod.stock = Math.max(0, stockActual - itemVenta.cantidad);
    }
  });
  guardarInventario();

  const ventas = cargarVentas();
  const nuevaVenta = {
    id: Date.now(),
    tenant: TENANT_ID,
    fecha: new Date().toISOString(),
    items: carrito.map((i) => ({
      id: i.id,
      nombre: i.nombre,
      cantidad: i.cantidad,
      precio: i.precio,
      subtotal: i.precio * i.cantidad
    })),
    subtotal,
    iva,
    total
  };
  ventas.push(nuevaVenta);
  guardarVentas(ventas);

  prepararEImprimirTicket(nuevaVenta, ivaPct);
} // --- Fin procesarCobro ---

    function abrirVistaFactura() {
    if (!modalFactura || !ticketPrintHost || !ticketImpresion) return;

    if (!ticketParentOriginal) {
      ticketParentOriginal = ticketImpresion.parentNode;
      ticketNextSiblingOriginal = ticketImpresion.nextSibling;
    }

    ticketPrintHost.appendChild(ticketImpresion);
    modalFactura.classList.add("is-open");
    modalFactura.setAttribute("aria-hidden", "false");
  } // --- Fin abrirVistaFactura ---

  function cerrarVistaFactura() {
    if (ticketImpresion && ticketParentOriginal) {
      ticketParentOriginal.insertBefore(ticketImpresion, ticketNextSiblingOriginal);
    }
    if (modalFactura) {
      modalFactura.classList.remove("is-open");
      modalFactura.setAttribute("aria-hidden", "true");
    }
    limpiarVenta();
  } // --- Fin cerrarVistaFactura ---


   function prepararEImprimirTicket(venta, ivaPct) {
    const elNegocio = document.getElementById("print-negocio");
    const elNit = document.getElementById("print-nit");
    const elDir = document.getElementById("print-dir");
    const elTel = document.getElementById("print-tel");
    const elTitulo = document.getElementById("print-titulo");
    const elPie = document.getElementById("print-pie");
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
    if (elTitulo) elTitulo.textContent = configTicket.tituloTicket;
    if (elPie) elPie.textContent = configTicket.mensajePie;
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

    abrirVistaFactura();
  } // --- Fin prepararEImprimirTicket ---


  // ==========================================
  // 5. CONFIGURACIÓN DE TICKET Y EXPORTAR CSV
  // ==========================================
  function configurarTicket() {
    const negocio = prompt("Nombre de la ferretería:", configTicket.negocio);
    if (negocio === null) return;

    const nit = prompt("NIT / Identificación:", configTicket.nit);
    if (nit === null) return;

    const direccion = prompt("Dirección:", configTicket.direccion);
    if (direccion === null) return;

    const telefono = prompt("Teléfono:", configTicket.telefono);
    if (telefono === null) return;

    const tituloTicket = prompt("Encabezado / Título del ticket:", configTicket.tituloTicket);
    if (tituloTicket === null) return;

    const mensajePie = prompt("Mensaje final del ticket:", configTicket.mensajePie);
    if (mensajePie === null) return;

    const ivaInput = prompt("Porcentaje de IVA (ej. 0 o 19):", String(configTicket.ivaPorcentaje));
    if (ivaInput === null) return;

    configTicket = {
      negocio: negocio.trim() || configTicket.negocio,
      nit: nit.trim() || configTicket.nit,
      direccion: direccion.trim() || configTicket.direccion,
      telefono: telefono.trim() || configTicket.telefono,
      tituloTicket: tituloTicket.trim() || configTicket.tituloTicket,
      mensajePie: mensajePie.trim() || configTicket.mensajePie,
      ivaPorcentaje: Math.max(0, Number(ivaInput) || 0)
    };
    guardarConfigTicket();
    renderizarCarrito();
  } // --- Fin configurarTicket ---

  function exportarReporteDiarioExcel() {
    const ventas = cargarVentas();
    const hoy = new Date().toISOString().slice(0, 10);
    const ventasHoy = ventas.filter((v) => String(v.fecha || "").startsWith(hoy));

    const filas = [["Tenant", "ID Venta", "Fecha", "Productos", "Subtotal", "IVA", "Total"]];
    ventasHoy.forEach((v) => {
      const resumenProds = (v.items || []).map((i) => `${i.cantidad}x ${i.nombre}`).join(" | ");
      filas.push([
        TENANT_ID,
        v.id,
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
    enlace.download = `ventas_ferreteria_${TENANT_ID}_${hoy}.csv`;
    enlace.click();
    URL.revokeObjectURL(url);
  } // --- Fin exportarReporteDiarioExcel ---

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

  document.querySelectorAll(".btn-filtro-stock").forEach((btn) => {
    btn.addEventListener("click", () => {
      filtroInformePos = btn.dataset.filtro || "todos";
      document.querySelectorAll(".btn-filtro-stock").forEach((b) => {
        b.classList.toggle("is-activo", b === btn);
      });
      renderizarInformeInventario(inputBuscar ? inputBuscar.value : "");
    });
  });

  
  if (btnCobrar) {
    btnCobrar.addEventListener("click", procesarCobro);
  }

  if (btnNuevaVenta) {
    btnNuevaVenta.addEventListener("click", limpiarVenta);
  }

  if (btnConfig) {
    btnConfig.addEventListener("click", configurarTicket);
  }

  if (btnExportarExcel) {
    btnExportarExcel.addEventListener(
      "click",
      exportarReporteDiarioExcel
    );
  }

  
  // ==========================================
  // IMPRESIÓN Y CIERRE DEL COMPROBANTE
  // ==========================================

  if (btnImprimirFactura) {
    btnImprimirFactura.addEventListener("click", function () {

      if (!ticketImpresion) return;

      window.print();

    });
  }

  if (btnCerrarFactura) {
    btnCerrarFactura.addEventListener(
      "click",
      cerrarVistaFactura
    );
  }

  // Cierre automático al terminar la impresión
  window.addEventListener("afterprint", function () {

    if (
      modalFactura &&
      modalFactura.classList.contains("is-open")
    ) {
      cerrarVistaFactura();
    }

  });

  // Render inicial
  renderizarCatalogo("");
  renderizarCarrito();

  }); // --- Fin DOMContentLoaded ---
