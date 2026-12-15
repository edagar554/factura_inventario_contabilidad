/**
 * recibos.js - Módulo de Caja / POS Multi-Tenant (SaaS)
 * Conecta directamente con la estructura HTML del POS y aísla datos por Tenant.
 */

(function () {
  'use strict';

  // 1. AISLAMIENTO MULTI-TENANT
  // Obtiene el ID de la empresa activa desde auth-tenant.js (o usa 'demo_tenant' por defecto)
  const getTenantId = () => {
    if (window.TenantAuth && typeof window.TenantAuth.getTenantId === 'function') {
      return window.TenantAuth.getTenantId();
    }
    const session = JSON.parse(localStorage.getItem('saas_session') || '{}');
    return session.tenantId || session.empresaId || 'tenant_default';
  };

  const TENANT_ID = getTenantId();
  const KEYS = {
    PRODUCTOS: `${TENANT_ID}_productos`,
    VENTAS: `${TENANT_ID}_ventas`,
    CONFIG_TICKET: `${TENANT_ID}_ticket_config`,
    CONSECUTIVO: `${TENANT_ID}_recibo_consecutivo`
  };

  // 2. ESTADO EN MEMORIA DEL POS
  let catalogo = [];
  let carrito = [];
  let categoriaActiva = 'TODAS';
  let filtroTexto = '';

  // Configuración por defecto del ticket
  let configTicket = {
    negocio: 'MI NEGOCIO POS',
    nit: 'NIT: 900.000.000-1',
    direccion: 'Dirección del local',
    telefono: 'Tel: 300 000 0000',
    ivaPorcentaje: 0, // 0 por defecto (o 19 si aplica)
    footerMsg: '¡Gracias por su compra! Vuelva pronto.'
  };

  // 3. REFERENCIAS AL DOM
  const DOM = {
    inputBuscar: document.getElementById('pos-buscar'),
    categoriasBar: document.getElementById('pos-categorias-bar'),
    productosGrid: document.getElementById('pos-productos-grid'),
    cartList: document.getElementById('cart-items-list'),
    cartCount: document.getElementById('cart-item-count'),
    cartSubtotal: document.getElementById('cart-subtotal'),
    labelIvaTxt: document.getElementById('label-iva-txt'),
    cartIva: document.getElementById('cart-iva'),
    cartTotal: document.getElementById('cart-total'),
    btnCobrar: document.getElementById('btn-cobrar'),
    btnConfig: document.getElementById('btn-config'),
    btnNuevaVenta: document.getElementById('btn-nueva-venta'),
    // Elementos de impresión
    printNegocio: document.getElementById('print-negocio'),
    printNit: document.getElementById('print-nit'),
    printDir: document.getElementById('print-dir'),
    printTel: document.getElementById('print-tel'),
    printNumFactura: document.getElementById('print-num-factura'),
    printFecha: document.getElementById('print-fecha'),
    printItemsBody: document.getElementById('print-items-body'),
    printSubtotal: document.getElementById('print-subtotal'),
    printLabelIva: document.getElementById('print-label-iva'),
    printIva: document.getElementById('print-iva'),
    printTotal: document.getElementById('print-total'),
    printFooterMsg: document.getElementById('print-footer-msg')
  };

  // 4. UTILIDADES DE FORMATO
  const formatearMoneda = (valor) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(valor || 0);
  };

  // 5. CARGA INICIAL DE DATOS DEL TENANT
  function inicializarDatos() {
    // Cargar configuración del ticket
    const savedConfig = localStorage.getItem(KEYS.CONFIG_TICKET);
    if (savedConfig) {
      configTicket = { ...configTicket, ...JSON.parse(savedConfig) };
    }

    // Cargar productos del inventario del Tenant
    const savedProductos = localStorage.getItem(KEYS.PRODUCTOS);
    if (savedProductos) {
      catalogo = JSON.parse(savedProductos);
    } else {
      // Datos semilla si el cliente aún no ha creado inventario
      catalogo = [
        { id: 'P001', nombre: 'Producto Ejemplo 1', precio: 15000, stock: 50, categoria: 'General' },
        { id: 'P002', nombre: 'Producto Ejemplo 2', precio: 25000, stock: 30, categoria: 'General' },
        { id: 'S001', nombre: 'Servicio Básico', precio: 40000, stock: 999, categoria: 'Servicios' }
      ];
      localStorage.setItem(KEYS.PRODUCTOS, JSON.stringify(catalogo));
    }

    renderizarCategorias();
    renderizarCatalogo();
    actualizarTotalesUI();
  }

  // 6. RENDERIZADO DE CATEGORÍAS Y CATÁLOGO
  function renderizarCategorias() {
    if (!DOM.categoriasBar) return;
    const categorias = ['TODAS', ...new Set(catalogo.map(p => p.categoria || 'General'))];

    DOM.categoriasBar.innerHTML = categorias.map(cat => `
      <button class="cat-chip ${cat === categoriaActiva ? 'active' : ''}" data-cat="${cat}">
        ${cat}
      </button>
    `).join('');

    DOM.categoriasBar.querySelectorAll('.cat-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        categoriaActiva = btn.dataset.cat;
        renderizarCategorias();
        renderizarCatalogo();
      });
    });
  }

  function renderizarCatalogo() {
    if (!DOM.productosGrid) return;

    const filtrados = catalogo.filter(prod => {
      const coincideCat = categoriaActiva === 'TODAS' || (prod.categoria || 'General') === categoriaActiva;
      const coincideTexto = prod.nombre.toLowerCase().includes(filtroTexto.toLowerCase());
      return coincideCat && coincideTexto;
    });

    if (filtrados.length === 0) {
      DOM.productosGrid.innerHTML = `<p class="empty-catalog">No se encontraron productos.</p>`;
      return;
    }

    DOM.productosGrid.innerHTML = filtrados.map(prod => {
      const sinStock = prod.stock <= 0;
      return `
        <div class="producto-card ${sinStock ? 'sin-stock' : ''}" data-id="${prod.id}">
          <span class="prod-cat">${prod.categoria || 'General'}</span>
          <h4 class="prod-nombre">${prod.nombre}</h4>
          <div class="prod-footer">
            <span class="prod-precio">${formatearMoneda(prod.precio)}</span>
            <span class="prod-stock">Stock: ${prod.stock}</span>
          </div>
        </div>
      `;
    }).join('');

    DOM.productosGrid.querySelectorAll('.producto-card').forEach(card => {
      card.addEventListener('click', () => {
        agregarAlCarrito(card.dataset.id);
      });
    });
  }

  // 7. GESTIÓN DEL CARRITO DE VENTA
  function agregarAlCarrito(productoId) {
    const producto = catalogo.find(p => p.id === productoId);
    if (!producto) return;

    if (producto.stock <= 0) {
      alert(`⚠️ No hay stock disponible de "${producto.nombre}".`);
      return;
    }

    const itemEnCarrito = carrito.find(item => item.id === productoId);
    if (itemEnCarrito) {
      if (itemEnCarrito.cantidad + 1 > producto.stock) {
        alert(`⚠️ Stock máximo alcanzado (${producto.stock} unidades).`);
        return;
      }
      itemEnCarrito.cantidad += 1;
    } else {
      carrito.push({
        id: producto.id,
        nombre: producto.nombre,
        precio: Number(producto.precio),
        cantidad: 1
      });
    }

    renderizarCarrito();
  }

  function modificarCantidad(productoId, delta) {
    const index = carrito.findIndex(item => item.id === productoId);
    if (index === -1) return;

    const producto = catalogo.find(p => p.id === productoId);
    const nuevaCantidad = carrito[index].cantidad + delta;

    if (nuevaCantidad <= 0) {
      carrito.splice(index, 1);
    } else if (producto && nuevaCantidad > producto.stock) {
      alert(`⚠️ Solo hay ${producto.stock} unidades disponibles.`);
      return;
    } else {
      carrito[index].cantidad = nuevaCantidad;
    }

    renderizarCarrito();
  }

  function eliminarDelCarrito(productoId) {
    carrito = carrito.filter(item => item.id !== productoId);
    renderizarCarrito();
  }

  function renderizarCarrito() {
    if (carrito.length === 0) {
      DOM.cartList.innerHTML = `<p class="cart-empty-msg">El carrito está vacío</p>`;
      DOM.btnCobrar.disabled = true;
    } else {
      DOM.btnCobrar.disabled = false;
      DOM.cartList.innerHTML = carrito.map(item => `
        <div class="cart-item">
          <div class="cart-item-info">
            <strong>${item.nombre}</strong>
            <span>${formatearMoneda(item.precio)} c/u</span>
          </div>
          <div class="cart-item-controls">
            <button class="btn-qty" data-id="${item.id}" data-delta="-1">-</button>
            <span class="qty-val">${item.cantidad}</span>
            <button class="btn-qty" data-id="${item.id}" data-delta="1">+</button>
            <span class="item-subtotal">${formatearMoneda(item.precio * item.cantidad)}</span>
            <button class="btn-remove" data-id="${item.id}" title="Quitar">✕</button>
          </div>
        </div>
      `).join('');

      DOM.cartList.querySelectorAll('.btn-qty').forEach(btn => {
        btn.addEventListener('click', () => {
          modificarCantidad(btn.dataset.id, parseInt(btn.dataset.delta, 10));
        });
      });

      DOM.cartList.querySelectorAll('.btn-remove').forEach(btn => {
        btn.addEventListener('click', () => {
          eliminarDelCarrito(btn.dataset.id);
        });
      });
    }

    actualizarTotalesUI();
  }

  function calcularTotales() {
    const subtotal = carrito.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    const tasaIva = Number(configTicket.ivaPorcentaje || 0) / 100;
    const iva = Math.round(subtotal * tasaIva);
    const total = subtotal + iva;
    const totalItems = carrito.reduce((acc, item) => acc + item.cantidad, 0);

    return { subtotal, iva, total, totalItems };
  }

  function actualizarTotalesUI() {
    const { subtotal, iva, total, totalItems } = calcularTotales();

    DOM.cartCount.textContent = `${totalItems} ${totalItems === 1 ? 'ítem' : 'ítems'}`;
    DOM.cartSubtotal.textContent = formatearMoneda(subtotal);
    DOM.labelIvaTxt.textContent = `Impuestos (IVA ${configTicket.ivaPorcentaje || 0}%)`;
    DOM.cartIva.textContent = formatearMoneda(iva);
    DOM.cartTotal.textContent = formatearMoneda(total);
  }

  // 8. PROCESO DE COBRO Y MODAL DE PAGO
  function abrirModalCobro() {
    if (carrito.length === 0) return;
    const { subtotal, iva, total } = calcularTotales();

    const modalHtml = `
      <div id="modal-pos-overlay" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:9999;">
        <div style="background:#fff;padding:24px;border-radius:12px;width:90%;max-width:400px;box-shadow:0 10px 25px rgba(0,0,0,0.2);font-family:sans-serif;">
          <h3 style="margin-top:0;color:#1e293b;">Finalizar Venta</h3>
          <p style="font-size:1.2rem;margin:12px 0;">Total a Pagar: <strong style="color:#10b981;">${formatearMoneda(total)}</strong></p>
          
          <label style="display:block;margin-bottom:6px;font-weight:600;font-size:0.9rem;">Método de Pago:</label>
          <select id="pago-metodo" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:14px;">
            <option value="Efectivo">💵 Efectivo</option>
            <option value="Transferencia / Nequi / Daviplata">📱 Transferencia / QR</option>
            <option value="Tarjeta">💳 Tarjeta Débito / Crédito</option>
          </select>

          <div id="bloque-efectivo">
            <label style="display:block;margin-bottom:6px;font-weight:600;font-size:0.9rem;">Dinero Recibido:</label>
            <input type="number" id="pago-recibido" value="${total}" min="${total}" style="width:100%;padding:10px;border:1px solid #cbd5e1;border-radius:8px;margin-bottom:10px;box-sizing:border-box;font-size:1.1rem;">
            <p style="margin:6px 0 16px;font-size:1rem;">Cambio / Devuelta: <strong id="pago-cambio" style="color:#2563eb;">$0</strong></p>
          </div>

          <div style="display:flex;gap:10px;justify-content:flex-end;">
            <button id="btn-cancelar-pago" style="padding:10px 16px;border:1px solid #cbd5e1;background:#f8fafc;border-radius:8px;cursor:pointer;">Cancelar</button>
            <button id="btn-confirmar-pago" style="padding:10px 16px;border:none;background:#10b981;color:#fff;font-weight:600;border-radius:8px;cursor:pointer;">✅ Confirmar e Imprimir</button>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);

    const overlay = document.getElementById('modal-pos-overlay');
    const selectMetodo = document.getElementById('pago-metodo');
    const bloqueEfectivo = document.getElementById('bloque-efectivo');
    const inputRecibido = document.getElementById('pago-recibido');
    const spanCambio = document.getElementById('pago-cambio');

    selectMetodo.addEventListener('change', () => {
      bloqueEfectivo.style.display = selectMetodo.value === 'Efectivo' ? 'block' : 'none';
    });

    inputRecibido.addEventListener('input', () => {
      const recibido = Number(inputRecibido.value || 0);
      const cambio = Math.max(0, recibido - total);
      spanCambio.textContent = formatearMoneda(cambio);
    });

    document.getElementById('btn-cancelar-pago').addEventListener('click', () => overlay.remove());

    document.getElementById('btn-confirmar-pago').addEventListener('click', () => {
      const metodo = selectMetodo.value;
      const recibido = metodo === 'Efectivo' ? Number(inputRecibido.value || total) : total;
      if (metodo === 'Efectivo' && recibido < total) {
        alert('⚠️ El monto recibido es menor al total a pagar.');
        return;
      }
      overlay.remove();
      procesarVentaFinal({ subtotal, iva, total, metodo, recibido, cambio: recibido - total });
    });
  }

  function procesarVentaFinal(datosPago) {
    // 1. Generar consecutivo único del Tenant
    let consecutivo = parseInt(localStorage.getItem(KEYS.CONSECUTIVO) || '1000', 10) + 1;
    localStorage.setItem(KEYS.CONSECUTIVO, consecutivo.toString());

    const fechaActual = new Date();
    const registroVenta = {
      recibo: `REC-${consecutivo}`,
      fechaISO: fechaActual.toISOString(),
      fechaLegible: fechaActual.toLocaleString('es-CO'),
      items: JSON.parse(JSON.stringify(carrito)),
      subtotal: datosPago.subtotal,
      iva: datosPago.iva,
      total: datosPago.total,
      metodoPago: datosPago.metodo
    };

    // 2. Descontar stock del inventario del Tenant
    carrito.forEach(itemCarrito => {
      const prod = catalogo.find(p => p.id === itemCarrito.id);
      if (prod) {
        prod.stock = Math.max(0, prod.stock - itemCarrito.cantidad);
      }
    });
    localStorage.setItem(KEYS.PRODUCTOS, JSON.stringify(catalogo));

    // 3. Guardar historial de ventas del Tenant
    const ventasHistorial = JSON.parse(localStorage.getItem(KEYS.VENTAS) || '[]');
    ventasHistorial.push(registroVenta);
    localStorage.setItem(KEYS.VENTAS, JSON.stringify(ventasHistorial));

    // 4. Preparar ticket oculto e imprimir
    prepararEImprimirTicket(registroVenta);

    // 5. Reiniciar carrito y actualizar vista
    carrito = [];
    renderizarCarrito();
    renderizarCatalogo();
    if (DOM.inputBuscar) DOM.inputBuscar.focus();
  }

  function prepararEImprimirTicket(venta) {
    DOM.printNegocio.textContent = configTicket.negocio;
    DOM.printNit.textContent = configTicket.nit;
    DOM.printDir.textContent = configTicket.direccion;
    DOM.printTel.textContent = configTicket.telefono;
    DOM.printNumFactura.textContent = venta.recibo;
    DOM.printFecha.textContent = venta.fechaLegible;

    DOM.printItemsBody.innerHTML = venta.items.map(item => `
      <tr>
        <td>${item.cantidad} x ${item.nombre}</td>
        <td style="text-align:right;">${formatearMoneda(item.precio * item.cantidad)}</td>
      </tr>
    `).join('');

    DOM.printSubtotal.textContent = formatearMoneda(venta.subtotal);
    DOM.printLabelIva.textContent = `IVA (${configTicket.ivaPorcentaje || 0}%)`;
    DOM.printIva.textContent = formatearMoneda(venta.iva);
    DOM.printTotal.textContent = formatearMoneda(venta.total);
    DOM.printFooterMsg.textContent = configTicket.footerMsg;

    window.print();
  }

  // 9. MODAL DE CONFIGURACIÓN DEL TICKET (100% PERSONALIZABLE POR CLIENTE)
  function abrirModalConfigTicket() {
    const modalHtml = `
      <div id="modal-config-overlay" style="position:fixed;inset:0;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;z-index:9999;">
        <div style="background:#fff;padding:24px;border-radius:12px;width:90%;max-width:440px;box-shadow:0 10px 25px rgba(0,0,0,0.2);font-family:sans-serif;">
          <h3 style="margin-top:0;color:#1e293b;">⚙️ Personalizar Datos del Ticket</h3>
          
          <label style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:4px;">Nombre del Negocio:</label>
          <input type="text" id="cfg-negocio" value="${configTicket.negocio}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:10px;box-sizing:border-box;">

          <label style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:4px;">NIT / Identificación Tributaria:</label>
          <input type="text" id="cfg-nit" value="${configTicket.nit}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:10px;box-sizing:border-box;">

          <label style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:4px;">Dirección:</label>
          <input type="text" id="cfg-dir" value="${configTicket.direccion}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:10px;box-sizing:border-box;">

          <label style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:4px;">Teléfono / WhatsApp:</label>
          <input type="text" id="cfg-tel" value="${configTicket.telefono}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:10px;box-sizing:border-box;">

          <label style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:4px;">Porcentaje de IVA (%):</label>
          <input type="number" id="cfg-iva" value="${configTicket.ivaPorcentaje}" min="0" max="100" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:10px;box-sizing:border-box;">

          <label style="display:block;font-size:0.85rem;font-weight:600;margin-bottom:4px;">Mensaje al Pie del Ticket:</label>
          <input type="text" id="cfg-footer" value="${configTicket.footerMsg}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:6px;margin-bottom:16px;box-sizing:border-box;">

          <div style="display:flex;gap:10px;justify-content:flex-end;">
            <button id="btn-cerrar-cfg" style="padding:8px 14px;border:1px solid #cbd5e1;background:#f8fafc;border-radius:6px;cursor:pointer;">Cancelar</button>
            <button id="btn-guardar-cfg" style="padding:8px 14px;border:none;background:#2563eb;color:#fff;font-weight:600;border-radius:6px;cursor:pointer;">Guardar Cambios</button>
          </div>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const overlay = document.getElementById('modal-config-overlay');

    document.getElementById('btn-cerrar-cfg').addEventListener('click', () => overlay.remove());
    document.getElementById('btn-guardar-cfg').addEventListener('click', () => {
      configTicket = {
        negocio: document.getElementById('cfg-negocio').value.trim() || 'MI NEGOCIO',
        nit: document.getElementById('cfg-nit').value.trim(),
        direccion: document.getElementById('cfg-dir').value.trim(),
        telefono: document.getElementById('cfg-tel').value.trim(),
        ivaPorcentaje: parseFloat(document.getElementById('cfg-iva').value) || 0,
        footerMsg: document.getElementById('cfg-footer').value.trim()
      };
      localStorage.setItem(KEYS.CONFIG_TICKET, JSON.stringify(configTicket));
      actualizarTotalesUI();
      overlay.remove();
      alert('✅ Configuración del ticket guardada correctamente.');
    });
  }

  // 10. EXPORTAR REPORTE DIARIO A EXCEL (.CSV COMPATIBLE CON EXCEL)
  window.exportarReporteDiarioExcel = function () {
    const ventas = JSON.parse(localStorage.getItem(KEYS.VENTAS) || '[]');
    if (ventas.length === 0) {
      alert('ℹ️ Aún no hay ventas registradas para exportar.');
      return;
    }

    const hoy = new Date().toISOString().split('T')[0];
    const ventasHoy = ventas.filter(v => v.fechaISO.startsWith(hoy));
    const listaExportar = ventasHoy.length > 0 ? ventasHoy : ventas;

    // Encabezados CSV separados por punto y coma (estándar Excel en español)
    let csv = '\uFEFFRecibo N°;Fecha y Hora;Productos;Método de Pago;Subtotal;IVA;Total\n';

    listaExportar.forEach(v => {
      const detalleItems = v.items.map(i => `${i.cantidad}x ${i.nombre}`).join(' | ');
      csv += `${v.recibo};"${v.fechaLegible}";"${detalleItems}";${v.metodoPago};${v.subtotal};${v.iva};${v.total}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Reporte_Ventas_${TENANT_ID}_${hoy}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // 11. EVENTOS PRINCIPALES
  document.addEventListener('DOMContentLoaded', () => {
    inicializarDatos();

    if (DOM.inputBuscar) {
      DOM.inputBuscar.addEventListener('input', (e) => {
        filtroTexto = e.target.value;
        renderizarCatalogo();
      });
    }

    if (DOM.btnCobrar) {
      DOM.btnCobrar.addEventListener('click', abrirModalCobro);
    }

    if (DOM.btnConfig) {
      DOM.btnConfig.addEventListener('click', abrirModalConfigTicket);
    }

    if (DOM.btnNuevaVenta) {
      DOM.btnNuevaVenta.addEventListener('click', () => {
        if (carrito.length > 0 && !confirm('¿Deseas vaciar el carrito actual e iniciar una nueva venta?')) {
          return;
        }
        carrito = [];
        renderizarCarrito();
        if (DOM.inputBuscar) {
          DOM.inputBuscar.value = '';
          filtroTexto = '';
          renderizarCatalogo();
          DOM.inputBuscar.focus();
        }
      });
    }
  });
})();