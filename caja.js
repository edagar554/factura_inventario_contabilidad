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
let materiales = {
  "Cartón":   { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Archivo":  { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Plega":    { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Aluminio": { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Bronce":   { kilos: 0, totalInvertido: 0, costoPromedio: 0 },
  "Cobre":    { kilos: 0, totalInvertido: 0, costoPromedio: 0 }
};

// ==================================================
// ========== CONTROL DE LICENCIA ====================
// ==================================================
let licenciaActiva = true;
let fechaVencimiento = new Date("2030-02-01"); // ajustable

function validarLicencia() {
  const hoy = new Date();

  if (hoy > fechaVencimiento) {
    licenciaActiva = false;
    activarModoSoloLectura();
  } else {
    licenciaActiva = true;
  }
}

function activarModoSoloLectura() {
  alert("🔒 Licencia vencida. El sistema está en modo solo lectura.");

  document.querySelectorAll(".accion").forEach(btn => {
    btn.disabled = true;
  });
}

// ===== FIN VARIABLES GLOBALES =====



// ==================================================
// ========== FUNCIONES DE STORAGE ===================
// ==================================================
function guardarEnStorage() {
  localStorage.setItem("saldoCaja", saldoCaja);
  localStorage.setItem("saldoInicial", saldoInicial);
  localStorage.setItem("totalIngresos", totalIngresos);
  localStorage.setItem("totalEgresos", totalEgresos);
  localStorage.setItem("materialesGuardados", JSON.stringify(materiales));
  localStorage.setItem("historial", JSON.stringify(historialMovimientos));
  localStorage.setItem("ultimoTicket", JSON.stringify(ultimoTicket));
  console.log("💾 Datos guardados en LocalStorage.");
}
// ===== FIN guardarEnStorage =====



// ==================================================
// ========== SELECTS Y EVENTOS ======================
// ==================================================
function cargarMateriales() {
  const selectCompra = document.getElementById("materialCompra");
  const selectVenta  = document.getElementById("materialVenta");
  if (!selectCompra || !selectVenta) return;

  selectCompra.innerHTML = '<option value="">Seleccione material</option>';
  selectVenta.innerHTML  = '<option value="">Seleccione material</option>';

  Object.keys(materiales).forEach(nombre => {
    const optionC = document.createElement("option");
    optionC.value = nombre;
    optionC.textContent = nombre;
    selectCompra.appendChild(optionC);

    const optionV = document.createElement("option");
    optionV.value = nombre;
    optionV.textContent = nombre;
    selectVenta.appendChild(optionV);
  });
}
// ===== FIN cargarMateriales =====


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

  // Añadimos al carrito temporal
  carritoCompra.push({
    material: matName,
    kilos,
    precio,
    total
  });

  // Guardamos respaldo en LocalStorage
  localStorage.setItem("carritoTemporal", JSON.stringify(carritoCompra));

  // Refrescamos la tablita de "Recibo de Compra Actual"
  actualizarVistaTemporal();

  // Limpiamos los campos para el siguiente material
  document.getElementById("kilosCompra").value = "";
  document.getElementById("precioCompra").value = "";
  document.getElementById("materialCompra").value = ""; // También limpiamos el select

  // ✅ El alert debe ir DENTRO de la función
  console.log("Material agregado al recibo:", matName); 
  // Opcional: un aviso visual más sutil que un alert para no interrumpir el flujo
}
// ===== FIN registrarCompra =====



function finalizarCompraEfectiva() {
  // 0. Recuperar carrito si viene de localStorage
  if (carritoCompra.length === 0) {
    const backup = JSON.parse(localStorage.getItem("carritoTemporal")) || [];
    carritoCompra = backup;
  }

  if (carritoCompra.length === 0) {
    alert("No hay materiales en el recibo. Por favor, registra al menos un material.");
    return;
  }

  const totalRecibo = carritoCompra.reduce((acc, item) => acc + item.total, 0);
  const metodo = document.getElementById("metodoPago")
    ? document.getElementById("metodoPago").value
    : "EFECTIVO";
  const fechaActual = new Date().toLocaleString();

  // 1. Validación de caja
  if (metodo === "EFECTIVO" && totalRecibo > saldoCaja) {
    alert(`Saldo insuficiente en caja física ($${saldoCaja.toLocaleString()})`);
    return;
  }

  // 2. MOVIMIENTO DE CAJA (UNA SOLA VEZ POR RECIBO)
  if (metodo === "EFECTIVO") {
    saldoCaja -= totalRecibo;
  }

  // 3. REGISTRO DETALLADO POR MATERIAL (INVENTARIO + HISTORIAL)
  carritoCompra.forEach(item => {
    if (!materiales[item.material]) {
      materiales[item.material] = {
        kilos: 0,
        totalInvertido: 0,
        costoPromedio: 0
      };
    }

    const mat = materiales[item.material];
    mat.kilos += item.kilos;
    mat.totalInvertido += item.total;
    mat.costoPromedio = mat.totalInvertido / mat.kilos;

    totalEgresos += item.total;

    historialMovimientos.push({
      fecha: fechaActual,
      tipo: "COMPRA",
      metodo: metodo,
      material: item.material,
      kilos: item.kilos,
      precio: item.precio,
      total: item.total,
      caja: saldoCaja // caja FINAL después del recibo
    });
  });

  // 4. PREPARAR TICKET (UN SOLO TICKET)
  ultimoTicket = {
    fecha: fechaActual,
    tipo: `COMPRA (${metodo})`,
    items: [...carritoCompra],
    total: totalRecibo
  };

  // 5. LIMPIEZA FINAL
  carritoCompra = [];
  localStorage.removeItem("carritoTemporal");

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
// ==================================================
// ========== VENTAS =================================
// ==================================================
function registrarVenta() {
  if (cajaCerrada) {
    alert("⚠️ Caja cerrada.");
    return;
  }

  const matName = document.getElementById("materialVenta").value;
  const kilos   = parseFloat(document.getElementById("kilosVenta").value);
  const precio  = parseFloat(document.getElementById("precioVenta").value);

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

  // 1️⃣ INGRESO POR LA VENTA
  const totalVenta = kilos * precio;

  // 2️⃣ COSTO REAL DE LO VENDIDO
  const costoVenta = kilos * mat.costoPromedio;

  // 3️⃣ UTILIDAD REAL
  const utilidadVenta = totalVenta - costoVenta;

  // 4️⃣ ACTUALIZAR INVENTARIO
  mat.kilos -= kilos;
  mat.totalInvertido -= costoVenta;
  actualizarCostoPromedio(mat);

  // 5️⃣ ACTUALIZAR CAJA E INGRESOS
  saldoCaja += totalVenta;
  totalIngresos += totalVenta;

  // 6️⃣ ACUMULAR UTILIDAD NETA (una sola vez)
  utilidadNeta += utilidadVenta;

  // 7️⃣ REGISTRO EN HISTORIAL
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

  // 8️⃣ TICKET
  ultimoTicket = {
    fecha,
    tipo: "VENTA",
    items: [{ material: matName, kilos, total: totalVenta }],
    total: totalVenta
  };

  // 9️⃣ LIMPIEZA UI Y PERSISTENCIA
  const btnTicket = document.getElementById("btnImprimirTicket");
  if (btnTicket) btnTicket.disabled = false;

  document.getElementById("kilosVenta").value = "";
  document.getElementById("precioVenta").value = "";

  guardarEnStorage();
  actualizarTodo();
  if (typeof actualizarGraficaContabilidad === "function") {
    actualizarGraficaContabilidad();
  }

  alert("✅ Venta registrada correctamente.");
}
// ===== FIN registrarVenta =====


function cancelarCompraTemporal() {
  if (carritoCompra.length === 0) {
    const backup = JSON.parse(localStorage.getItem("carritoTemporal")) || [];
    carritoCompra = backup;
  }

  if (carritoCompra.length === 0) {
    alert("No hay ningún recibo temporal para cancelar.");
    return;
  }

  carritoCompra = [];
  localStorage.removeItem("carritoTemporal");
  actualizarVistaTemporal();
  console.log("🗑️ Recibo temporal cancelado.");
}
// ===== FIN cancelarCompraTemporal =====


  // 8️⃣ TICKET
  ultimoTicket = {
    fecha,
    tipo: "VENTA",
    items: [{ material: matName, kilos, total: totalVenta }],
    total: totalVenta
  };

  // 9️⃣ LIMPIEZA UI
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
// ===== FIN actualizarCostoPromedio =====



// ==================================================
// ========== INTERFAZ ================================
// ==================================================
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

    // Lógica de colores para que no te cause ruido visual
    if (utilidad < 0) {
      lblUtilidad.style.color = "#d35400"; // Un naranja fuerte (indica que el dinero está en material)
      lblUtilidad.title = "Dinero invertido en inventario";
    } else if (utilidad > 0) {
      lblUtilidad.style.color = "#27ae60"; // Verde (ganancia real)
    } else {
      lblUtilidad.style.color = "#2c3e50"; // Negro/Gris neutro
    }
  }

  actualizarInventario();
  actualizarHistorial?.();
}
// ===== FIN actualizarTodo =====


function actualizarInventario() {
  const tabla = document.getElementById("tablaInventario");
  if (!tabla) return;

  const fragmento = document.createDocumentFragment();

  Object.entries(materiales || {}).forEach(([nombre, rawMat]) => {
    const mat = rawMat || {};
    const kilos = Number(mat.kilos) || 0;
    const costoPromedio = Number(mat.costoPromedio) || 0;
    const totalInvertido = Number(mat.totalInvertido) || 0;

    const fila = document.createElement("tr");

    const tdNombre = document.createElement("td");
    tdNombre.textContent = nombre;

    const tdKilos = document.createElement("td");
    tdKilos.textContent = `${kilos.toFixed(2)} kg`;

    const tdCosto = document.createElement("td");
    tdCosto.textContent = `$${costoPromedio.toFixed(2)}`;

    const tdTotal = document.createElement("td");
    tdTotal.textContent = `$${totalInvertido.toLocaleString("es-CO")}`;

    fila.append(tdNombre, tdKilos, tdCosto, tdTotal);
    fragmento.appendChild(fila);
  });

  tabla.replaceChildren(fragmento);
}
// ===== FIN actualizarInventario====




/// ==================================================
// ========== GRÁFICA ================================
// ==================================================
function actualizarGraficaContabilidad() {
  const canvas = document.getElementById("graficaContabilidad");
  if (!canvas || typeof Chart === "undefined") return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  if (graficaContabilidad && typeof graficaContabilidad.destroy === "function") {
    graficaContabilidad.destroy();
  }

  const egresos = Number(totalEgresos) || 0;
  const ingresos = Number(totalIngresos) || 0;

  graficaContabilidad = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Egresos (Compras)", "Ingresos (Ventas)"],
      datasets: [{
        label: "Movimiento del Día ($)",
        data: [egresos, ingresos],
        backgroundColor: [
          "rgba(255, 99, 132, 0.7)",
          "rgba(54, 162, 235, 0.7)"
        ],
        borderColor: [
          "rgb(255, 99, 132)",
          "rgb(54, 162, 235)"
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: {
        y: {
          beginAtZero: true
        }
      },
      plugins: {
        title: {
          display: true,
          text: "Flujo de Mercancía: Compras vs Ventas"
        }
      }
    }
  });
}
// ===== FIN actualizarGraficaContabilidad =====

// ==================================================
// ========== RECIBO TEMPORAL =======================
// ==================================================
function actualizarVistaTemporal() {
  const tabla = document.getElementById("listaTemporalCompra");
  const lblTotal = document.getElementById("lblTotalTemporal");
  if (!tabla) return;

  const fragmento = document.createDocumentFragment();
  let total = 0;

  (carritoCompra || []).forEach(item => {
    const subtotal = Number(item?.total) || 0;
    const kilos = Number(item?.kilos) || 0;
    total += subtotal;

    const fila = document.createElement("tr");

    const tdMaterial = document.createElement("td");
    tdMaterial.textContent = item?.material || "";

    const tdKilos = document.createElement("td");
    tdKilos.textContent = `${kilos}`;

    const tdTotal = document.createElement("td");
    tdTotal.textContent = `$${subtotal.toLocaleString("es-CO")}`;

    fila.append(tdMaterial, tdKilos, tdTotal);
    fragmento.appendChild(fila);
  });

  tabla.replaceChildren(fragmento);

  if (lblTotal) {
    lblTotal.textContent = total.toLocaleString("es-CO");
  }

  console.log("🧾 Total recibo:", total);
}
// ===== FIN actualizarVistaTemporal =====




// ==================================================
// ========== HISTORIAL DE MOVIMIENTOS ================
// ==================================================
function actualizarHistorial() {
  const tabla = document.getElementById("tablaMovimientos");
  if (!tabla) return;

  const fragmento = document.createDocumentFragment();

  // Mostramos lo más reciente arriba para que no tengas que bajar toda la página
  [...(historialMovimientos || [])].reverse().forEach(mov => {
    const item = mov || {};
    const tipo = item.tipo || "";
    const iconoTipo = tipo === "COMPRA" ? "🔴" : tipo === "VENTA" ? "🟢" : "🔒";

    const kilos = Number(item.kilos) || 0;
    const total = Number(item.total) || 0;
    const precioTexto = typeof item.precio === "number"
      ? `$${item.precio.toLocaleString("es-CO")}`
      : (item.precio || "---");

    const fila = document.createElement("tr");

    const tdFecha = document.createElement("td");
    tdFecha.textContent = item.fecha || "";

    const tdTipo = document.createElement("td");
    const strongTipo = document.createElement("strong");
    strongTipo.textContent = `${iconoTipo} ${tipo}`;
    tdTipo.appendChild(strongTipo);

    const tdMetodo = document.createElement("td");
    tdMetodo.textContent = item.metodo || "EFECTIVO";

    const tdMaterial = document.createElement("td");
    tdMaterial.textContent = item.material || "";

    const tdKilos = document.createElement("td");
    tdKilos.textContent = `${kilos.toFixed(2)} kg`;

    const tdPrecio = document.createElement("td");
    tdPrecio.textContent = precioTexto;

    const tdTotal = document.createElement("td");
    tdTotal.textContent = `$${total.toLocaleString("es-CO")}`;

    fila.append(tdFecha, tdTipo, tdMetodo, tdMaterial, tdKilos, tdPrecio, tdTotal);
    fragmento.appendChild(fila);
  });

  tabla.replaceChildren(fragmento);
}
// ===== FIN actualizarHistorial =====


// ==================================================
// ========== FUNCIÓN DE IMPRESIÓN ===================
// ==================================================
function imprimirTicket() {
  if (!ultimoTicket) {
    alert("No hay ningún ticket reciente.");
    return;
  }

  const plantilla = document.getElementById("plantillaTicket");
  if (!plantilla) {
    alert("No se encontró la plantilla del ticket.");
    return;
  }

  // 1. RELLENAR LA PLANTILLA EN EL HTML
  const f = document.getElementById("t-fecha");
  const t = document.getElementById("t-tipo");
  const items = document.getElementById("t-items");
  const vTotal = document.getElementById("t-valor-total");

  const totalTicket = Number(ultimoTicket.total) || 0;

  if (f) f.textContent = ultimoTicket.fecha || "";
  if (t) t.textContent = ultimoTicket.tipo || "";
  if (vTotal) vTotal.textContent = `$${totalTicket.toLocaleString("es-CO")}`;

  if (items) {
    const fragmento = document.createDocumentFragment();
    (ultimoTicket.items || []).forEach(item => {
      const fila = document.createElement("tr");

      const tdMat = document.createElement("td");
      tdMat.textContent = item?.material || "";

      const tdKg = document.createElement("td");
      tdKg.textContent = `${Number(item?.kilos) || 0} kg`;

      const tdTot = document.createElement("td");
      tdTot.textContent = `$${(Number(item?.total) || 0).toLocaleString("es-CO")}`;

      fila.append(tdMat, tdKg, tdTot);
      fragmento.appendChild(fila);
    });
    items.replaceChildren(fragmento);
  }

  // 2. ABRIR VENTANA Y MANDAR A IMPRESORA
  const ventana = window.open("", "_blank", "width=350,height=600");
  if (!ventana) {
    alert("Permite las ventanas emergentes para imprimir el ticket.");
    return;
  }

  const contenidoPlantilla = plantilla.innerHTML;
  const baseHref = `${window.location.origin}/`;

  ventana.document.open();
  ventana.document.write(`
    <!DOCTYPE html>
    <html lang="es">
      <head>
        <meta charset="UTF-8">
        <base href="${baseHref}">
        <title>Ticket Reciclaje</title>
        <link rel="stylesheet" href="stilos.css">
        <style>
          body { font-family: 'Courier New', monospace; padding: 10px; background: #fff; }
          #plantillaTicket { display: block !important; }
          .ticket-table { width: 100%; border-collapse: collapse; }
          .ticket-table th, .ticket-table td { border-bottom: 1px dashed #000; padding: 5px 0; }
        </style>
      </head>
      <body>
        <div id="plantillaTicket">${contenidoPlantilla}</div>
      </body>
    </html>
  `);
  ventana.document.close();

  const lanzarImpresion = () => {
    ventana.focus();
    ventana.print();
    ventana.close();
  };

  ventana.addEventListener("load", () => setTimeout(lanzarImpresion, 150), { once: true });
  setTimeout(() => {
    if (!ventana.closed) lanzarImpresion();
  }, 1200);
}
// ===== FIN imprimir ticket =====

// ... (Funciones anteriores de impresión)


// ========== EXPORTACIÓN A EXCEL ====================
// ==================================================
// ==================================================
// ========== EXPORTACIÓN A EXCEL ====================
// ==================================================
function exportarExcel() {
  if (typeof XLSX === "undefined") {
    alert("No se cargó la librería de Excel (XLSX).");
    return;
  }

  const movimientos = Array.isArray(historialMovimientos) ? historialMovimientos : [];
  if (movimientos.length === 0) {
    alert("No hay datos para exportar.");
    return;
  }

  const dataMovimientos = movimientos.map(mov => ({
    Fecha: mov?.fecha || "",
    Tipo: mov?.tipo || "",
    Metodo: mov?.metodo || "EFECTIVO",
    Material: mov?.material || "",
    Kilos: Number(mov?.kilos) || 0,
    Precio: typeof mov?.precio === "number" ? mov.precio : (mov?.precio ?? ""),
    Total: Number(mov?.total) || 0,
    Utilidad: typeof mov?.utilidad === "number" ? mov.utilidad : "",
    Caja: Number(mov?.caja) || 0
  }));

  const ws_movimientos = XLSX.utils.json_to_sheet(dataMovimientos);

  const dataInventario = Object.entries(materiales || {}).map(([nombre, rawMat]) => {
    const mat = rawMat || {};
    return {
      Material: nombre,
      Kilos: Number((Number(mat.kilos) || 0).toFixed(2)),
      "Costo Promedio": Number((Number(mat.costoPromedio) || 0).toFixed(2)),
      "Total Invertido": Number(mat.totalInvertido) || 0
    };
  });

  const ws_inventario = XLSX.utils.json_to_sheet(dataInventario);

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws_movimientos, "Historial");
  XLSX.utils.book_append_sheet(wb, ws_inventario, "Inventario Actual");

  const fechaArchivo = new Date().toLocaleDateString("es-CO").replace(/[\/\\]/g, "-");
  const nombreArchivo = `Reporte_Reciclaje_${fechaArchivo}.xlsx`;
  XLSX.writeFile(wb, nombreArchivo);
}
// ===== FIN exportarExcel =====

// ==================================================
// ========== CIERRE DE CAJA =========================
// ==================================================
function cerrarCaja() {
  if (cajaCerrada) {
    alert("⚠️ La caja ya está cerrada.");
    return;
  }

  // 1. Exportación automática (incluye el historial actual antes de reiniciar)
  if (typeof exportarExcel === "function") {
    exportarExcel();
  }

  const fecha = new Date().toLocaleString("es-CO");
  const ingresos = Number(totalIngresos) || 0;
  const egresos = Number(totalEgresos) || 0;
  const ganancia = ingresos - egresos;

  // 2. Registramos el cierre en el historial antes de limpiar
  const registroCierre = {
    fecha,
    tipo: "CIERRE CAJA",
    metodo: "---",
    material: "Cierre diario",
    kilos: 0,
    precio: 0,
    total: ganancia,
    caja: Number(saldoCaja) || 0
  };

  historialMovimientos.push(registroCierre);

  // Respaldo opcional de cierres para no perder el histórico al limpiar el turno
  const cierresPrevios = JSON.parse(localStorage.getItem("historialCierres") || "[]");
  cierresPrevios.push(registroCierre);
  localStorage.setItem("historialCierres", JSON.stringify(cierresPrevios));

  // 3. Reinicio de contadores diarios para el nuevo turno
  totalIngresos = 0;
  totalEgresos = 0;
  utilidadNeta = 0;
  historialMovimientos = [];
  cajaCerrada = true;

  localStorage.setItem("cajaCerrada", "true");
  localStorage.setItem("utilidadNeta", "0");

  // 4. Guardar cambios y refrescar pantalla
  guardarEnStorage();
  actualizarTodo();
  if (typeof actualizarGraficaContabilidad === "function") {
    actualizarGraficaContabilidad();
  }

  alert(
    `🔒 Caja cerrada correctamente\n\n` +
    `Saldo final en caja: $${(Number(saldoCaja) || 0).toLocaleString("es-CO")}\n` +
    `Utilidad de este turno: $${ganancia.toLocaleString("es-CO")}\n\n` +
    `✅ Los contadores se han reiniciado.`
  );
}



    // 3. REINICIO DE CONTADORES DIARIOS
  // Esto hace que Ventas, Compras y Utilidad queden en 0 en el panel
  totalIngresos = 0;
  totalEgresos = 0;
  utilidadNeta = 0;
  historialMovimientos = []; // Limpiamos la tabla visual para el nuevo turno
  cajaCerrada = true;

  localStorage.setItem("cajaCerrada", "true");
  localStorage.setItem("utilidadNeta", "0");

  // 4. Guardar cambios y refrescar pantalla
  guardarEnStorage();
  actualizarTodo();
  if (typeof actualizarGraficaContabilidad === "function") {
    actualizarGraficaContabilidad();
  }

  alert(
    `🔒 Caja cerrada correctamente\n\n` +
    `Saldo final en caja: $${(Number(saldoCaja) || 0).toLocaleString("es-CO")}\n` +
    `Utilidad de este turno: $${(Number(ganancia) || 0).toLocaleString("es-CO")}\n\n` +
    `✅ Los contadores se han reiniciado.`
  );
}
// ===== FIN cerrar caja =====



// ==================================================
// ========== INICIALIZACIÓN ==========================
// ==================================================
function parseJSONSeguro(clave, valorPorDefecto) {
  const raw = localStorage.getItem(clave);
  if (!raw) return valorPorDefecto;
  try {
    return JSON.parse(raw);
  } catch {
    return valorPorDefecto;
  }
}

function cargarEstadoDesdeStorage() {
  const invGuardado = parseJSONSeguro("materialesGuardados", null);
  if (invGuardado && typeof invGuardado === "object") {
    materiales = { ...materiales, ...invGuardado };
  }

  saldoInicial  = Number(localStorage.getItem("saldoInicial")) || 0;
  saldoCaja     = Number(localStorage.getItem("saldoCaja")) || saldoInicial;
  totalIngresos = Number(localStorage.getItem("totalIngresos")) || 0;
  totalEgresos  = Number(localStorage.getItem("totalEgresos")) || 0;
  utilidadNeta  = Number(localStorage.getItem("utilidadNeta")) || 0;
  cajaCerrada   = localStorage.getItem("cajaCerrada") === "true";

  const hist = parseJSONSeguro("historial", null);
  if (Array.isArray(hist)) historialMovimientos = hist;

  const ticket = parseJSONSeguro("ultimoTicket", null);
  if (ticket && typeof ticket === "object") ultimoTicket = ticket;

  const carrito = parseJSONSeguro("carritoTemporal", null);
  if (Array.isArray(carrito)) carritoCompra = carrito;
}

window.onload = function () {
  // === CARGA Y VALIDACIÓN DE LICENCIA ===
  const fv = localStorage.getItem("fechaVencimiento");
  if (fv) fechaVencimiento = new Date(fv);
  validarLicencia();

  // === CARGA DE DATOS ===
  cargarEstadoDesdeStorage();

  // === INICIALIZACIÓN ===
  cargarMateriales();
  setupEventosSelects();
  actualizarTodo();
  actualizarVistaTemporal?.();
  actualizarGraficaContabilidad?.();

  // === EVENTO BOTÓN CERRAR CAJA ===
  const btnCerrar = document.getElementById("btnCerrarCaja");
  if (btnCerrar) {
    btnCerrar.addEventListener("click", cerrarCaja);
  }

  // === SINCRONIZACIÓN ENTRE PESTAÑAS ===
  window.addEventListener("storage", (e) => {
    const clavesRelevantes = [
      "saldoCaja",
      "saldoInicial",
      "totalIngresos",
      "totalEgresos",
      "utilidadNeta",
      "cajaCerrada",
      "materialesGuardados",
      "historial",
      "ultimoTicket",
      "carritoTemporal"
    ];

    if (!clavesRelevantes.includes(e.key)) return;

    cargarEstadoDesdeStorage();
    actualizarTodo();
    actualizarVistaTemporal?.();
    actualizarGraficaContabilidad?.();
  });

  console.log("✅ Sistema listo.");
};


