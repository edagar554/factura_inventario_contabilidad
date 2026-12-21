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

  const valorPrevioCompra = selectCompra.value;
  const valorPrevioVenta  = selectVenta.value;

  const nombres = Object.keys(materiales || {});

  const construirOpciones = (valorPrevio) => {
    const frag = document.createDocumentFragment();

    const optDefault = document.createElement("option");
    optDefault.value = "";
    optDefault.textContent = "Seleccione material";
    frag.appendChild(optDefault);

    nombres.forEach((nombre) => {
      const opt = document.createElement("option");
      opt.value = nombre;
      opt.textContent = nombre;
      frag.appendChild(opt);
    });

    return { frag, restaurar: nombres.includes(valorPrevio) ? valorPrevio : "" };
  };

  const compra = construirOpciones(valorPrevioCompra);
  selectCompra.replaceChildren(compra.frag);
  selectCompra.value = compra.restaurar;

  const venta = construirOpciones(valorPrevioVenta);
  selectVenta.replaceChildren(venta.frag);
  selectVenta.value = venta.restaurar;
}
// ===== FIN cargarMateriales =====



function setupEventosSelects() {
  const selCompra = document.getElementById("materialCompra");
  const selVenta  = document.getElementById("materialVenta");

  if (selCompra && !selCompra.dataset.boundChange) {
    selCompra.dataset.boundChange = "true";
    selCompra.addEventListener("change", () => {
      const kilos = document.getElementById("kilosCompra");
      const precio = document.getElementById("precioCompra");
      if (kilos) kilos.value = "";
      if (precio) precio.value = "";
    });
  }

  if (selVenta && !selVenta.dataset.boundChange) {
    selVenta.dataset.boundChange = "true";
    selVenta.addEventListener("change", () => {
      const kilos = document.getElementById("kilosVenta");
      const precio = document.getElementById("precioVenta");
      if (kilos) kilos.value = "";
      if (precio) precio.value = "";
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

  const raw = input.value.trim();
  const valor = Number(raw);
  if (raw === "" || !Number.isFinite(valor) || valor < 0) {
    alert("Ingresa un monto válido.");
    return;
  }

  saldoInicial = valor;
  saldoCaja = valor;
  cajaCerrada = false;

  localStorage.setItem("cajaCerrada", "false");

  guardarEnStorage();
  actualizarTodo();
  if (typeof actualizarGraficaContabilidad === "function") {
    actualizarGraficaContabilidad();
  }

  input.value = "";
  alert(`Caja abierta con: $${valor.toLocaleString("es-CO")}`);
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

  const selMat = document.getElementById("materialCompra");
  const inpKg  = document.getElementById("kilosCompra");
  const inpPre = document.getElementById("precioCompra");
  if (!selMat || !inpKg || !inpPre) return;

  const matName = selMat.value;
  const kilos   = Number(inpKg.value);
  const precio  = Number(inpPre.value);

  if (!matName || !Number.isFinite(kilos) || kilos <= 0 || !Number.isFinite(precio) || precio <= 0) {
    alert("❌ Debes ingresar material, kilos y precio válidos.");
    return;
  }

  if (!Array.isArray(carritoCompra) || carritoCompra.length === 0) {
    try {
      const backup = JSON.parse(localStorage.getItem("carritoTemporal") || "[]");
      carritoCompra = Array.isArray(backup) ? backup : [];
    } catch {
      carritoCompra = [];
    }
  }

  const total = kilos * precio;

  carritoCompra.push({
    material: matName,
    kilos,
    precio,
    total
  });

  localStorage.setItem("carritoTemporal", JSON.stringify(carritoCompra));

  if (typeof actualizarVistaTemporal === "function") {
    actualizarVistaTemporal();
  }

  inpKg.value = "";
  inpPre.value = "";
  selMat.value = "";

  console.log("Material agregado al recibo:", matName);
}
// ===== FIN registrarCompra =====




function finalizarCompraEfectiva() {
  if (typeof cajaCerrada !== "undefined" && cajaCerrada) {
    alert("⚠️ Caja cerrada.");
    return;
  }

  // 0. Recuperar carrito si viene de localStorage
  if (!Array.isArray(carritoCompra) || carritoCompra.length === 0) {
    try {
      const backup = JSON.parse(localStorage.getItem("carritoTemporal") || "[]");
      carritoCompra = Array.isArray(backup) ? backup : [];
    } catch {
      carritoCompra = [];
    }
  }

  if (carritoCompra.length === 0) {
    alert("No hay materiales en el recibo. Por favor, registra al menos un material.");
    return;
  }

  const totalRecibo = carritoCompra.reduce((acc, item) => acc + (Number(item?.total) || 0), 0);
  const selectMetodo = document.getElementById("metodoPago");
  const metodo = selectMetodo ? selectMetodo.value : "EFECTIVO";
  const fechaActual = new Date().toLocaleString("es-CO");

  // 1. Validación de caja
  const saldoActual = Number(saldoCaja) || 0;
  if (metodo === "EFECTIVO" && totalRecibo > saldoActual) {
    alert(`Saldo insuficiente en caja física ($${saldoActual.toLocaleString("es-CO")})`);
    return;
  }

  // 2. MOVIMIENTO DE CAJA (UNA SOLA VEZ POR RECIBO)
  if (metodo === "EFECTIVO") {
    saldoCaja = saldoActual - totalRecibo;
  } else {
    saldoCaja = saldoActual;
  }

  // 3. REGISTRO DETALLADO POR MATERIAL (INVENTARIO + HISTORIAL)
  if (!materiales || typeof materiales !== "object") {
    materiales = {};
  }
  if (!Array.isArray(historialMovimientos)) {
    historialMovimientos = [];
  }

  carritoCompra.forEach(rawItem => {
    const item = rawItem || {};
    const nombreMat = item.material || "SIN MATERIAL";
    const kilos = Number(item.kilos) || 0;
    const precio = Number(item.precio) || 0;
    const total = Number(item.total) || (kilos * precio);

    if (!materiales[nombreMat]) {
      materiales[nombreMat] = {
        kilos: 0,
        totalInvertido: 0,
        costoPromedio: 0
      };
    }

    const mat = materiales[nombreMat];
    mat.kilos = (Number(mat.kilos) || 0) + kilos;
    mat.totalInvertido = (Number(mat.totalInvertido) || 0) + total;
    mat.costoPromedio = mat.kilos > 0 ? mat.totalInvertido / mat.kilos : 0;

    totalEgresos = (Number(totalEgresos) || 0) + total;

    historialMovimientos.push({
      fecha: fechaActual,
      tipo: "COMPRA",
      metodo,
      material: nombreMat,
      kilos,
      precio,
      total,
      caja: saldoCaja // caja FINAL después del recibo
    });
  });
}

    // 4. PREPARAR TICKET (UN SOLO TICKET)
  ultimoTicket = {
    fecha: fechaActual,
    tipo: `COMPRA (${metodo})`,
    items: carritoCompra.map(item => ({
      material: item?.material || "",
      kilos: Number(item?.kilos) || 0,
      precio: Number(item?.precio) || 0,
      total: Number(item?.total) || 0
    })),
    total: Number(totalRecibo) || 0
  };

  // 5. LIMPIEZA FINAL
  carritoCompra = [];
  localStorage.removeItem("carritoTemporal");

  if (typeof actualizarVistaTemporal === "function") {
    actualizarVistaTemporal();
  } else {
    const tablaTemp = document.getElementById("listaTemporalCompra");
    const lblTemp = document.getElementById("lblTotalTemporal");
    if (tablaTemp) tablaTemp.replaceChildren();
    if (lblTemp) lblTemp.textContent = "0";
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
  if (typeof cajaCerrada !== "undefined" && cajaCerrada) {
    alert("⚠️ Caja cerrada.");
    return;
  }

  const selMat = document.getElementById("materialVenta");
  const inpKg  = document.getElementById("kilosVenta");
  const inpPre = document.getElementById("precioVenta");
  if (!selMat || !inpKg || !inpPre) return;

  const matName = selMat.value;
  const kilos   = Number(inpKg.value);
  const precio  = Number(inpPre.value);

  if (!matName || !Number.isFinite(kilos) || kilos <= 0 || !Number.isFinite(precio) || precio <= 0) {
    alert("Completa correctamente los datos de la venta.");
    return;
  }

  const mat = materiales?.[matName];
  const disponible = Number(mat?.kilos) || 0;
  if (!mat || kilos > disponible) {
    alert(`Stock insuficiente. Disponible: ${disponible.toLocaleString("es-CO")} kg`);
    return;
  }

  const fecha = new Date().toLocaleString("es-CO");

    // 1️⃣ INGRESO POR LA VENTA
  const totalVenta = kilos * precio;

  // 2️⃣ COSTO REAL DE LO VENDIDO
  const costoPromedioActual = Number(mat.costoPromedio) || 0;
  const costoVenta = kilos * costoPromedioActual;

  // 3️⃣ UTILIDAD REAL
  const utilidadVenta = totalVenta - costoVenta;

  // 4️⃣ ACTUALIZAR INVENTARIO
  const kilosRestantes = (Number(mat.kilos) || 0) - kilos;
  mat.kilos = Math.abs(kilosRestantes) < 1e-9 ? 0 : kilosRestantes;

  if (mat.kilos === 0) {
    mat.totalInvertido = 0;
    mat.costoPromedio = 0;
  } else {
    const invertidoRestante = (Number(mat.totalInvertido) || 0) - costoVenta;
    mat.totalInvertido = Math.max(0, invertidoRestante);
    if (typeof actualizarCostoPromedio === "function") {
      actualizarCostoPromedio(mat);
    } else {
      mat.costoPromedio = mat.totalInvertido / mat.kilos;
    }
  }

  // 5️⃣ ACTUALIZAR CAJA E INGRESOS
  saldoCaja = (Number(saldoCaja) || 0) + totalVenta;
  totalIngresos = (Number(totalIngresos) || 0) + totalVenta;

  // 6️⃣ ACUMULAR UTILIDAD NETA (una sola vez)
  utilidadNeta = (Number(utilidadNeta) || 0) + utilidadVenta;

  // 7️⃣ REGISTRO EN HISTORIAL
  if (!Array.isArray(historialMovimientos)) {
    historialMovimientos = [];
  }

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
    items: [{ material: matName, kilos, precio, total: totalVenta }],
    total: totalVenta
  };

  
  // 9️⃣ LIMPIEZA UI Y PERSISTENCIA
  const btnTicket = document.getElementById("btnImprimirTicket");
  if (btnTicket) btnTicket.disabled = false;

  const inpKgVenta  = document.getElementById("kilosVenta");
  const inpPreVenta = document.getElementById("precioVenta");
  const selMatVenta = document.getElementById("materialVenta");
  if (inpKgVenta) inpKgVenta.value = "";
  if (inpPreVenta) inpPreVenta.value = "";
  if (selMatVenta) selMatVenta.value = "";

  guardarEnStorage();
  actualizarTodo();
  if (typeof actualizarGraficaContabilidad === "function") {
    actualizarGraficaContabilidad();
  }

  alert("✅ Venta registrada correctamente.");
}
// ===== FIN registrarVenta =====


function cancelarCompraTemporal() {
  if (!Array.isArray(carritoCompra) || carritoCompra.length === 0) {
    try {
      const backup = JSON.parse(localStorage.getItem("carritoTemporal") || "[]");
      carritoCompra = Array.isArray(backup) ? backup : [];
    } catch {
      carritoCompra = [];
    }
  }

  if (carritoCompra.length === 0) {
    alert("No hay ningún recibo temporal para cancelar.");
    return;
  }

  carritoCompra = [];
  localStorage.removeItem("carritoTemporal");

  if (typeof actualizarVistaTemporal === "function") {
    actualizarVistaTemporal();
  }

  const btnTicket = document.getElementById("btnImprimirTicket");
  if (btnTicket && !ultimoTicket) {
    btnTicket.disabled = true;
  }

  console.log("🗑️ Recibo temporal cancelado.");
}
// ===== FIN cancelarCompraTemporal =====

    // 8️⃣ TICKET
  ultimoTicket = {
    fecha,
    tipo: "VENTA",
    items: [{ material: matName, kilos, precio, total: totalVenta }],
    total: totalVenta
  };

  // 9️⃣ LIMPIEZA UI
  const btnTicket = document.getElementById("btnImprimirTicket");
  if (btnTicket) btnTicket.disabled = false;

  const inpKgVenta  = document.getElementById("kilosVenta");
  const inpPreVenta = document.getElementById("precioVenta");
  const selMatVenta = document.getElementById("materialVenta");
  if (inpKgVenta) inpKgVenta.value = "";
  if (inpPreVenta) inpPreVenta.value = "";
  if (selMatVenta) selMatVenta.value = "";

  guardarEnStorage();
  actualizarTodo();
  if (typeof actualizarGraficaContabilidad === "function") {
    actualizarGraficaContabilidad();
  }

  alert("✅ Venta registrada correctamente.");
}
// ===== FIN registrarVenta =====



// ==================================================
// ========== UTILIDADES ==============================
// ==================================================
function actualizarCostoPromedio(mat) {
  if (!mat || typeof mat !== "object") return;

  const kilos = Number(mat.kilos);
  const invertido = Number(mat.totalInvertido);

  if (Number.isFinite(kilos) && kilos > 0 && Number.isFinite(invertido)) {
    mat.kilos = kilos;
    mat.totalInvertido = Math.max(0, invertido);
    mat.costoPromedio = mat.totalInvertido / mat.kilos;
  } else {
    mat.kilos = 0;
    mat.totalInvertido = 0;
    mat.costoPromedio = 0;
  }
}
// ===== FIN actualizarCostoPromedio =====



// ==================================================
// ========== INTERFAZ ================================
// ==================================================
function actualizarTodo() {
  const lblSaldoInicial = document.getElementById("lblSaldoInicial");
  const lblCaja         = document.getElementById("lblCaja");
  const lblCompras      = document.getElementById("lblCompras");
  const lblVentas       = document.getElementById("lblVentas");
  const lblUtilidad     = document.getElementById("lblUtilidad");

  const inicial  = Number(saldoInicial) || 0;
  const caja     = Number(saldoCaja) || 0;
  const compras  = Number(totalEgresos) || 0;
  const ventas   = Number(totalIngresos) || 0;
  const utilidad = typeof utilidadNeta === "number" && Number.isFinite(utilidadNeta)
    ? utilidadNeta
    : (ventas - compras);

  if (lblSaldoInicial) lblSaldoInicial.textContent = inicial.toLocaleString("es-CO");
  if (lblCaja)         lblCaja.textContent         = caja.toLocaleString("es-CO");
  if (lblCompras)      lblCompras.textContent      = compras.toLocaleString("es-CO");
  if (lblVentas)       lblVentas.textContent       = ventas.toLocaleString("es-CO");

  if (lblUtilidad) {
    lblUtilidad.textContent = utilidad.toLocaleString("es-CO");

    if (utilidad < 0) {
      lblUtilidad.style.color = "#d35400";
      lblUtilidad.title = "Dinero invertido en inventario o margen negativo";
    } else if (utilidad > 0) {
      lblUtilidad.style.color = "#27ae60";
      lblUtilidad.title = "Utilidad neta acumulada";
    } else {
      lblUtilidad.style.color = "#2c3e50";
      lblUtilidad.title = "Punto de equilibrio";
    }
  }

  if (typeof actualizarInventario === "function") actualizarInventario();
  if (typeof actualizarHistorial === "function") actualizarHistorial();
}


    if (typeof actualizarInventario === "function") {
    actualizarInventario();
  }
  if (typeof actualizarHistorial === "function") {
    actualizarHistorial();
  }
}
// ===== FIN actualizarTodo =====


function actualizarInventario() {
  const tabla = document.getElementById("tablaInventario");
  if (!tabla) return;

  const fragmento = document.createDocumentFragment();
  const entradas = materiales && typeof materiales === "object"
    ? Object.entries(materiales)
    : [];

  entradas.forEach(([nombre, rawMat]) => {
    const mat = rawMat || {};
    const kilos = Number(mat.kilos) || 0;
    const costoPromedio = Number(mat.costoPromedio) || 0;
    const totalInvertido = Number(mat.totalInvertido) || 0;

    const fila = document.createElement("tr");

    const tdNombre = document.createElement("td");
    tdNombre.textContent = String(nombre);

    const tdKilos = document.createElement("td");
    tdKilos.textContent = `${kilos.toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg`;

    const tdCosto = document.createElement("td");
    tdCosto.textContent = `$${costoPromedio.toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    const tdTotal = document.createElement("td");
    tdTotal.textContent = `$${totalInvertido.toLocaleString("es-CO", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;

    fila.append(tdNombre, tdKilos, tdCosto, tdTotal);
    fragmento.appendChild(fila);
  });

  tabla.replaceChildren(fragmento);
}
// ===== FIN actualizarInventario =====


// ==================================================
// ========== GRÁFICA ================================
// ==================================================
function actualizarGraficaContabilidad() {
  const canvas = document.getElementById("graficaContabilidad");
  if (!canvas || typeof Chart === "undefined") return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  if (typeof graficaContabilidad !== "undefined" && graficaContabilidad && typeof graficaContabilidad.destroy === "function") {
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
          beginAtZero: true,
          ticks: {
            callback: (value) => `$${Number(value).toLocaleString("es-CO")}`
          }
        }
      },
      plugins: {
        title: {
          display: true,
          text: "Flujo de Mercancía: Compras vs Ventas"
        },
        tooltip: {
          callbacks: {
            label: (context) => {
              const val = Number(context.parsed?.y) || 0;
              return `${context.dataset.label}: $${val.toLocaleString("es-CO")}`;
            }
          }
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

  (Array.isArray(carritoCompra) ? carritoCompra : []).forEach(item => {
    const subtotal = Number(item?.total) || 0;
    const kilos = Number(item?.kilos) || 0;
    total += subtotal;

    const fila = document.createElement("tr");

    const tdMaterial = document.createElement("td");
    tdMaterial.textContent = String(item?.material || "");

    const tdKilos = document.createElement("td");
    tdKilos.textContent = `${kilos.toLocaleString("es-CO", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} kg`;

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
  const lista = Array.isArray(historialMovimientos) ? historialMovimientos : [];

  // Mostramos lo más reciente arriba para que no tengas que bajar toda la página
  [...lista].reverse().forEach(mov => {
    const item = mov || {};
    const tipo = String(item.tipo || "");
    const iconoTipo = tipo === "COMPRA" ? "🔴" : tipo === "VENTA" ? "🟢" : "🔒";

    const kilos = Number(item.kilos) || 0;
    const total = Number(item.total) || 0;

    const precioNum = Number(item.precio);
    const tienePrecioNum = item.precio !== "" && item.precio !== null && item.precio !== undefined && Number.isFinite(precioNum);
    const precioTexto = tienePrecioNum
      ? `$${precioNum.toLocaleString("es-CO")}`
      : (item.precio ? String(item.precio) : "---");

    const fila = document.createElement("tr");

    const tdFecha = document.createElement("td");
    tdFecha.textContent = String(item.fecha || "");

    const tdTipo = document.createElement("td");
    const strongTipo = document.createElement("strong");
    strongTipo.textContent = `${iconoTipo} ${tipo}`;
    tdTipo.appendChild(strongTipo);

    const tdMetodo = document.createElement("td");
    tdMetodo.textContent = String(item.metodo || "EFECTIVO");

    const tdMaterial = document.createElement("td");
    tdMaterial.textContent = String(item.material || "");

    const tdKilos = document.createElement("td");
    tdKilos.textContent = `${kilos.toLocaleString("es-CO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} kg`;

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



/// ==================================================
// ========== FUNCIÓN DE IMPRESIÓN ===================
// ==================================================
function imprimirTicket() {
  let ticket = ultimoTicket;
  if (!ticket) {
    try {
      const saved = JSON.parse(localStorage.getItem("ultimoTicket") || "null");
      if (saved && typeof saved === "object") ticket = saved;
    } catch {
      ticket = null;
    }
  }

  if (!ticket) {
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

  const totalTicket = Number(ticket.total) || 0;

  if (f) f.textContent = String(ticket.fecha || "");
  if (t) t.textContent = String(ticket.tipo || "");
  if (vTotal) vTotal.textContent = `$${totalTicket.toLocaleString("es-CO")}`;

  if (items) {
    const fragmento = document.createDocumentFragment();
    (Array.isArray(ticket.items) ? ticket.items : []).forEach(item => {
      const fila = document.createElement("tr");

      const tdMat = document.createElement("td");
      tdMat.textContent = String(item?.material || "");

      const tdKg = document.createElement("td");
      const kilos = Number(item?.kilos) || 0;
      tdKg.textContent = `${kilos.toLocaleString("es-CO", { minimumFractionDigits: 0, maximumFractionDigits: 2 })} kg`;

      const tdTot = document.createElement("td");
      const subtotal = Number(item?.total) || 0;
      tdTot.textContent = `$${subtotal.toLocaleString("es-CO")}`;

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

  let yaImprimio = false;
  let fallbackTimer = null;

  const lanzarImpresion = () => {
    if (yaImprimio || ventana.closed) return;
    yaImprimio = true;
    if (fallbackTimer) clearTimeout(fallbackTimer);

    ventana.focus();
    ventana.print();
    ventana.close();
  };

  ventana.addEventListener("load", () => setTimeout(lanzarImpresion, 150), { once: true });
  fallbackTimer = setTimeout(lanzarImpresion, 1200);
}
// ===== FIN imprimirTicket =====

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

  const parseNumeroOpcional = (val) => {
    if (val === "" || val === null || val === undefined) return "";
    const num = Number(val);
    return Number.isFinite(num) ? num : String(val);
  };

  const dataMovimientos = movimientos.map(mov => {
    const item = mov || {};
    return {
      Fecha: String(item.fecha || ""),
      Tipo: String(item.tipo || ""),
      Metodo: String(item.metodo || "EFECTIVO"),
      Material: String(item.material || ""),
      Kilos: Number(item.kilos) || 0,
      Precio: parseNumeroOpcional(item.precio),
      Total: Number(item.total) || 0,
      Utilidad: parseNumeroOpcional(item.utilidad),
      Caja: Number(item.caja) || 0
    };
  });

  const wsMovimientos = XLSX.utils.json_to_sheet(dataMovimientos);

  const entradasInventario = materiales && typeof materiales === "object"
    ? Object.entries(materiales)
    : [];

  const dataInventario = entradasInventario.map(([nombre, rawMat]) => {
    const mat = rawMat || {};
    return {
      Material: String(nombre),
      Kilos: Number((Number(mat.kilos) || 0).toFixed(2)),
      "Costo Promedio": Number((Number(mat.costoPromedio) || 0).toFixed(2)),
      "Total Invertido": Number(mat.totalInvertido) || 0
    };
  });

  const wsInventario = XLSX.utils.json_to_sheet(dataInventario);

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, wsMovimientos, "Historial");
  XLSX.utils.book_append_sheet(wb, wsInventario, "Inventario Actual");

  const fechaArchivo = new Date().toLocaleDateString("es-CO").replace(/[\/\\]/g, "-");
  const nombreArchivo = `Reporte_Reciclaje_${fechaArchivo}.xlsx`;
  XLSX.writeFile(wb, nombreArchivo);
}
// ===== FIN exportarExcel =====

// ==================================================
// ========== CIERRE DE CAJA =========================
// ==================================================
function cerrarCaja() {
  if (typeof cajaCerrada !== "undefined" && cajaCerrada) {
    alert("⚠️ La caja ya está cerrada.");
    return;
  }

  const fecha = new Date().toLocaleString("es-CO");
  const ingresos = Number(totalIngresos) || 0;
  const egresos = Number(totalEgresos) || 0;
  const ganancia = ingresos - egresos;
  const cajaFinal = Number(saldoCaja) || 0;

  if (!Array.isArray(historialMovimientos)) {
    historialMovimientos = [];
  }

  // 1. Registramos el cierre en el historial antes de exportar/limpiar
  const registroCierre = {
    fecha,
    tipo: "CIERRE CAJA",
    metodo: "---",
    material: "Cierre diario",
    kilos: 0,
    precio: 0,
    total: ganancia,
    caja: cajaFinal
  };

  historialMovimientos.push(registroCierre);

  // 2. Exportación automática (incluye el cierre del turno)
  if (typeof exportarExcel === "function") {
    exportarExcel();
  }

  // 3. Respaldo histórico de cierres con parseo seguro
  let cierresPrevios = [];
  try {
    const raw = JSON.parse(localStorage.getItem("historialCierres") || "[]");
    cierresPrevios = Array.isArray(raw) ? raw : [];
  } catch {
    cierresPrevios = [];
  }
  cierresPrevios.push(registroCierre);
  localStorage.setItem("historialCierres", JSON.stringify(cierresPrevios));

  // 4. Reinicio de contadores diarios para el nuevo turno (se conserva inventario y caja)
  totalIngresos = 0;
  totalEgresos = 0;
  utilidadNeta = 0;
  historialMovimientos = [];
  cajaCerrada = true;

  localStorage.setItem("cajaCerrada", "true");
  localStorage.setItem("utilidadNeta", "0");

  // 5. Guardar cambios y refrescar pantalla
  if (typeof guardarEnStorage === "function") {
    guardarEnStorage();
  }
  if (typeof actualizarTodo === "function") {
    actualizarTodo();
  }
  if (typeof actualizarGraficaContabilidad === "function") {
    actualizarGraficaContabilidad();
  }

  alert(
    `🔒 Caja cerrada correctamente\n\n` +
    `Saldo final en caja: $${cajaFinal.toLocaleString("es-CO")}\n` +
    `Utilidad de este turno: $${ganancia.toLocaleString("es-CO")}\n\n` +
    `✅ Los contadores se han reiniciado.`
  );
}
// ===== FIN cerrarCaja =====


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
  if (typeof guardarEnStorage === "function") {
    guardarEnStorage();
  }
  if (typeof actualizarTodo === "function") {
    actualizarTodo();
  }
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
// ===== FIN cerrarCaja =====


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

function leerNumeroStorage(clave, respaldo = 0) {
  const raw = localStorage.getItem(clave);
  if (raw === null || raw === "") return respaldo;
  const num = Number(raw);
  return Number.isFinite(num) ? num : respaldo;
}

function cargarEstadoDesdeStorage() {
  const invGuardado = parseJSONSeguro("materialesGuardados", null);
  if (invGuardado && typeof invGuardado === "object" && !Array.isArray(invGuardado)) {
    materiales = { ...(materiales || {}), ...invGuardado };
  }

  saldoInicial  = leerNumeroStorage("saldoInicial", 0);
  saldoCaja     = leerNumeroStorage("saldoCaja", saldoInicial);
  totalIngresos = leerNumeroStorage("totalIngresos", 0);
  totalEgresos  = leerNumeroStorage("totalEgresos", 0);
  utilidadNeta  = leerNumeroStorage("utilidadNeta", 0);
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
  if (fv) {
    const parsedDate = new Date(fv);
    if (!Number.isNaN(parsedDate.getTime())) {
      fechaVencimiento = parsedDate;
    }
  }
  if (typeof validarLicencia === "function") {
    validarLicencia();
  }

  // === CARGA DE DATOS ===
  cargarEstadoDesdeStorage();

  // === INICIALIZACIÓN ===
  if (typeof cargarMateriales === "function") cargarMateriales();
  if (typeof setupEventosSelects === "function") setupEventosSelects();
  if (typeof actualizarTodo === "function") actualizarTodo();
  if (typeof actualizarVistaTemporal === "function") actualizarVistaTemporal();
  if (typeof actualizarGraficaContabilidad === "function") actualizarGraficaContabilidad();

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

    if (e.key && !clavesRelevantes.includes(e.key)) return;

    cargarEstadoDesdeStorage();
    if (typeof actualizarTodo === "function") actualizarTodo();
    if (typeof actualizarVistaTemporal === "function") actualizarVistaTemporal();
    if (typeof actualizarGraficaContabilidad === "function") actualizarGraficaContabilidad();
  });

  console.log("✅ Sistema listo.");
};
