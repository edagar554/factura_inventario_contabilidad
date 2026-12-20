
// ==================================================
// ========== VARIABLES GLOBALES =====================
// ==================================================
let saldoInicial = 0;
let saldoCaja = 0;
let totalIngresos = 0;
let totalEgresos = 0;
let historialMovimientos = [];
let carritoCompra = [];
let cajaCerrada = false;
let graficaContabilidad = null;
let ultimoTicket = null;
let utilidadNeta = 0;

// Inventario de materiales
// Inventario de materiales ampliado (Contexto Colombiano)
let materiales = {
  "Cartón":          { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Archivo":         { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Plega":           { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Aluminio":        { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Chatarra":        { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Bronce":          { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Cobre Rojo":      { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Baldes o Timbos": { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Pasta Revuelta":  { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "PET":             { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Revistas":        { kilos: 0, totalInvertido: 0, costoPromedio: 0 }
};


// ===== FIN VARIABLES GLOBALES =====

// ==================================================
// ========== FUNCIONES DE STORAGE (MULTI-TENANT) ====
// ==================================================
// ==================================================
// ========== FUNCIÓN DE GUARDADO ÚNICA =============
// ==================================================
function guardarEnStorage() {
  localStorage.setItem("redcoo_saldoCaja", saldoCaja);
  localStorage.setItem("redcoo_saldoInicial", saldoInicial);
  localStorage.setItem("redcoo_totalIngresos", totalIngresos);
  localStorage.setItem("redcoo_totalEgresos", totalEgresos);
  localStorage.setItem("redcoo_materialesGuardados", JSON.stringify(materiales));
  localStorage.setItem("redcoo_historial", JSON.stringify(historialMovimientos));
  localStorage.setItem("redcoo_ultimoTicket", JSON.stringify(ultimoTicket));
  console.log("💾 Datos guardados correctamente en LocalStorage (REDCOO).");
}
// ===== FIN guardarEnStorage =====

// ==================================================
// ========== SELECTS Y EVENTOS ======================
// ==================================================
// ==================================================
// ========== CARGAR MATERIALES CORREGIDA ===========
// ==================================================
function cargarMateriales() {
  const selectCompra = document.getElementById("materialCompra");
  const selectVenta  = document.getElementById("materialVenta");
  
  if (!selectCompra || !selectVenta) {
    console.warn("⚠️ No se encontraron los selects de material en el HTML.");
    return;
  }

  // Limpiamos y dejamos la opción base
  selectCompra.innerHTML = '<option value="">Seleccione material</option>';
  selectVenta.innerHTML  = '<option value="">Seleccione material</option>';

  // Recorremos todas las llaves del objeto materiales (con los nuevos materiales colombianos)
  Object.keys(materiales).forEach(nombre => {
    const optionC = document.createElement("option");
    optionC.value = nombre;
    optionC.textContent = nombre;
    selectCompra.appendChild(optionC.cloneNode(true));

    const optionV = document.createElement("option");
    optionV.value = nombre;
    optionV.textContent = nombre;
    selectVenta.appendChild(optionV);
  });

  console.log("✅ Materiales cargados en los selects:", Object.keys(materiales).length);
}
function setupEventosSelects() {
  const selCompra = document.getElementById("materialCompra");
  const selVenta  = document.getElementById("materialVenta");

  if (selCompra) {
    selCompra.addEventListener("change", () => {
      document.getElementById("kilosCompra").value = "";
      document.getElementById("precioCompra").value = "";
    });
  }

  if (selVenta) {
    selVenta.addEventListener("change", () => {
      document.getElementById("kilosVenta").value = "";
      document.getElementById("precioVenta").value = "";
    });
  }
}
// ===== FIN setupEventosSelects =====

// ==================================================
// ========== APERTURA DE CAJA =======================
// ==================================================
function registrarSaldoInicial() {
  const input = document.getElementById("saldoInicialInput");
  if (!input) return;

  const valor = Number(input.value);
  if (isNaN(valor) || valor < 0) {
    alert("Ingresa un monto válido.");
    return;
  }

  saldoInicial = valor;
  saldoCaja = valor;
  cajaCerrada = false;

  guardarEnStorage();
  actualizarTodo();
  actualizarGraficaContabilidad();

  input.value = "";
  alert("Caja abierta con: $" + valor.toLocaleString());
}
// ===== FIN registrarSaldoInicial =====

// ==================================================
// ========== COMPRAS ================================
// ==================================================
function registrarCompra() {
  if (cajaCerrada) {
    alert("⚠️ Caja cerrada.");
    return;
  }

  const matName = document.getElementById("materialCompra").value;
  const kilos   = parseFloat(document.getElementById("kilosCompra").value);
  const precio  = parseFloat(document.getElementById("precioCompra").value);

  if (!matName || isNaN(kilos) || kilos <= 0 || isNaN(precio) || precio <= 0) {
    alert("❌ Debes ingresar material, kilos y precio válidos.");
    return;
  }

  const total = kilos * precio;

  carritoCompra.push({
    material: matName,
    kilos,
    precio,
    total
  });

  // Guardado seguro en LocalStorage para evitar el error de TenantStorage
    try {
      localStorage.setItem("redcoo_carritoTemporal", JSON.stringify(carritoCompra));
    } catch (e) {
      console.warn("Aviso al guardar carrito:", e);
    }

  actualizarVistaTemporal();

  document.getElementById("kilosCompra").value = "";
  document.getElementById("precioCompra").value = "";
  document.getElementById("materialCompra").value = "";

  console.log("Material agregado al recibo:", matName);
}

function finalizarCompraEfectiva() {
  if (carritoCompra.length === 0) {
    const rawBackup = (typeof storageGet === "function")
      ? storageGet("carritoTemporal")
      : localStorage.getItem("carritoTemporal");

    let backup = null;

    if (typeof rawBackup === "string") {
      try {
        backup = JSON.parse(rawBackup);
      } catch (e) {
        backup = null;
      }
    } else {
      backup = rawBackup;
    }

    carritoCompra = Array.isArray(backup) ? backup : [];
  }

  if (carritoCompra.length === 0) {
    alert("No hay materiales en el recibo. Por favor, registra al menos un material.");
    return;
  }

  const totalRecibo = carritoCompra.reduce((acc, item) => acc + Number(item.total || 0), 0);
  const metodoEl = document.getElementById("metodoPago");
  const metodo = metodoEl ? metodoEl.value : "EFECTIVO";
  const fechaActual = new Date().toLocaleString();

  if (metodo === "EFECTIVO" && totalRecibo > saldoCaja) {
    alert(`Saldo insuficiente en caja física ($${saldoCaja.toLocaleString()})`);
    return;
  }

  if (metodo === "EFECTIVO") {
    saldoCaja -= totalRecibo;
  }

  carritoCompra.forEach(item => {
    const kilos = Number(item.kilos || 0);
    const precio = Number(item.precio || 0);
    const total = Number(item.total || 0);

    if (!materiales[item.material]) {
      materiales[item.material] = {
        kilos: 0,
        totalInvertido: 0,
        costoPromedio: 0
      };
    }

    const mat = materiales[item.material];
    mat.kilos += kilos;
    mat.totalInvertido += total;
    mat.costoPromedio = mat.kilos > 0 ? mat.totalInvertido / mat.kilos : 0;

    totalEgresos += total;

    historialMovimientos.push({
      fecha: fechaActual,
      tipo: "COMPRA",
      metodo: metodo,
      material: item.material,
      kilos: kilos,
      precio: precio,
      total: total,
      caja: saldoCaja
    });
  });

  ultimoTicket = {
    fecha: fechaActual,
    tipo: `COMPRA (${metodo})`,
    items: carritoCompra.map(item => ({ ...item })),
    total: totalRecibo
  };
}


  carritoCompra = [];
 if (typeof storageRemove === "function") {
  storageRemove("carritoTemporal");
} else {
  localStorage.removeItem("carritoTemporal");
}


  if (document.getElementById("listaTemporalCompra")) {
    document.getElementById("listaTemporalCompra").innerHTML = "";
    document.getElementById("lblTotalTemporal").textContent = "0";
  }

  guardarEnStorage();
  actualizarTodo();

  if (typeof actualizarGraficaContabilidad === "function") {
    actualizarGraficaContabilidad();
  }

  const btn = document.getElementById("btnImprimirTicket");
  if (btn) btn.disabled = false;

  alert("✅ Compra registrada correctamente.");
}
// ===== FIN finalizarCompraEfectiva =====

// ==================================================
// ========== VENTAS =================================
// ==================================================
function registrarVenta() {
  if (cajaCerrada) {
    alert("⚠️ Caja cerrada.");
    return;
  }

  const matName = document.getElementById("materialVenta").value;
  const kilos  = parseFloat(document.getElementById("kilosVenta").value);
  const precio = parseFloat(document.getElementById("precioVenta").value);

  if (!matName || isNaN(kilos) || kilos <= 0 || isNaN(precio) || precio <= 0) {
    alert("Completa correctamente los datos de la venta.");
    return;
  }

  const mat = materiales[matName];
  if (!mat || kilos > mat.kilos) {
    alert(`Stock insuficiente. Disponible: ${mat ? mat.kilos : 0} kg`);
    return;
  }

  const fecha = new Date().toLocaleString();
  const totalVenta = kilos * precio;
  const costoVenta = kilos * mat.costoPromedio;
  const utilidadVenta = totalVenta - costoVenta;

  mat.kilos -= kilos;
  mat.totalInvertido -= costoVenta;
  actualizarCostoPromedio(mat);

  saldoCaja += totalVenta;
  totalIngresos += totalVenta;
  utilidadNeta += utilidadVenta;

  historialMovimientos.push({
    fecha,
    tipo: "VENTA",
    metodo: "EFECTIVO",
    material: matName,
    kilos,
    precio,
    total: totalVenta,
    utilidad: utilidadVenta,
    caja: saldoCaja
  });

  ultimoTicket = {
    fecha,
    tipo: "VENTA",
    items: [{ material: matName, kilos, total: totalVenta }],
    total: totalVenta
  };

  document.getElementById("btnImprimirTicket").disabled = false;
  document.getElementById("kilosVenta").value = "";
  document.getElementById("precioVenta").value = "";

  guardarEnStorage();
  actualizarTodo();
  actualizarGraficaContabilidad();

  alert("✅ Venta registrada correctamente.");
}
// ===== FIN registrarVenta =====

// ==================================================
// ========== UTILIDADES ==============================
// ==================================================
function actualizarCostoPromedio(mat) {
  if (mat.kilos > 0) {
    mat.costoPromedio = mat.totalInvertido / mat.kilos;
  } else {
    mat.costoPromedio = 0;
    mat.totalInvertido = 0;
  }
}

function actualizarTodo() {
  const lblSaldoInicial = document.getElementById("lblSaldoInicial");
  const lblCaja = document.getElementById("lblCaja");
  const lblCompras = document.getElementById("lblCompras");
  const lblVentas = document.getElementById("lblVentas");
  const lblUtilidad = document.getElementById("lblUtilidad");

  if (lblSaldoInicial) lblSaldoInicial.textContent = saldoInicial.toLocaleString();
  if (lblCaja) lblCaja.textContent = saldoCaja.toLocaleString();
  if (lblCompras) lblCompras.textContent = totalEgresos.toLocaleString();
  if (lblVentas) lblVentas.textContent = totalIngresos.toLocaleString();

  if (lblUtilidad) {
    const utilidad = totalIngresos - totalEgresos;
    lblUtilidad.textContent = utilidad.toLocaleString();
    if (utilidad < 0) {
      lblUtilidad.style.color = "#d35400";
    } else if (utilidad > 0) {
      lblUtilidad.style.color = "#27ae60";
    } else {
      lblUtilidad.style.color = "#2c3e50";
    }
  }

  actualizarInventario();
  actualizarHistorial?.();
}

function actualizarInventario() {
  const tabla = document.getElementById("tablaInventario");
  if (!tabla) return;

  tabla.innerHTML = "";
  for (const nombre in materiales) {
    const mat = materiales[nombre];
    tabla.innerHTML += `
      <tr>
        <td>${nombre}</td>
        <td>${mat.kilos.toFixed(2)} kg</td>
        <td>$${mat.costoPromedio.toFixed(2)}</td>
        <td>$${mat.totalInvertido.toLocaleString()}</td>
      </tr>`;
  }
}
// ===== FIN actualizarInventario====

// ==================================================
// ========== GRÁFICA ================================
// ==================================================
function actualizarGraficaContabilidad() {
  const canvas = document.getElementById("graficaContabilidad");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (graficaContabilidad) graficaContabilidad.destroy();

  graficaContabilidad = new Chart(ctx, {
    type: "bar", 
    data: {
      labels: ["Egresos (Compras)", "Ingresos (Ventas)"],
      datasets: [{
        label: "Movimiento del Día ($)",
        data: [totalEgresos, totalIngresos], 
        backgroundColor: [
          'rgba(255, 99, 132, 0.7)',
          'rgba(54, 162, 235, 0.7)'
        ],
        borderColor: [
          'rgb(255, 99, 132)',
          'rgb(54, 162, 235)'
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: { beginAtZero: true }
      },
      plugins: {
        title: {
          display: true,
          text: 'Flujo de Mercancía: Compras vs Ventas'
        }
      }
    }
  });
}

function actualizarVistaTemporal() {
  const tabla = document.getElementById("listaTemporalCompra");
  const lblTotal = document.getElementById("lblTotalTemporal");
  if (!tabla) return;

  tabla.innerHTML = "";
  let total = 0;

  carritoCompra.forEach(item => {
    total += item.total;
    tabla.innerHTML += `
      <tr>
        <td>${item.material}</td>
        <td>${item.kilos}</td>
        <td>$${item.total.toLocaleString()}</td>
      </tr>
    `;
  });

  if (lblTotal) lblTotal.textContent = total.toLocaleString();
}

function actualizarHistorial() {
  const tabla = document.getElementById("tablaMovimientos");
  if (!tabla) return;

  tabla.innerHTML = "";
  [...historialMovimientos].reverse().forEach(mov => {
    const iconoTipo = mov.tipo === "COMPRA" ? "🔴" : "🟢";
    tabla.innerHTML += `
      <tr>
        <td>${mov.fecha}</td>
        <td><strong>${iconoTipo} ${mov.tipo}</strong></td>
        <td>${mov.metodo || 'EFECTIVO'}</td> 
        <td>${mov.material}</td>
        <td>${mov.kilos.toFixed(2)} kg</td>
        <td>${typeof mov.precio === "number" ? "$" + mov.precio.toLocaleString() : mov.precio}</td>
        <td>$${mov.total.toLocaleString()}</td>
      </tr>
    `;
  });
}

// ==================================================
// ========== IMPRESIÓN Y EXCEL ======================
// ==================================================
function imprimirTicket() {
  if (!ultimoTicket) {
    alert("No hay ningún ticket reciente.");
    return;
  }

  const f = document.getElementById("t-fecha");
  const t = document.getElementById("t-tipo");
  const items = document.getElementById("t-items");
  const vTotal = document.getElementById("t-valor-total");

  if (f) f.textContent = ultimoTicket.fecha;
  if (t) t.textContent = ultimoTicket.tipo;
  if (vTotal) vTotal.textContent = `$${ultimoTicket.total.toLocaleString()}`;

  if (items) {
    items.innerHTML = "";
    ultimoTicket.items.forEach(item => {
      items.innerHTML += `
        <tr>
          <td>${item.material}</td>
          <td>${item.kilos}kg</td>
          <td>$${item.total.toLocaleString()}</td>
        </tr>`;
    });
  }

  const ventana = window.open('', '_blank', 'width=350,height=600');
  const contenidoPlantilla = document.getElementById("plantillaTicket").innerHTML;

  ventana.document.write(`
    <html>
      <head>
        <title>Ticket Reciclaje</title>
        <link rel="stylesheet" href="stilos.css">
        <style>
          body { font-family: 'Courier New', monospace; padding: 10px; background: #fff; }
          #plantillaTicket { display: block !important; }
          .ticket-table { width: 100%; border-collapse: collapse; }
          .ticket-table th, .ticket-table td { border-bottom: 1px dashed #000; padding: 5px 0; }
        </style>
      </head>
      <body onload="window.print(); window.close();">
        ${contenidoPlantilla}
      </body>
    </html>
  `);
  ventana.document.close();
}

function exportarExcel() {
  if (historialMovimientos.length === 0) {
      alert("No hay datos para exportar.");
      return;
  }

  const ws_movimientos = XLSX.utils.json_to_sheet(historialMovimientos);
  const dataInventario = Object.keys(materiales).map(nombre => ({
      Material: nombre,
      Kilos: materiales[nombre].kilos.toFixed(2),
      "Costo Promedio": materiales[nombre].costoPromedio.toFixed(2),
      "Total Invertido": materiales[nombre].totalInvertido
  }));
  const ws_inventario = XLSX.utils.json_to_sheet(dataInventario);

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws_movimientos, "Historial");
  XLSX.utils.book_append_sheet(wb, ws_inventario, "Inventario Actual");

  const nombreArchivo = `Reporte_Reciclaje_${new Date().toLocaleDateString().replace(/\//g, '-')}.xlsx`;
  XLSX.writeFile(wb, nombreArchivo);
}
  
function cerrarCaja() {
  if (cajaCerrada) {
    alert("⚠️ La caja ya está cerrada.");
    return;
  }

  if (typeof exportarExcel === "function") {
    exportarExcel();
  }

  const fecha = new Date().toLocaleString();
  const ganancia = totalIngresos - totalEgresos;

  historialMovimientos.push({
    fecha,
    tipo: "CIERRE CAJA",
    metodo: "---",
    material: "Cierre diario",
    kilos: 0,
    precio: 0,
    total: ganancia,
    caja: saldoCaja
  });

  totalIngresos = 0;
  totalEgresos = 0;
  historialMovimientos = [];
  cajaCerrada = true;

  guardarEnStorage();
  actualizarTodo();

  alert(
    `🔒 Caja cerrada correctamente\n\n` +
    `Saldo final en caja: $${saldoCaja.toLocaleString()}\n` +
    `Utilidad de este turno: $${ganancia.toLocaleString()}\n\n` +
    `✅ Los contadores se han reiniciado.`
  );
}
// ===== FIN cerrar caja =====

// ==================================================
// ========== INICIALIZACIÓN ==========================
// ==================================================
window.onload = function () {
  // 1. Cargar y pintar los 11 materiales colombianos de inmediato en los selects
  cargarMateriales();
  setupEventosSelects();

  // 2. Validar licencia
  const fv = localStorage.getItem("fechaVencimiento");
  if (fv) fechaVencimiento = new Date(fv);
  validarLicencia();

  // 3. Cargar datos desde LocalStorage de forma segura (sin errores de TenantStorage)
  try {
    const inv = localStorage.getItem("redcoo_materialesGuardados");
    if (inv) {
      const parsed = JSON.parse(inv);
      materiales = { ...materiales, ...parsed };
      cargarMateriales(); // Refrescamos selects
    }

    saldoInicial  = Number(localStorage.getItem("redcoo_saldoInicial")) || 0;
    saldoCaja     = Number(localStorage.getItem("redcoo_saldoCaja")) || saldoInicial;
    totalIngresos = Number(localStorage.getItem("redcoo_totalIngresos")) || 0;
    totalEgresos  = Number(localStorage.getItem("redcoo_totalEgresos")) || 0;

    const hist = localStorage.getItem("redcoo_historial");
    if (hist) historialMovimientos = JSON.parse(hist);

    const t = localStorage.getItem("redcoo_ultimoTicket");
    if (t) ultimoTicket = JSON.parse(t);
  } catch (error) {
    console.warn("⚠️ Aviso al cargar datos:", error);
  }

  // 4. Actualizar toda la interfaz y la gráfica
  actualizarTodo();
  actualizarGraficaContabilidad();

  const btnCerrar = document.getElementById("btnCerrarCaja");
  if (btnCerrar) {
    btnCerrar.addEventListener("click", cerrarCaja);
  }

  console.log("✅ Sistema REDCOO listo y funcionando al 100%.");
};
  

  cargarMateriales();
  setupEventosSelects();
  actualizarTodo();
  actualizarGraficaContabilidad();

  const btnCerrar = document.getElementById("btnCerrarCaja");
  if (btnCerrar) {
    btnCerrar.addEventListener("click", cerrarCaja);
  }

  console.log("✅ Sistema REDCOO (SaaS Tenant) listo.");
