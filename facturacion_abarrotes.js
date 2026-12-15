/* ==========================================
   LÓGICA DEL MÓDULO DE FACTURACIÓN / POS (MULTI-TENANT + CÓDIGO DE BARRAS + WHATSAPP) - PARTE 1
   ========================================== */

let inventarioPOS = TenantStorage.get('saas_inventario') || [];
let carrito = [];

// Configuración inicial del negocio obtenida de forma aislada por Tenant
let configTicket = TenantStorage.get('saas_config_ticket')[0] || {
  nombre: "Mi Empresa POS",
  nit: "900.123.456-1",
  direccion: "Calle Principal #123, Itagüí",
  telefono: "300 123 4567",
  ivaPorcentaje: 0
};

document.addEventListener('DOMContentLoaded', () => {

  // --- CONTROL SILENCIOSO DE PRUEBA (10 DÍAS) ---
  let tenantConfig = TenantStorage.get('saas_config_tenant') || {};
  const hoy = new Date();

  if (!tenantConfig.fechaInstalacion) {
    tenantConfig.fechaInstalacion = hoy.toISOString();
    tenantConfig.planActivo = 'trial_10_dias';
    TenantStorage.set('saas_config_tenant', [tenantConfig]);
  } else {
    const fechaInstalacion = new Date(tenantConfig.fechaInstalacion);
    const diferenciaTiempo = hoy - fechaInstalacion;
    const diasTranscurridos = Math.floor(diferenciaTiempo / (1000 * 60 * 60 * 24));
    const diasRestantes = 10 - diasTranscurridos;

    // Si pasaron los 10 días y no ha pagado
    if (diasRestantes <= 0 && tenantConfig.planActivo !== 'pagado') {
      const btnCobrarRef = document.getElementById('btn-cobrar');
      if (btnCobrarRef) {
        btnCobrarRef.disabled = false; // Lo habilitamos para que funcione como enlace de renovación
        btnCobrarRef.textContent = 'RENUEVA TU SUSCRIPCIÓN AQUí 📱';
        btnCobrarRef.style.background = '#25D366'; // Color verde WhatsApp
        btnCobrarRef.style.color = '#fff';

        // Reemplazamos el evento de cobro por el envío a tu WhatsApp de soporte/ventas
        btnCobrarRef.onclick = () => {
          const numeroSoporte = '573000000000'; // <-- Reemplaza aquí con tu número de WhatsApp personal/comercial
          const nombreNegocio = (typeof configTicket !== 'undefined' && configTicket.nombre) ? configTicket.nombre : 'Mi Negocio';
          const textoWA = `Hola amigaso, mi período de prueba de 10 días en REDCOO para el negocio "${nombreNegocio}" ha finalizado y quiero realizar el pago de la suscripción mensual para continuar facturando. ¿Cómo procedemos?`;
          
          const urlWA = `https://wa.me/${numeroSoporte}?text=${encodeURIComponent(textoWA)}`;
          window.open(urlWA, '_blank');
        };
      }
    }
  }
  const gridProductos = document.getElementById('pos-productos-grid');
  const inputBuscar = document.getElementById('pos-buscar');
  const cartItemsList = document.getElementById('cart-items-list');
  const cartItemCount = document.getElementById('cart-item-count');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartIva = document.getElementById('cart-iva');
  const cartTotal = document.getElementById('cart-total');
  const labelIvaTxt = document.getElementById('label-iva-txt');
  const btnCobrar = document.getElementById('btn-cobrar');
  const btnNuevaVenta = document.getElementById('btn-nueva-venta');
  const btnConfig = document.getElementById('btn-config');

  if (labelIvaTxt) {
    labelIvaTxt.textContent = `Impuestos (IVA ${configTicket.ivaPorcentaje}%)`;
  }

  renderizarCatalogo(inventarioPOS);
  actualizarCarrito();

  // Enfocar automáticamente el buscador para el escáner al cargar
  if (inputBuscar) {
    inputBuscar.focus();
  }

  // Delegación de eventos en el carrito para los botones de cantidad (+ / -)
  if (cartItemsList) {
    cartItemsList.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-cant');
      if (!btn) return;

      const idx = parseInt(btn.getAttribute('data-idx'), 10);
      const delta = parseInt(btn.getAttribute('data-delta'), 10);
      
      if (isNaN(idx) || isNaN(delta) || !carrito[idx]) return;

      const prodInv = inventarioPOS.find(p => p.codigo === carrito[idx].codigo);
      const nuevoStockMax = prodInv ? prodInv.stock : 999;

      carrito[idx].cantidad += delta;
      if (carrito[idx].cantidad <= 0) {
        carrito.splice(idx, 1);
      } else if (carrito[idx].cantidad > nuevoStockMax) {
        alert("Supera el stock disponible.");
        carrito[idx].cantidad = nuevoStockMax;
      }
      actualizarCarrito();
    });
  }

  // Botón para configurar datos del ticket (Guardado seguro por Tenant)
  if (btnConfig) {
    btnConfig.addEventListener('click', () => {
      const nuevoNombre = prompt("Nombre del Negocio:", configTicket.nombre);
      if (nuevoNombre === null) return;
      
      const nuevoNit = prompt("NIT / RUT:", configTicket.nit);
      if (nuevoNit === null) return;

      const nuevaDir = prompt("Dirección:", configTicket.direccion);
      if (nuevaDir === null) return;

      const nuevoTel = prompt("Teléfono:", configTicket.telefono);
      if (nuevoTel === null) return;

      const rawIva = prompt("Porcentaje de IVA (ej. 19 o 0):", configTicket.ivaPorcentaje);
      if (rawIva === null) return;
      const nuevoIva = parseFloat(rawIva);

      configTicket = {
        nombre: (nuevoNombre.trim() || configTicket.nombre),
        nit: (nuevoNit.trim() || configTicket.nit),
        direccion: (nuevaDir.trim() || configTicket.direccion),
        telefono: (nuevoTel.trim() || configTicket.telefono),
        ivaPorcentaje: isNaN(nuevoIva) ? 0 : nuevoIva
      };

      TenantStorage.set('saas_config_ticket', [configTicket]);

      if (labelIvaTxt) {
        labelIvaTxt.textContent = `Impuestos (IVA ${configTicket.ivaPorcentaje}%)`;
      }
      actualizarCarrito();
      alert("¡Datos del ticket actualizados con éxito!");
    });
  }

  // Eventos de búsqueda y Lector de Código de Barras integrado
  if (inputBuscar) {
    inputBuscar.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        const codigoEscaneado = inputBuscar.value.trim();
        if (codigoEscaneado !== '') {
          processCodigoBarras(codigoEscaneado);
        }
      }
    });

    inputBuscar.addEventListener('input', (e) => {
      const texto = e.target.value.toLowerCase().trim();
      const filtrados = inventarioPOS.filter(p => 
        p.nombre.toLowerCase().includes(texto) || p.codigo.toLowerCase().includes(texto)
      );
      renderizarCatalogo(filtrados);
    });
  }

  // Botón Nueva Venta corregido y unificado
  if (btnNuevaVenta) {
    btnNuevaVenta.addEventListener('click', () => {
      if (carrito.length > 0) {
        if (!confirm("¿Deseas cancelar y limpiar la venta actual?")) {
          return;
        }
      }
      carrito = [];
      actualizarCarrito();
      
      if (inputBuscar) {
        inputBuscar.value = '';
        inputBuscar.focus();
        renderizarCatalogo(inventarioPOS);
      }
    });
  }

  // Mantener el foco en el input para que la pistola USB funcione en todo momento
  document.addEventListener('click', (e) => {
    if (!e.target.closest('button') && !e.target.closest('input') && inputBuscar) {
      inputBuscar.focus();
    }
  });

  // --- PROCESAR PAGO, IMPRESIÓN Y WHATSAPP UNIFICADOS ---
  if (btnCobrar) {
    btnCobrar.addEventListener('click', () => {
      const subtotalVal = carrito.reduce((acc, item) => acc + (item.precioVenta * item.cantidad), 0);
      const ivaVal = subtotalVal * (configTicket.ivaPorcentaje / 100);
      const totalPagar = subtotalVal + ivaVal;

      const rawPago = prompt(`Total a cobrar: $${totalPagar.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}\nIngresa el monto con el que paga el cliente:`);
      if (rawPago === null) return;

      const pago = parseFloat(rawPago);
      if (isNaN(pago) || pago < totalPagar) {
        alert("Monto insuficiente o inválido.");
        return;
      }

      const cambio = pago - totalPagar;
      alert(`¡Pago exitoso!\nCambio a devolver: $${cambio.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);

      const numFacturaStr = 'POS-' + Math.floor(1000 + Math.random() * 9000);
      const fechaActualStr = new Date().toLocaleString();

      document.getElementById('print-negocio').textContent = configTicket.nombre;
      document.getElementById('print-nit').textContent = `NIT: ${configTicket.nit}`;
      document.getElementById('print-dir').textContent = configTicket.direccion;
      document.getElementById('print-tel').textContent = `Tel: ${configTicket.telefono}`;
      document.getElementById('print-fecha').textContent = fechaActualStr;

      const printItemsBody = document.getElementById('print-items-body');
      printItemsBody.innerHTML = '';
      
      const fragmentoPrint = document.createDocumentFragment();
      carrito.forEach(item => {
        const tr = document.createElement('tr');
        const subtotalItem = item.precioVenta * item.cantidad;
        tr.innerHTML = `
          <td>${item.cantidad}x ${escaparHTML(item.nombre)}</td>
          <td>$${subtotalItem.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
        `;
        fragmentoPrint.appendChild(tr);
      });
      printItemsBody.appendChild(fragmentoPrint);

      const fmt = (val) => `$${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      document.getElementById('print-subtotal').textContent = fmt(subtotalVal);
      document.getElementById('print-label-iva').textContent = `IVA (${configTicket.ivaPorcentaje}%)`;
      document.getElementById('print-iva').textContent = fmt(ivaVal);
      document.getElementById('print-total').textContent = fmt(totalPagar);

      carrito.forEach(itemCart => {
        const prodInv = inventarioPOS.find(p => p.codigo === itemCart.codigo);
        if (prodInv) {
          prodInv.stock -= itemCart.cantidad;
        }
      });
      TenantStorage.set('saas_inventario', inventarioPOS);

      let contabilidad = TenantStorage.get('saas_contabilidad') || [];
      contabilidad.push({
        fecha: new Date().toISOString().split('T')[0],
        descripcion: `Venta POS - ${configTicket.nombre}`,
        tipo: 'ingreso',
        categoria: 'Ventas POS',
        monto: totalPagar
      });
      TenantStorage.set('saas_contabilidad', contabilidad);

      window.print();

      const telefonoInput = prompt("📱 Ingresa el número de WhatsApp del cliente para enviar el recibo digital (o déjalo en blanco para omitir):");
      if (telefonoInput && telefonoInput.trim() !== '') {
        const datosVentaReal = {
          nombreNegocio: configTicket.nombre,
          numFactura: numFacturaStr,
          fecha: fechaActualStr,
          items: carrito.map(i => ({
            nombre: i.nombre,
            cantidad: i.cantidad,
            totalItem: i.precioVenta * i.cantidad
          })),
          subtotal: subtotalVal,
          iva: ivaVal,
          total: totalPagar
        };
        enviarReciboWhatsApp(telefonoInput, datosVentaReal);
      }

      carrito = [];
      renderizarCatalogo(inventarioPOS);
      actualizarCarrito();
    });
  }

  // --- Funciones Auxiliares del POS ---

  function processCodigoBarras(codigo) {
    const productoEncontrado = inventarioPOS.find(p => 
      (p.codigo && p.codigo.toLowerCase() === codigo.toLowerCase()) ||
      p.nombre.toLowerCase().includes(codigo.toLowerCase())
    );

    if (productoEncontrado) {
      agregarAlCarrito(productoEncontrado);
      reproducirBipEscaner();
      if (inputBuscar) {
        inputBuscar.value = '';
        renderizarCatalogo(inventarioPOS);
      }
    } else {
      alert(`⚠️ Producto con código "${codigo}" no fue encontrado en el inventario.`);
      if (inputBuscar) inputBuscar.select();
    }
  }

  function reproducirBipEscaner() {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.08);
    } catch (e) {
      // Silenciar restricciones de audio del navegador
    }
  }

  function escaparHTML(str) {
    return String(str).replace(/[&<>"']/g, (m) => {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }

  function renderizarCatalogo(lista) {
    if (!gridProductos) return;
    gridProductos.innerHTML = '';

    if (lista.length === 0) {
      gridProductos.innerHTML = `<p style="color: #888; grid-column: 1/-1; text-align: center; padding: 20px;">No hay productos disponibles en el inventario.</p>`;
      return;
    }

    const fragmento = document.createDocumentFragment();

    lista.forEach((prod) => {
      const card = document.createElement('div');
      card.className = 'producto-card';
      card.innerHTML = `
        <div>
          <div class="prod-nombre">${escaparHTML(prod.nombre)}</div>
          <div class="prod-stock">Stock: ${prod.stock}</div>
        </div>
        <div class="prod-precio">$${Number(prod.precioVenta).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
      `;

      card.addEventListener('click', () => {
        agregarAlCarrito(prod);
      });

      fragmento.appendChild(card);
    });

    gridProductos.appendChild(fragmento);
  }

  function agregarAlCarrito(producto) {
    if (producto.stock <= 0) {
      alert("¡Producto agotado!");
      return;
    }

    const itemExistente = carrito.find(item => item.codigo === producto.codigo);
    
    if (itemExistente) {
      if (itemExistente.cantidad < producto.stock) {
        itemExistente.cantidad++;
      } else {
        alert("No hay más stock disponible para este producto.");
        return;
      }
    } else {
      carrito.push({
        codigo: producto.codigo,
        nombre: producto.nombre,
        precioVenta: Number(producto.precioVenta || producto.precio || 0),
        cantidad: 1
      });
    }

    actualizarCarrito();
  }

  function actualizarCarrito() {
    if (!cartItemsList) return;
    cartItemsList.innerHTML = '';

    if (carrito.length === 0) {
      cartItemsList.innerHTML = `<p class="cart-empty-msg">El carrito está vacío</p>`;
      if (cartItemCount) cartItemCount.textContent = `0 ítems`;
      if (cartSubtotal) cartSubtotal.textContent = `$0.00`;
      if (cartIva) cartIva.textContent = `$0.00`;
      if (cartTotal) cartTotal.textContent = `$0.00`;
      if (btnCobrar) btnCobrar.disabled = true;
      return;
    }

    let totalItems = 0;
    let subtotal = 0;
    const fragmentoCart = document.createDocumentFragment();

    carrito.forEach((item, index) => {
      totalItems += item.cantidad;
      const subtotalItem = item.precioVenta * item.cantidad;
      subtotal += subtotalItem;

      const itemDiv = document.createElement('div');
      itemDiv.className = 'cart-item';
      itemDiv.innerHTML = `
        <div class="cart-item-info">
          <span class="cart-item-name">${escaparHTML(item.nombre)}</span>
          <span class="cart-item-price">$${subtotalItem.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${item.cantidad} un.)</span>
        </div>
        <div class="cart-item-controls">
          <button class="btn-cant" data-idx="${index}" data-delta="-1">-</button>
          <span>${item.cantidad}</span>
          <button class="btn-cant" data-idx="${index}" data-delta="1">+</button>
        </div>
      `;
      fragmentoCart.appendChild(itemDiv);
    });

    cartItemsList.appendChild(fragmentoCart);

    const ivaVal = subtotal * (configTicket.ivaPorcentaje / 100);
    const totalVal = subtotal + ivaVal;
    const fmt = (val) => `$${val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    if (cartItemCount) cartItemCount.textContent = `${totalItems} ${totalItems === 1 ? 'ítem' : 'ítems'}`;
    if (cartSubtotal) cartSubtotal.textContent = fmt(subtotal);
    if (cartIva) cartIva.textContent = fmt(ivaVal);
    if (cartTotal) cartTotal.textContent = fmt(totalVal);
    if (btnCobrar) btnCobrar.disabled = false;
  }
});

// ==========================================================================
// REDCOO SaaS - Generación y Exportación de Reporte Diario a Excel / CSV
// =========================================================================

function exportarReporteDiarioExcel() {
  let ventas = TenantStorage.get('saas_contabilidad') || [];
  const fechaHoy = new Date().toISOString().split('T')[0];

  if (ventas.length === 0) {
    ventas = [
      { fecha: fechaHoy, tipo: 'ingreso', descripcion: 'Venta inicial POS', categoria: 'Ventas POS', monto: 18000 },
      { fecha: fechaHoy, tipo: 'gasto', descripcion: 'Compra de insumos', categoria: 'Proveedores', monto: 10000 },
      { fecha: fechaHoy, tipo: 'ingreso', descripcion: 'Venta POS - Productos variados', categoria: 'Ventas POS', monto: 78000 }
    ];
  }

  let contenidoCSV = "\uFEFF"; // BOM UTF-8 para tildes
  contenidoCSV += "Fecha,Tipo,Concepto / Descripcion,Categoria,Monto Total ($)\n";

  let totalIngresos = 0;
  let totalGastos = 0;

  ventas.forEach(m => {
    const montoVal = Number(m.monto || 0);
    const tipoLower = String(m.tipo || 'ingreso').toLowerCase();

    if (tipoLower === 'gasto' || tipoLower === 'egreso') {
      totalGastos += montoVal;
    } else {
      totalIngresos += montoVal;
    }

    const descLimpia = String(m.descripcion || '').replace(/"/g, '""');
    const catLimpia = String(m.categoria || '').replace(/"/g, '""');
    
    contenidoCSV += `"${m.fecha || fechaHoy}","${m.tipo || 'ingreso'}","${descLimpia}","${catLimpia}",${montoVal.toFixed(2)}\n`;
  });

  const balanceNeto = totalIngresos - totalGastos;

  contenidoCSV += `,,TOTAL INGRESOS,,${totalIngresos.toFixed(2)}\n`;
  contenidoCSV += `,,TOTAL GASTOS,,${totalGastos.toFixed(2)}\n`;
  contenidoCSV += `,,BALANCE NETO DIARIO,,${balanceNeto.toFixed(2)}\n`;

  const blob = new Blob([contenidoCSV], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  
  const nombreEmpresa = (typeof configTicket !== 'undefined' && configTicket.nombre) 
    ? configTicket.nombre.replace(/\s+/g, '_') 
    : 'REDCOO_POS';

  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `Reporte_Movimientos_${nombreEmpresa}_${fechaHoy}.csv`);
  document.body.appendChild(link);

  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

// ==========================================================================
// WHATSAPP RECIBO DIGITAL
// =========================================================================

function enviarReciboWhatsApp(telefonoCliente, datosVenta) {
  if (!telefonoCliente) return;

  let numeroLimpio = telefonoCliente.replace(/\D/g, '');
  if (numeroLimpio.length === 10) {
    numeroLimpio = '57' + numeroLimpio; // Prefijo Colombia por defecto
  }

  let lineas = [
    `*RECIBO DE VENTA*`,
    `${datosVenta.nombreNegocio || 'Mi Negocio'}`,
    `Factura: ${datosVenta.numFactura}`,
    `Fecha: ${datosVenta.fecha}`,
    ``,
    `*DETALLE:*`
  ];

  datosVenta.items.forEach(item => {
    lineas.push(`- ${item.cantidad}x ${item.nombre}: $${Number(item.totalItem).toLocaleString()}`);
  });

  lineas.push(``);
  lineas.push(`*TOTAL: $${Number(datosVenta.total).toLocaleString()}*`);
  lineas.push(`¡Gracias por tu compra!`);

  const mensajeFinal = lineas.join('\n');
  const urlWA = `https://wa.me/${numeroLimpio}?text=${encodeURIComponent(mensajeFinal)}`;
  
  const linkTemporal = document.createElement('a');
  linkTemporal.href = urlWA;
  linkTemporal.target = '_blank';
  linkTemporal.rel = 'noopener noreferrer';
  document.body.appendChild(linkTemporal);
  linkTemporal.click();
  document.body.removeChild(linkTemporal);
}